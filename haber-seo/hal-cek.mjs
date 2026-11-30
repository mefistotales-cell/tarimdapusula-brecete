#!/usr/bin/env node
/* Kullanım: node haber-seo/hal-cek.mjs <site-klasoru> [YYYY-AA-GG]
 * Mersin Büyükşehir Belediyesi'nin resmî günlük hal fiyatlarından (https://www.mersin.bel.tr/hal-fiyatlari)
 * narenciye satırlarını (limon, mandalina, portakal, greyfurt) çeker ve <site>/haber/hal.json dosyasına yazar.
 * Tarih verilmezse bugünden geriye doğru, narenciye satırı olan ilk günü (en çok 5 gün) arar.
 * Hiç satır bulunamazsa var olan dosyaya dokunmaz. İstek curl ile yapılır (ortamın vekil ayarını kullanır). */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [site, verilenTarih] = process.argv.slice(2);
if (!site) {
  console.error('Kullanım: node haber-seo/hal-cek.mjs <site-klasoru> [YYYY-AA-GG]');
  process.exit(1);
}
const KAYNAK = 'https://www.mersin.bel.tr/hal-fiyatlari';
const UC = 'https://www.mersin.bel.tr/hal-fiyatlari-day';
const NARENCIYE = /^(LİMON|MANDALİNA|PORTAKAL|GREYFURT)/;

function istanbulBugun() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
}
function geriGun(t, n) {
  const d = new Date(t + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}
function temiz(s) {
  return s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}
/* "2.5 TL" ve "9,33 TL" ikisi de gelir: sayıya çevir. */
function sayi(s) {
  const t = String(s).replace(/TL/i, '').trim();
  const n = parseFloat(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t);
  return Number.isFinite(n) ? n : null;
}
function cek(tarih) {
  const html = execFileSync('curl', ['-s', '--max-time', '30', '-A', 'Mozilla/5.0 (CukurovaDefteri hal fiyat)', '-X', 'POST', UC,
    '--data', `published=${tarih}&product_category=3`], { encoding: 'utf8' });
  const satirlar = [];
  for (const tr of html.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []) {
    const h = (tr.match(/<td[^>]*>[\s\S]*?<\/td>/g) || []).map(temiz);
    if (h.length < 7 || !NARENCIYE.test(h[1])) continue;
    const [sube, urun, cins, tur, enAz, enCok, ort] = h;
    const r = { sube, urun, cins, tur, enAz: sayi(enAz), enCok: sayi(enCok), ort: sayi(ort) };
    if (r.enAz != null && r.enCok != null) satirlar.push(r);
  }
  return satirlar;
}

const dosya = join(site, 'haber', 'hal.json');
const bugun = verilenTarih || istanbulBugun();
let bulunan = null;
for (let i = 0; i < (verilenTarih ? 1 : 5) && !bulunan; i++) {
  const t = geriGun(bugun, i);
  const s = cek(t);
  if (s.length) bulunan = { tarih: t, satirlar: s };
}
if (!bulunan) {
  console.log(JSON.stringify({ durum: 'veri yok', aranan: bugun }));
  process.exit(0);
}
let eski = null;
try { eski = JSON.parse(readFileSync(dosya, 'utf8')); } catch (e) { /* ilk çalıştırma */ }
if (eski && eski.guncelleme > bulunan.tarih) {
  console.log(JSON.stringify({ durum: 'daha yeni veri var, dokunulmadı', mevcut: eski.guncelleme }));
  process.exit(0);
}
const cikti = {
  guncelleme: bulunan.tarih,
  ad: 'Mersin Büyükşehir Belediyesi hal fiyatları',
  kaynak: KAYNAK,
  not: 'Haldeki toptan satış fiyatları, TL/kg. Şube: Merkez, Tarsus, Aydıncık vb.',
  satirlar: bulunan.satirlar
};
writeFileSync(dosya, JSON.stringify(cikti, null, 2) + '\n');
console.log(JSON.stringify({ durum: 'yazıldı', tarih: bulunan.tarih, satir: bulunan.satirlar.length }));
