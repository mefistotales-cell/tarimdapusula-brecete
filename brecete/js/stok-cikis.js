/* Bayi çıkışı. Stok yalnızca burada, bir kez düşer.
 * Aynı çıkış anahtarı yeniden gelirse kayıt aynen döner.
 * Çiftçi onayı stok miktarını değiştirmez.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TPStokCikis = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function yeni(kalemler) {
    return {
      kalemler: kalemler.map(k => ({ id: k.id, urun: k.urun, adet: Number(k.adet) || 0, gtin: k.gtin || '' })),
      byKey: new Map(),
      seriler: new Set(),
    };
  }

  function adet(store, id) {
    const k = store.kalemler.find(x => x.id === id);
    return k ? k.adet : 0;
  }

  function anlik(store) {
    return store.kalemler.map(k => k.id + ':' + k.adet).join('|');
  }

  function kaydet(store, komut) {
    if (!komut || !komut.key) throw new Error('Çıkış anahtarı gerekli.');
    const eski = store.byKey.get(komut.key);
    if (eski) return { ok: true, tekrar: true, cikis: eski };
    const satirlar = komut.satirlar || [];
    if (!satirlar.length) throw new Error('Çıkış satırı yok.');
    const istenen = new Map();
    const seriler = [];
    for (const s of satirlar) {
      if (s.izin !== true) throw new Error('Ruhsatlı olmayan satırla çıkış yapılamaz.');
      if (!Number.isInteger(s.adet) || s.adet <= 0) throw new Error('Adet pozitif tam sayı olmalı.');
      if (!s.doz || !String(s.doz).trim()) throw new Error('Doz boş; çıkış yazılmaz.');
      if (!s.phi || s.phi.durum === 'eksik' || !s.phi.metin) throw new Error('Bekleme süresi eksik; çıkış yazılmaz.');
      istenen.set(s.stokId, (istenen.get(s.stokId) || 0) + s.adet);
      if (s.serial) {
        if (seriler.includes(s.serial) || store.seriler.has(s.serial)) throw new Error('Bu seri numarasıyla çıkış zaten yapılmış.');
        seriler.push(s.serial);
      }
    }
    for (const [id, n] of istenen) {
      const k = store.kalemler.find(x => x.id === id);
      if (!k || k.adet < n) throw new Error('Stok yetersiz.');
    }
    for (const [id, n] of istenen) {
      store.kalemler.find(x => x.id === id).adet -= n;
    }
    for (const serial of seriler) store.seriler.add(serial);
    const cikis = {
      key: komut.key,
      bayi: komut.bayi,
      ciftci: komut.ciftci,
      parselId: komut.parselId,
      bitki: komut.bitki,
      durum: 'bekliyor',
      defterDurum: 'onay bekliyor',
      kullanilanJti: [],
      bayiBayragi: null,
      beyan: null,
      bildirim: null,
      satirlar: satirlar.map(s => ({
        stokId: s.stokId,
        urun: (store.kalemler.find(k => k.id === s.stokId) || {}).urun || s.urun || '',
        adet: s.adet,
        gtin: s.gtin || '',
        serial: s.serial || '',
        ruhsatNo: s.ruhsatNo,
        doz: String(s.doz).trim(),
        phi: s.phi,
        yontem: s.yontem || 'elle',
      })),
    };
    store.byKey.set(komut.key, cikis);
    return { ok: true, tekrar: false, cikis };
  }

  function onayla(store, key) {
    const cikis = store.byKey.get(key);
    if (!cikis) throw new Error('Çıkış kaydı yok.');
    const once = anlik(store);
    cikis.durum = 'onayli';
    return { durum: cikis.durum, stokAyni: anlik(store) === once, defterDurum: cikis.defterDurum };
  }

  function defterKaydi(cikis, bilgi = {}) {
    return {
      tur: 'bitki koruma uygulama kaydı',
      stokDusumu: 'bayi çıkışı',
      ciftci: cikis.ciftci,
      parsel: bilgi.parsel || '',
      bitki: bilgi.bitki || cikis.bitki,
      cikisAnahtari: cikis.key,
      durum: cikis.defterDurum || 'onay bekliyor',
      satirlar: cikis.satirlar.map(s => ({
        urun: s.urun,
        ruhsatNo: s.ruhsatNo,
        adet: s.adet,
        doz: s.doz,
        bekleme: s.phi.metin,
        beklemeDurum: s.phi.durum,
        yontem: s.yontem,
      })),
    };
  }

  return Object.freeze({ yeni, adet, kaydet, onayla, defterKaydi });
});
