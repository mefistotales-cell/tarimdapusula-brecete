'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const vm = require('vm');
const bku = require('../site/js/brecete/bku.js');

const stokHam = JSON.parse(fs.readFileSync(require.resolve('../site/js/brecete/bayi-stok.js').replace('bayi-stok.js', 'bayi-stok.json'), 'utf8'));

function katalogYukle() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(require.resolve('../site/js/brecete/bku-veri.js'), 'utf8'), ctx);
  return ctx.window.TPBkuVeri;
}

test('katalog: karantina ve ruhsatsız bitki önerilmez', () => {
  const veri = katalogYukle();
  assert.equal(veri.tarih, '2026-11-17');
  assert.ok(veri.kayit >= 5500);
  for (const no of ['11151', '11246']) {
    const u = veri.urunler.find(x => x.ruhsatNo === no);
    assert.ok(u, no);
    assert.equal(u.karantina, true);
    assert.equal(u.kullanimlar.length, 0);
  }
  const stok = stokHam.stok.map((x, i) => ({
    id: 's' + String(i + 1).padStart(3, '0'),
    urun: x.urun,
    adet: Number(x.adet) || 0,
    ruhsatNo: x.ruhsat_no || '',
  }));
  stok.push({ id: 'kar-1', urun: 'KIRNAPP 400 SC 1 LT', adet: 3, ruhsatNo: '11151' });
  stok.push({ id: 'kar-2', urun: 'HEKTAŞ ALBEDO 1 LT', adet: 3, ruhsatNo: '11246' });
  const baglar = bku.bagla(stok, veri.urunler);
  for (const bitki of ['Domates', 'Biber', 'Pamuk', 'Mısır']) {
    const sonuc = bku.oner({ stok, katalog: veri.urunler, baglar, bitki });
    assert.equal(sonuc.onerilen.some(s => s.ruhsatNo === '11151' || s.ruhsatNo === '11246' || s.karantina), false, bitki);
    assert.equal(sonuc.karantina.some(s => s.stokId === 'kar-1' || s.stokId === 'kar-2'), true, bitki);
    for (const s of sonuc.onerilen) {
      assert.equal(s.karantina, false);
      assert.ok(s.adet > 0);
      assert.ok(s.kullanimlar.length);
      for (const u of s.kullanimlar) {
        assert.equal(u.kaynak, 'BKÜ');
        assert.equal(bku.bitkiUyar(bitki, u.bitki).uyar, true);
        assert.ok(String(u.doz).trim());
        assert.notEqual(u.phi.durum, 'eksik');
        assert.ok(u.phi.metin);
      }
    }
  }
  const domates = bku.oner({ stok, katalog: veri.urunler, baglar, bitki: 'Domates' });
  assert.ok(domates.onerilen.length > 0, 'domates için ruhsatlı stok beklenir');
});
