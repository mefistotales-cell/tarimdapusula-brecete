/* Büyük görseller (jpg, jpeg, webp) Worker paketine gömülmez; Workers KV'de (cukurovadefteri-gorsel) durur.
   Neden: Worker paketi ücretsiz planda sıkıştırılmış en çok 3 MB olabilir ve görseller gzip ile küçülmez.
   Anahtar, dosya içeriğinin SHA-256 özetidir: görsel değişirse yeni anahtar alır, eskisi kimseyi bozmaz.
   PNG simgeleri küçük ve her sayfada kullanıldığı için pakette kalır. */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const KV_UZANTI = new Set(['.jpg', '.jpeg', '.webp']);
export const YAYIN = join(dirname(fileURLToPath(import.meta.url)), '..');
export const LISTE = join(YAYIN, 'gorsel-kv.json'); /* KV'ye yüklenmiş anahtarlar (depoda tutulur) */

export function kvAnahtari(veri) {
  return 'g/' + createHash('sha256').update(veri).digest('hex');
}

/* site/ içindeki KV'ye gidecek görseller: [{ yol: '/assets/og.jpg', dosya, anahtar }] */
export function kvGorselleri(kok) {
  const sonuc = [];
  (function gez(klasor) {
    for (const ad of readdirSync(klasor)) {
      const dosya = join(klasor, ad);
      if (statSync(dosya).isDirectory()) { gez(dosya); continue; }
      if (!KV_UZANTI.has(extname(ad).toLowerCase())) continue;
      const yol = '/' + dosya.slice(kok.length + 1).split('\\').join('/');
      sonuc.push({ yol, dosya, anahtar: kvAnahtari(readFileSync(dosya)) });
    }
  })(kok);
  return sonuc.sort((a, b) => a.yol.localeCompare(b.yol));
}

export function yukluAnahtarlar() {
  try { return new Set(JSON.parse(readFileSync(LISTE, 'utf8')).anahtarlar); } catch { return new Set(); }
}
