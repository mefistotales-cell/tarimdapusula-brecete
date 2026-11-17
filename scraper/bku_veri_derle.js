/* BKÜ açık uçtan indirilmiş dizinden panel kataloğunu üretir.
 * Girdi bu depoda değildir: /tmp/bku-rows-all.json ve /tmp/bku-kul/*.json
 * Çıktı: site/js/brecete/bku-veri.js
 * Kullanım satırı yalnızca olumlu BKÜ tavsiyesidir. Karantina ruhsatları işaretlenir.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const bku = require('../site/js/brecete/bku.js');

const INDEX = process.env.BKU_INDEX || '/tmp/bku-rows-all.json';
const KUL = process.env.BKU_KUL || '/tmp/bku-kul';
const OUT = path.join(__dirname, '../site/js/brecete/bku-veri.js');

function adTemiz(s) {
  return String(s || '').replace(/\s*\((İTHAL|İMAL)\)\s*$/u, '').trim();
}
function firmaTemiz(s) {
  const t = String(s || '');
  const i = t.indexOf(' (');
  return (i > 0 ? t.slice(0, i) : t).trim();
}
function formTemiz(s) {
  const t = String(s || '').trim();
  if (!t || t.startsWith('---')) return '';
  return t;
}
function kisitli(durum) {
  return bku.fold(durum).includes('kisitli');
}

const kullanim = new Map();
for (const fn of fs.readdirSync(KUL)) {
  if (!fn.endsWith('.json')) continue;
  const d = JSON.parse(fs.readFileSync(path.join(KUL, fn), 'utf8'));
  if (!d.ruhsatNo || d.hata) continue;
  const satirlar = [];
  const gorulen = new Set();
  for (const r of d.kullanim || []) {
    if (r.olumlu === false) continue;
    if (kisitli(r.durum)) continue;
    const doz = String(r.doz || '').replace(/\s+/g, ' ').trim();
    const bitki = String(r.bitki || '').replace(/\s+/g, ' ').trim();
    if (!bitki || !doz) continue;
    const phi = bku.parsePhi(r.phi);
    const anahtar = [bitki, String(r.zararli || '').trim(), doz, phi.durum, phi.metin].join('\u0001');
    if (gorulen.has(anahtar)) continue;
    gorulen.add(anahtar);
    satirlar.push({
      bitki,
      zararli: String(r.zararli || '').replace(/\s+/g, ' ').trim(),
      doz,
      phi,
      kaynak: 'BKÜ',
    });
  }
  kullanim.set(String(d.ruhsatNo), satirlar);
}

const ham = JSON.parse(fs.readFileSync(INDEX, 'utf8'));
const urunler = [];
const gorulenRuhsat = new Set();
for (const r of ham) {
  const ruhsatNo = String(r.ruhsatNo ?? '').trim();
  const ad = adTemiz(r.compoundName);
  if (!ruhsatNo || !ad || gorulenRuhsat.has(ruhsatNo)) continue;
  gorulenRuhsat.add(ruhsatNo);
  const durum = String(r.itsRuhsatDurum || '').trim();
  if (durum !== 'Ruhsatlı') continue;
  urunler.push({
    ruhsatNo,
    bkuId: r.id,
    ad,
    etken: String(r.aktifMaddeName || '').replace(/\s+/g, ' ').trim(),
    firma: firmaTemiz(r.itsCompanyNameWithAddress),
    formulasyon: formTemiz(r.formulasyonName),
    durum,
    sayfa: 'https://bku.tarimorman.gov.tr/BKURuhsat/Details/' + r.id,
    karantina: bku.karantinaMi(ruhsatNo, ad),
    kullanimlar: kullanim.get(ruhsatNo) || [],
    ekBitkiler: [],
  });
}

const veri = {
  kaynak: 'BKÜ açık veri',
  tarih: '2026-11-17',
  kayit: urunler.length,
  kullanimli: urunler.filter(u => u.kullanimlar.length).length,
  urunler,
};
const json = JSON.stringify(veri).replace(/</g, '\\u003c');
fs.writeFileSync(OUT, 'window.TPBkuVeri=' + json + ';\n');
const stokDosya = path.join(__dirname, '../site/js/brecete/bayi-stok.json');
if (fs.existsSync(stokDosya)) {
  const stokHam = JSON.parse(fs.readFileSync(stokDosya, 'utf8'));
  const stok = stokHam.stok.map((x, i) => ({
    id: 's' + String(i + 1).padStart(3, '0'),
    urun: x.urun,
    adet: Number(x.adet) || 0,
    ruhsatNo: x.ruhsat_no || '',
  }));
  const eslesme = bku.bagla(stok, urunler);
  const eslesmeYol = path.join(__dirname, '../site/js/brecete/bku-eslesme.js');
  fs.writeFileSync(eslesmeYol, 'window.TPBkuEslesme=' + JSON.stringify(eslesme).replace(/</g, '\\u003c') + ';\n');
  console.log('eslesme', eslesme.length, fs.statSync(eslesmeYol).size);
}
const bayt = fs.statSync(OUT).size;
const kar = urunler.filter(u => u.karantina).map(u => u.ruhsatNo + ' ' + u.ad + ' kullanim ' + u.kullanimlar.length);
console.log('urun', urunler.length, 'kullanimli', veri.kullanimli, 'bayt', bayt);
console.log(kar.join('\n'));
