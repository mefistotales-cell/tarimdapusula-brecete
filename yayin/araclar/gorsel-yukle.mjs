#!/usr/bin/env node
/* Kullanım: node araclar/gorsel-yukle.mjs  (yayin/ klasöründen; `wrangler deploy` bunu kendiliğinden çalıştırır)
   site/ içindeki jpg/jpeg/webp görsellerden KV'de olmayanları Workers KV'ye yükler ve gorsel-kv.json'u günceller.
   Eksik yoksa ağa hiç çıkmaz. Cloudflare anahtarı ortamdan gelir (bulutta CLOUDFLARE_API_TOKEN=proxy-injected). */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { kvGorselleri, yukluAnahtarlar, LISTE, YAYIN } from './gorsel-kv.mjs';
import { canliYazmaIzni } from './canli-yazma.mjs';

const ayar = readFileSync(join(YAYIN, 'wrangler.toml'), 'utf8');
const kimlik = (ayar.match(/binding\s*=\s*"GORSEL"\s*\nid\s*=\s*"([0-9a-f]+)"/) || [])[1];
if (!kimlik) { console.error('wrangler.toml içinde GORSEL KV kimliği bulunamadı'); process.exit(1); }

const gorseller = kvGorselleri(join(YAYIN, 'site'));
const yuklu = yukluAnahtarlar();
const eksik = [...new Map(gorseller.filter(g => !yuklu.has(g.anahtar)).map(g => [g.anahtar, g])).values()];
if (!eksik.length) {
  console.log('gorsel-yukle: ' + gorseller.length + ' görselin hepsi KV\'de');
  process.exit(0);
}
const izin = canliYazmaIzni();
if (!izin.izin) {
  // Önizleme canlı KV'ye yazmaz. Eksik görsel varsa paketle.mjs yayını durdurur; bu önizleme için istenen sonuçtur.
  console.warn('gorsel-yukle: ' + izin.neden + '; ' + eksik.length + ' görsel yüklenmedi: ' + eksik.map(g => g.yol).join(', '));
  process.exit(0);
}
const gecici = mkdtempSync(join(tmpdir(), 'gorsel-kv-'));
try {
  const dosya = join(gecici, 'toplu.json');
  writeFileSync(dosya, JSON.stringify(eksik.map(g => ({ key: g.anahtar, value: readFileSync(g.dosya).toString('base64'), base64: true }))));
  execFileSync('npx', ['-y', 'wrangler@4', 'kv', 'bulk', 'put', dosya, '--namespace-id', kimlik, '--remote'], { cwd: YAYIN, stdio: 'inherit' });
} finally {
  rmSync(gecici, { recursive: true, force: true });
}
for (const g of eksik) yuklu.add(g.anahtar);
writeFileSync(LISTE, JSON.stringify({ aciklama: 'Workers KV (cukurovadefteri-gorsel) içine yüklenmiş görsel anahtarları. araclar/gorsel-yukle.mjs günceller; elle düzenleme.', anahtarlar: [...yuklu].sort() }, null, 1) + '\n');
console.log('gorsel-yukle: ' + eksik.length + ' görsel KV\'ye yüklendi: ' + eksik.map(g => g.yol).join(', '));
