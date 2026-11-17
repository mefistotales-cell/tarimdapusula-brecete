/* Bayi çıkışında çiftçiye giden onay isteği.
 * Panel kaydı ve e-posta aynı çıkış için bir kez gider. Yeniden okutma yeniden göndermez.
 * Gönderim hata verirse çıkış ve stok düşümü durur; durum hata olur, yeniden denenebilir.
 * SMS arayüzü boştur: sağlayıcı ve anahtar yoktur.
 */
(function (root, factory) {
  const stok = root.TPStokCikis || (typeof require === 'function' ? require('./stok-cikis.js') : null);
  const onay = root.TPCiftciOnay || (typeof require === 'function' ? require('./ciftci-onay.js') : null);
  const api = factory(stok, onay);
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TPCikisBildirim = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (stok, onay) {
  'use strict';

  function phiMetin(phi) {
    if (!phi || !phi.metin) return 'çekilemedi / eksik';
    return phi.metin;
  }

  function metinOlustur(cikis, ctx) {
    const satirlar = (cikis.satirlar || []).map(s => s.urun + ', ruhsat ' + s.ruhsatNo + ', ' + s.adet + ' adet. Doz: ' + s.doz + '. Hasat öncesi bekleme: ' + phiMetin(s.phi) + '.');
    const govde = [
      'Merhaba ' + (ctx.ciftciAd || '') + ',',
      (ctx.bayiAd || 'Bayiniz') + ' ' + (ctx.tarih || '') + ' tarihinde size bitki koruma ürünü çıkışı yaptı. Bu ileti bir onay isteğidir.',
      'Önerilen parsel: ' + (ctx.parsel || '') + '. Bitki: ' + (cikis.bitki || '') + '.',
      ...satirlar,
      'Bu çıkış üretici kayıt defterinize (bitki koruma uygulama kaydı) işlendi ve şu an onay bekliyor. Ürünleri teslim alıp uyguladığınız parseli beyan etmeniz ve beyan metnini kabul etmeniz isteniyor.',
      'Onay bağlantısı tek kullanımlıktır: ' + (ctx.onayUrl || ''),
    ].join('\n');
    return { konu: 'TarımPusula: ürün çıkışı için onayınız bekleniyor', govde, satirlar };
  }

  function epostaYuku(cikis, ctx, to) {
    const m = metinOlustur(cikis, ctx);
    return {
      to: to || '',
      ad: ctx.ciftciAd || '',
      konu_tipi: 'cikis',
      alanlar: {
        bayi: ctx.bayiAd || '',
        tarih: ctx.tarih || '',
        urun: cikis.bitki || '',
        parsel: ctx.parsel || '',
        kalemler: m.satirlar,
        onay_url: ctx.onayUrl || '',
      },
    };
  }

  function smsArayuzu() {
    return null;
  }

  async function epostaGonder(payload, fetchImpl, endpoint) {
    const gonder = fetchImpl || fetch;
    const res = await gonder(endpoint || 'https://tp-bildirim.mefistotales-1anz2x.workers.dev', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res || !res.ok) throw new Error('E-posta gönderilemedi.');
    return res;
  }

  function stokIz(store) {
    return store.kalemler.map(k => k.id + ':' + k.adet).join('|');
  }

  async function bildir(cikis, ctx, deps) {
    deps = deps || {};
    if (cikis.bildirim && cikis.bildirim.durum === 'gonderildi') {
      return { tekrar: true, bildirim: cikis.bildirim };
    }
    const simdi = ctx.simdi || Date.now();
    let token = cikis.bildirim && cikis.bildirim.token;
    if (!token) token = await onay.tokenUret(cikis.key, ctx.secret, simdi, ctx.omurMs);
    const onayUrl = (ctx.panelUrl || '/ciftci-panel.html') + '?onay=' + encodeURIComponent(token);
    const ctx2 = Object.assign({}, ctx, { onayUrl });
    const mesaj = metinOlustur(cikis, ctx2);
    const onceki = cikis.bildirim || {};
    const kayit = {
      token,
      onayUrl,
      mesaj: mesaj.govde,
      konu: mesaj.konu,
      at: new Date(simdi).toISOString(),
      durum: 'gonderildi',
      panel: onceki.panel || 'yok',
      eposta: onceki.eposta || 'yok',
      sms: onceki.sms || 'yok',
    };
    try {
      if (kayit.panel !== 'gonderildi') {
        if (typeof deps.panel === 'function') await deps.panel({ cikis, mesaj, token, onayUrl });
        kayit.panel = typeof deps.panel === 'function' ? 'gonderildi' : 'yok';
      }
      if (typeof deps.eposta === 'function' && kayit.eposta !== 'gonderildi') {
        await deps.eposta(epostaYuku(cikis, ctx2, ctx.eposta));
        kayit.eposta = 'gonderildi';
      }
      if (typeof deps.sms === 'function' && kayit.sms !== 'gonderildi') {
        await deps.sms({ kime: ctx.telefon || '', metin: mesaj.govde });
        kayit.sms = 'gonderildi';
      }
      cikis.bildirim = kayit;
      return { tekrar: false, bildirim: kayit };
    } catch (e) {
      const hataKayit = Object.assign({}, kayit, { durum: 'hata', hata: String((e && e.message) || e) });
      if (typeof deps.eposta === 'function' && kayit.eposta !== 'gonderildi') hataKayit.eposta = 'hata';
      if (typeof deps.sms === 'function' && kayit.sms !== 'gonderildi') hataKayit.sms = 'hata';
      cikis.bildirim = hataKayit;
      return { tekrar: false, bildirim: hataKayit };
    }
  }

  async function cikisVeBildir(store, komut, ctx, deps) {
    const once = stokIz(store);
    const sonuc = stok.kaydet(store, komut);
    if (sonuc.tekrar) {
      return Object.assign({}, sonuc, {
        bildirimTekrar: true,
        stokDegisti: stokIz(store) !== once,
        bildirim: sonuc.cikis.bildirim || null,
      });
    }
    const b = await bildir(sonuc.cikis, ctx, deps);
    return Object.assign({}, sonuc, b, { bildirimTekrar: false, stokDegisti: stokIz(store) !== once });
  }

  async function yenidenBildir(store, key, ctx, deps) {
    const cikis = store.byKey.get(key);
    if (!cikis) throw new Error('Çıkış kaydı yok.');
    const once = stokIz(store);
    const b = await bildir(cikis, ctx, deps);
    return Object.assign({}, b, { stokDegisti: stokIz(store) !== once });
  }

  return Object.freeze({
    phiMetin, metinOlustur, epostaYuku, smsArayuzu, epostaGonder, bildir, cikisVeBildir, yenidenBildir,
  });
});
