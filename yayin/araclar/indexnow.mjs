#!/usr/bin/env node
/* Değişen sayfaları IndexNow ile Bing, Yandex, Seznam ve Naver'e bildirir (Google IndexNow'u kullanmaz).
 * Anahtar gizli değildir: sitenin kökünde <anahtar>.txt olarak durur.
 * Kullanım: node yayin/araclar/indexnow.mjs <eski_sha> <yeni_sha>   (iki commit arasında değişen yayin/site/**.html)
 *           node yayin/araclar/indexnow.mjs --url /son-dakika.html /ayaz.html
 * noindex sayfalar ve silinen dosyalar bildirilmez. Ağ hatası işi düşürmez (uyarı yazar, 0 ile çıkar). */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'www.cukurovadefteri.com';
const kok = resolve(dirname(fileURLToPath(import.meta.url)), '../site');
const anahtarDosya = readdirSync(kok).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!anahtarDosya) { console.log('::warning::IndexNow anahtar dosyası yok'); process.exit(0); }
const anahtar = readFileSync(join(kok, anahtarDosya), 'utf8').trim();

let yollar = [];
const a = process.argv.slice(2);
if (a[0] === '--url') yollar = a.slice(1);
else if (a.length === 2 && !/^0+$/.test(a[0])) {
  const cikti = execFileSync('git', ['diff', '--name-only', '--diff-filter=AMR', a[0], a[1], '--', 'yayin/site'], { encoding: 'utf8' });
  yollar = cikti.split('\n').filter((f) => f.endsWith('.html')).map((f) => '/' + f.replace(/^yayin\/site\//, ''));
} else { console.log('kullanım: indexnow.mjs <eski_sha> <yeni_sha> | --url /yol ...'); process.exit(0); }

const gecerli = [];
for (const y of yollar) {
  const dosya = join(kok, y.replace(/^\//, '').replace(/(^|\/)$/, '$1index.html'));
  if (!existsSync(dosya)) continue;
  const h = readFileSync(dosya, 'utf8');
  if (/<meta name="robots" content="[^"]*noindex/i.test(h)) continue;
  if (/^\/(googleb[0-9a-f]+|404)\.html$/.test(y)) continue;
  gecerli.push('https://' + HOST + y.replace(/(^|\/)index\.html$/, '$1'));
}
if (!gecerli.length) { console.log('IndexNow: bildirilecek sayfa yok'); process.exit(0); }
const liste = [...new Set(gecerli)].slice(0, 10000);
try {
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: anahtar, keyLocation: 'https://' + HOST + '/' + anahtarDosya, urlList: liste }),
    signal: AbortSignal.timeout(20000)
  });
  console.log('IndexNow: ' + liste.length + ' adres bildirildi, yanıt ' + r.status);
  if (r.status >= 400) console.log('::warning::IndexNow yanıtı ' + r.status + ': ' + (await r.text()).slice(0, 300));
} catch (e) { console.log('::warning::IndexNow ulaşılamadı: ' + e.message); }
