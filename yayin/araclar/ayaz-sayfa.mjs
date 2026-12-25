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
if (!['Adana,Hatay,Mersin', 'Adana,Hatay,Mersin,Osmaniye'].includes(iller)) sorun.push('iller: ' + iller);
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
html = html.replace(
  /("contentUrl":"https:\/\/www\.cukurovadefteri\.com\/ayaz\/tarsus-gunluk\.json"\},"dateModified":")[^"]*/,
  '$1' + '2026-12-25T10:10:00+03:00');
html = html.replace(/<meta property="article:modified_time" content="[^"]*">/, '<meta property="article:modified_time" content="' + zaman + '">');
writeFileSync(yol, html);

/* Ana sayfadaki "Bugün" şeridinde kısa don özeti: ilçe başına en soğuk nokta, riskli ilk üç yer. */
const c = (v) => v.toFixed(1).replace('.', ',').replace('-', '−');
const ilce = {};
for (const il of b.iller) for (const n of il.noktalar) {
  const k = n.don && n.don.en_kotu; if (!k) continue;
  const ad = n.ilce || n.ad;
  const r = (m) => [{ yuksek: 3, orta: 2, dusuk: 1 }[m.don.en_kotu.seviye] || 0, m.don.en_kotu.ens ? m.don.en_kotu.ens.don_olasilik_yuzde : -1, -m.don.en_kotu.en_dusuk_c];
  const buyuk = (x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
  if (!ilce[ad] || buyuk(r(n), r(ilce[ad])) > 0) ilce[ad] = n;
}
const SIRA = { yuksek: 3, orta: 2, dusuk: 1 };
const pd = (n) => (n.don.en_kotu.ens ? n.don.en_kotu.ens.don_olasilik_yuzde : -1);
const risk = Object.values(ilce).filter((n) => n.don.en_kotu.seviye !== 'dusuk')
  .sort((x, y) => (SIRA[y.don.en_kotu.seviye] - SIRA[x.don.en_kotu.seviye]) || (pd(y) - pd(x)) || (x.don.en_kotu.en_dusuk_c - y.don.en_kotu.en_dusuk_c));
const yaz = (n) => (n.tur === 'koy' ? n.ilce : n.ad) + (n.don.en_kotu.ens ? ' %' + pd(n) : ' ' + c(n.don.en_kotu.en_dusuk_c) + ' °C');
const kisa = risk.length ? (risk[0].don.en_kotu.ens ? 'Don ihtimali: ' : 'Don riski: ') + risk.slice(0, 3).map(yaz).join(', ') + '.' : 'Önümüzdeki 5 gecede don beklenmiyor.';
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const anaYol = join(kok, 'index.html');
const ana = readFileSync(anaYol, 'utf8');
const anaYeni = ana.replace(/<!-- ayaz-ozet -->[\s\S]*?<!-- \/ayaz-ozet -->/, '<!-- ayaz-ozet -->' + esc(kisa) + '<!-- /ayaz-ozet -->');
if (anaYeni !== ana) writeFileSync(anaYol, anaYeni);

const smYol = join(kok, 'sitemap.xml');
const sm = readFileSync(smYol, 'utf8').replace(
  /(<loc>https:\/\/www\.cukurovadefteri\.com\/ayaz\.html<\/loc><lastmod>)[^<]*/, '$1' + b.tarih);
writeFileSync(smYol, sm);
console.log('Ayaz sayfası güncellendi:', b.tarih, zaman);
console.log(b.ozet.don);
