#!/usr/bin/env node
/* Kullanım: node haber-seo/adana-hal-cek.mjs <site-klasoru>
 * Adana Büyükşehir Belediyesi'nin resmî günlük hal rayiç bedelini
 * (https://www.adana.bel.tr/tr/hal-fiyat-listesi) çeker ve
 * <site>/haber/adana-hal.json dosyasına yazar.
 * Liste veya bülten okunamazsa var olan dosyaya dokunmaz. */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [site] = process.argv.slice(2);
if (!site) {
  console.error('Kullanım: node haber-seo/adana-hal-cek.mjs <site-klasoru>');
  process.exit(1);
}
const LISTE = 'https://www.adana.bel.tr/tr/hal-fiyat-listesi';
const UA = 'Mozilla/5.0 (CukurovaDefteri Adana hal fiyat)';

function getir(url) {
  return execFileSync('curl', ['-sS', '-L', '--max-time', '30', '-A', UA, url], { encoding: 'utf8' });
}
function temiz(s) {
  return s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}
function sayi(s) {
  const t = String(s).replace(/TL/i, '').trim();
  const n = parseFloat(/^\d+(\.\d+)?$/.test(t) ? t : NaN);
  return Number.isFinite(n) ? n : null;
}
function iso(gunAyYil) {
  const m = String(gunAyYil).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? m[3] + '-' + m[2] + '-' + m[1] : null;
}

const listeHtml = getir(LISTE);
const adaylar = [];
const re = /(\d{2}\/\d{2}\/\d{4})[\s\S]{0,1800}?https:\/\/www\.adana\.bel\.tr\/tr\/hal-detay\/(\d+)/g;
let m;
while ((m = re.exec(listeHtml)) !== null) {
  const t = iso(m[1]);
  if (t) adaylar.push({ tarih: t, id: m[2], baslik: m[1] + ' Tarihli Günlük Raiç Bedeli' });
}
if (!adaylar.length) {
  console.log(JSON.stringify({ durum: 'liste okunamadı', kaynak: LISTE }));
  process.exit(0);
}
adaylar.sort((a, b) => (a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0));
const son = adaylar[0];
const bulten = 'https://www.adana.bel.tr/tr/hal-detay/' + son.id;
const html = getir(bulten);
const satirlar = [];
for (const tr of html.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []) {
  const h = (tr.match(/<t[dh][^>]*>[\s\S]*?<\/t[dh]>/g) || []).map(temiz);
  if (h.length < 4 || h[0] === 'Ürünler' || h[0] === 'Cinsi') continue;
  const enAz = sayi(h[2]), enCok = sayi(h[3]);
  if (enAz == null || enCok == null) continue;
  satirlar.push({ urun: h[0], birim: h[1], enAz, enCok });
}
if (!satirlar.length) {
  console.log(JSON.stringify({ durum: 'bültende satır yok', bulten }));
  process.exit(0);
}

const dosya = join(site, 'haber', 'adana-hal.json');
const cikti = {
  guncelleme: son.tarih,
  ad: 'Adana Büyükşehir Belediyesi hal fiyatları',
  kaynak: LISTE,
  bulten,
  bultenBaslik: son.baslik,
  not: 'Haldeki toptan rayiç bedeller, belediyenin günlük bülteninden alındı. Perakende fiyat değildir.',
  satirlar
};
writeFileSync(dosya, JSON.stringify(cikti, null, 2) + '\n');
console.log(JSON.stringify({ durum: 'yazıldı', tarih: son.tarih, satir: satirlar.length, bulten }));
