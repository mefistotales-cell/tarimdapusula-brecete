#!/usr/bin/env node
/* Fiyat geçmişini (haber/borsa-gecmis.json) güncel borsa ve hal verisinden ekler.
   Kullanım: node yayin/araclar/borsa-gecmis.mjs yayin/site
   haber-seo/uret.js içindeki gecmisGuncelle ile aynı kural: ürün başına tüm borsalardaki en düşük ve en yüksek fiyat
   (borsa güncelleme tarihine göre); narenciye için Mersin halinin ortalama fiyat aralığı (hal güncelleme tarihine göre).
   Aynı tarih yeniden yazılırsa üzerine yazılır; en çok 400 kayıt tutulur. Fiyat yoksa kayıt eklenmez. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const URUNLER = [
  { id: 'misir', satir: /mısır/i },
  { id: 'pamuk', satir: /pamuk|çiğit/i, ilk: /kütlü/i },
  { id: 'bugday', satir: /buğday/i },
  { id: 'arpa', satir: /arpa\b/i }
];
const HAL_URUNLER = [
  { id: 'limon', re: /^LİMON$/ },
  { id: 'mandalina', re: /^MANDALİNA/ },
  { id: 'portakal', re: /^PORTAKAL/ },
  { id: 'greyfurt', re: /^GREYFURT/ }
];

function sayi(v) { const n = parseFloat(String(v == null ? '' : v).replace(/\./g, '').replace(',', '.')); return isFinite(n) ? n : null; }
function yuvarla(a) { return { en: Math.round(a.en * 100) / 100, ust: Math.round(a.ust * 100) / 100 }; }
function aralik(d) { return d.length ? { en: Math.min(...d), ust: Math.max(...d) } : null; }

export function borsaAraliklari(bo) {
  const sonuc = {};
  if (!bo || !(bo.borsalar || []).length) return sonuc;
  for (const u of URUNLER) {
    const d = [];
    for (const b of bo.borsalar) for (const s of b.satirlar || []) {
      if (!u.satir.test(s.urun) || (u.ilk && !u.ilk.test(s.urun))) continue;
      for (const v of [s.enAz, s.enCok]) { const n = sayi(v); if (n != null && n > 0) d.push(n); }
    }
    const a = aralik(d);
    if (a) sonuc[u.id] = yuvarla(a);
  }
  return sonuc;
}

export function halAraliklari(hal) {
  const sonuc = {};
  for (const u of HAL_URUNLER) {
    const d = ((hal && hal.satirlar) || []).filter((r) => u.re.test(r.urun)).map((r) => r.ort).filter((n) => n != null && n > 0);
    const a = aralik(d);
    if (a) sonuc[u.id] = yuvarla(a);
  }
  return sonuc;
}

export function ekle(gecmis, tarih, urunler) {
  const g = { aciklama: gecmis.aciklama, kayitlar: (gecmis.kayitlar || []).slice() };
  if (!tarih || !Object.keys(urunler).length) return g;
  const ayni = g.kayitlar.find((k) => k.tarih === tarih);
  if (ayni) Object.assign(ayni.urunler, urunler);
  else g.kayitlar.push({ tarih, urunler });
  g.kayitlar.sort((a, b) => (a.tarih < b.tarih ? -1 : a.tarih > b.tarih ? 1 : 0));
  g.kayitlar = g.kayitlar.slice(-400);
  return g;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const kok = process.argv[2] || 'yayin/site';
  const yol = join(kok, 'haber', 'borsa-gecmis.json');
  const oku = (p) => JSON.parse(readFileSync(p, 'utf8'));
  const icerik = oku(join(kok, 'haber', 'icerik.json'));
  const hal = oku(join(kok, 'haber', 'hal.json'));
  let g = oku(yol);
  g.aciklama = 'Ürün başına borsa fiyat aralığı (TL/kg), borsa güncelleme tarihine göre. yayin/araclar/borsa-gecmis.mjs yazar.';
  g = ekle(g, icerik.borsa && icerik.borsa.guncelleme, borsaAraliklari(icerik.borsa));
  g = ekle(g, hal.guncelleme, halAraliklari(hal));
  writeFileSync(yol, JSON.stringify(g, null, 2) + '\n');
  const son = g.kayitlar[g.kayitlar.length - 1];
  console.log('borsa-gecmis:', g.kayitlar.length, 'kayıt; son', son && son.tarih, son && Object.keys(son.urunler).join(','));
}
