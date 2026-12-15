import test from 'node:test';
import assert from 'node:assert/strict';
import { borsaAraliklari, halAraliklari, ekle } from '../yayin/araclar/borsa-gecmis.mjs';

test('borsa aralığı: işlem yok ve sıfır atlanır, pamukta yalnız kütlü', () => {
  const bo = { borsalar: [
    { satirlar: [{ urun: 'Mısır', enAz: '15,00', enCok: '15,40' }, { urun: 'Buğday', enAz: 'İşlem yok', enCok: 'İşlem yok' }] },
    { satirlar: [{ urun: 'Mısır (Kırık)', enAz: '9,10', enCok: '0' }, { urun: 'Kütlü pamuk', enAz: '38,00', enCok: '39,50' }, { urun: 'Pamuk çiğidi', enAz: '12', enCok: '13' }] }
  ] };
  assert.deepEqual(borsaAraliklari(bo), { misir: { en: 9.1, ust: 15.4 }, pamuk: { en: 38, ust: 39.5 } });
});

test('hal aralığı ortalamadan', () => {
  const hal = { satirlar: [{ urun: 'LİMON', ort: 5 }, { urun: 'LİMON', ort: 7.255 }, { urun: 'LİMON KABUĞU', ort: 99 }] };
  assert.deepEqual(halAraliklari(hal), { limon: { en: 5, ust: 7.26 } });
});

test('aynı tarih üzerine yazılır, sıralı kalır, boş eklenmez', () => {
  let g = { aciklama: 'x', kayitlar: [{ tarih: '2026-12-02', urunler: { misir: { en: 1, ust: 2 } } }] };
  g = ekle(g, '2026-12-01', { arpa: { en: 3, ust: 4 } });
  g = ekle(g, '2026-12-02', { misir: { en: 5, ust: 6 } });
  g = ekle(g, '2026-12-03', {});
  assert.deepEqual(g.kayitlar.map((k) => k.tarih), ['2026-12-01', '2026-12-02']);
  assert.deepEqual(g.kayitlar[1].urunler.misir, { en: 5, ust: 6 });
});
