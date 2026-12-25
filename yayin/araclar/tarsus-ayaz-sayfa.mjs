#!/usr/bin/env node
/* Tarsus 8 bölgeli risk bölümünü ayaz.html içine önceden işler. Arama motoru JavaScript olmadan tabloları okur.
   Kullanım: node yayin/araclar/tarsus-ayaz-sayfa.mjs */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '../site');
const rapor = JSON.parse(readFileSync(join(kok, 'ayaz/tarsus-gunluk.json'), 'utf8'));
const geo = JSON.parse(readFileSync(join(kok, 'ayaz/tarsus-bolgeler.json'), 'utf8'));
const saatlikYol = join(kok, 'ayaz/tarsus-saatlik.json');
const saatlik = existsSync(saatlikYol) ? JSON.parse(readFileSync(saatlikYol, 'utf8')) : null;
if (!rapor.bolgeler || rapor.bolgeler.length !== 8) {
  console.error('Tarsus raporu 8 bölge içermiyor');
  process.exit(1);
}
if (!rapor.zararli_riskleri || !rapor.zararli_riskleri.kirmizi_orumcek) {
  console.error('Tarsus raporunda zararli_riskleri yok');
  process.exit(1);
}
const { ciz } = createRequire(import.meta.url)(join(kok, 'ayaz/tarsus-risk.js'));
const yol = join(kok, 'ayaz.html');
let html = readFileSync(yol, 'utf8');
const bas = '<!-- tarsus-on -->', son = '<!-- /tarsus-on -->';
const i = html.indexOf(bas), j = html.indexOf(son);
if (i < 0 || j < i) {
  console.error('ayaz.html içinde tarsus-on işaretleri yok');
  process.exit(1);
}
html = html.slice(0, i + bas.length) + '\n' + ciz(rapor, geo, 'B1', saatlik) + '\n' + html.slice(j);
writeFileSync(yol, html);
console.log('Tarsus bölümü yazıldı:', rapor.calisma_gunu, rapor.uretim_zamani_tsi);
