#!/usr/bin/env node
/* Ayaz sayfasını bültenle günceller: bülteni ayaz.html içine önceden işlenmiş HTML olarak yazar (arama motorları
 * JavaScript çalıştırmadan okur), yapısal verideki tarihleri ve site haritasındaki lastmod'u yeniler.
 * Kullanım: node yayin/araclar/ayaz-sayfa.mjs [gunluk.json]   (varsayılan: yayin/site/ayaz/gunluk.json)
 * Bülten verilirse önce yayin/site/ayaz/gunluk.json'a kopyalanır. Denetimden geçmeyen bülten yazılmaz. */
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '../site');
const hedefJson = join(kok, 'ayaz/gunluk.json');
const kaynak = process.argv[2] ? resolve(process.argv[2]) : hedefJson;
const b = JSON.parse(readFileSync(kaynak, 'utf8'));

const sorun = [];
if (b.ad !== 'Ayaz: Don ve Kuraklık Bülteni' || b.surum !== 1) sorun.push('ad/sürüm');
if (!/^\d{4}-\d{2}-\d{2}$/.test(b.tarih || '')) sorun.push('tarih');
const iller = (b.iller || []).map((i) => i.il).sort().join(',');
if (iller !== 'Adana,Hatay,Mersin') sorun.push('iller: ' + iller);
if (!b.ozet || !b.ozet.don || !b.ozet.kuraklik) sorun.push('özet');
if (sorun.length) { console.error('Bülten reddedildi:', sorun.join('; ')); process.exit(1); }
if (kaynak !== hedefJson) copyFileSync(kaynak, hedefJson);

const { ciz } = createRequire(import.meta.url)(join(kok, 'ayaz/ayaz.js'));
const yol = join(kok, 'ayaz.html');
let html = readFileSync(yol, 'utf8');
const bas = '<!-- ayaz-on -->', son = '<!-- /ayaz-on -->';
const i = html.indexOf(bas), j = html.indexOf(son);
if (i < 0 || j < i) { console.error('ayaz.html içinde önceden işleme işaretleri yok'); process.exit(1); }
html = html.slice(0, i + bas.length) + '\n' + ciz(b) + '\n' + html.slice(j);
html = html.replace('aria-busy="true"', 'aria-busy="false"');
const zaman = b.uretildi;
html = html.replace(/"dateModified":"[^"]*"/g, '"dateModified":"' + zaman + '"');
html = html.replace(/<meta property="article:modified_time" content="[^"]*">/, '<meta property="article:modified_time" content="' + zaman + '">');
writeFileSync(yol, html);

const smYol = join(kok, 'sitemap.xml');
const sm = readFileSync(smYol, 'utf8').replace(
  /(<loc>https:\/\/www\.cukurovadefteri\.com\/ayaz\.html<\/loc><lastmod>)[^<]*/, '$1' + b.tarih);
writeFileSync(smYol, sm);
console.log('Ayaz sayfası güncellendi:', b.tarih, zaman);
console.log(b.ozet.don);
