/* Çiftçi onay isteği.
 * Bağlantı, çıkış anahtarına bağlı, süreli ve tek kullanımlık imzadır.
 * İmza anahtarı bu dosyada yoktur; çağıran verir (testte sabit, panelde oturumda üretilir).
 * Onay ve ret stok miktarını değiştirmez. Ruhsatsız parsel onaylanmaz.
 */
(function (root, factory) {
  const api = factory(root.TPBku || (typeof require === 'function' ? require('./bku.js') : null));
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TPCiftciOnay = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (bku) {
  'use strict';
  const BEYAN_SURUM = '2026-11-17';
  const BEYAN_METNI = 'Aldığım bitki koruma ürünlerini beyan ettiğim parselde, yazılan doz ve hasat öncesi bekleme süresine uyarak uyguladığımı; bu kaydın üretici kayıt defterime işlenmesini kabul ediyorum.';
  const OMUR_MS = 14 * 24 * 60 * 60 * 1000;

  function b64url(bytes) {
    const u8 = bytes instanceof Uint8Array ? bytes : new TextEncoder().encode(String(bytes));
    let s = '';
    for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function b64urlCoz(s) {
    const pad = s.length % 4 === 0 ? '' : '='.repeat(4 - (s.length % 4));
    const bin = atob(String(s).replace(/-/g, '+').replace(/_/g, '/') + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(out);
  }

  function sabitEsit(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
    let d = 0;
    for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return d === 0;
  }

  async function imza(secret, data) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
    return b64url(new Uint8Array(sig));
  }

  function anlik(store) {
    return store.kalemler.map(k => k.id + ':' + k.adet).join('|');
  }

  async function tokenUret(cikisKey, secret, simdi, omurMs) {
    if (!secret) throw new Error('İmza anahtarı yok.');
    if (!cikisKey) throw new Error('Çıkış anahtarı gerekli.');
    const payload = { c: cikisKey, e: simdi + (omurMs == null ? OMUR_MS : omurMs), j: crypto.randomUUID() };
    const body = b64url(JSON.stringify(payload));
    return body + '.' + await imza(secret, body);
  }

  async function tokenCoz(token, secret, simdi) {
    if (!secret) return { ok: false, neden: 'İmza anahtarı yok.' };
    const parts = String(token || '').split('.');
    if (parts.length !== 2 || !parts[0] || !parts[1]) return { ok: false, neden: 'Onay bağlantısı geçersiz.' };
    const beklenen = await imza(secret, parts[0]);
    if (!sabitEsit(beklenen, parts[1])) return { ok: false, neden: 'Onay bağlantısının imzası geçersiz.' };
    let payload;
    try { payload = JSON.parse(b64urlCoz(parts[0])); }
    catch { return { ok: false, neden: 'Onay bağlantısı geçersiz.' }; }
    if (!payload || !payload.c || !payload.j || !Number.isFinite(payload.e)) return { ok: false, neden: 'Onay bağlantısı geçersiz.' };
    if (payload.e < simdi) return { ok: false, neden: 'Onay bağlantısının süresi doldu.' };
    return { ok: true, payload };
  }

  function formTaslagi(cikis, parseller) {
    const varMi = (parseller || []).some(p => p.id === cikis.parselId);
    return {
      secilen: varMi ? [cikis.parselId] : [],
      beyanMetni: BEYAN_METNI,
      beyanSurum: BEYAN_SURUM,
      tarih: '',
    };
  }

  function satirUygun(urun, bitki) {
    if (!urun || urun.karantina || urun.durum !== 'Ruhsatlı') return false;
    return (urun.kullanimlar || []).some(u => u.kaynak === 'BKÜ' && bku.bitkiUyar(bitki, u.bitki).uyar && String(u.doz || '').trim() && u.phi && u.phi.durum !== 'eksik');
  }

  function engelMetni(cikis, parseller, secilen, katalog) {
    const byNo = new Map((katalog || []).map(u => [String(u.ruhsatNo), u]));
    const secili = (secilen || []).map(id => (parseller || []).find(p => p.id === id));
    if (!secili.length || secili.some(p => !p)) return 'Seçilen parsel ÇKS listesinde yok. Onay yazılmadı.';
    for (const parsel of secili) {
      for (const satir of cikis.satirlar || []) {
        const urun = byNo.get(String(satir.ruhsatNo));
        if (!satirUygun(urun, parsel.crop)) {
          const ad = satir.urun || ('ruhsat ' + satir.ruhsatNo);
          const yakin = ((urun && urun.kullanimlar) || []).find(u => u.kaynak === 'BKÜ' && bku.bitkiUyar(parsel.crop, u.bitki).ayrim === 'kosul');
          if (yakin) {
            return parsel.crop + ' ile ' + yakin.bitki + ' aynı kullanım değil. Sera, örtüaltı ve tarla ayrı ruhsattır. Onay yazılmadı; bu kullanım uygun sayılmaz.';
          }
          return parsel.crop + ' bitkisi ' + ad + ' için ruhsatlı değil. Onay yazılmadı; bu kullanım uygun sayılmaz.';
        }
      }
    }
    return '';
  }

  async function isle(store, istek) {
    const once = anlik(store);
    const bitti = (ek) => ({ stokAyni: anlik(store) === once, ...ek });
    const coz = await tokenCoz(istek.token, istek.secret, istek.simdi);
    if (!coz.ok) return bitti({ ok: false, neden: coz.neden });
    const cikis = store.byKey.get(coz.payload.c);
    if (!cikis) return bitti({ ok: false, neden: 'Çıkış bulunamadı.' });
    if ((cikis.kullanilanJti || []).includes(coz.payload.j)) {
      return bitti({ ok: false, neden: 'Bu onay bağlantısı daha önce kullanıldı.', cikis });
    }
    if (istek.karar === 'red') {
      cikis.durum = 'reddedildi';
      cikis.kullanilanJti = (cikis.kullanilanJti || []).concat(coz.payload.j);
      cikis.bayiBayragi = { tur: 'red', metin: 'Çiftçi çıkışı reddetti.' };
      return bitti({ ok: true, karar: 'red', cikis });
    }
    if (istek.karar !== 'onay') return bitti({ ok: false, neden: 'Karar onay veya red olmalı.', cikis });
    if (istek.beyanKabul !== true) return bitti({ ok: false, neden: 'Beyan kabul edilmeden onaylanamaz.', cikis });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(istek.tarih || ''))) return bitti({ ok: false, neden: 'Uygulama tarihi gerekli.', cikis });
    const secilen = Array.isArray(istek.secilen) ? istek.secilen.slice() : [];
    if (!secilen.length) return bitti({ ok: false, neden: 'En az bir parsel seçin.', cikis });
    const engel = engelMetni(cikis, istek.parseller, secilen, istek.katalog);
    if (engel) {
      cikis.bayiBayragi = { tur: 'ruhsatsiz', metin: engel, parseller: secilen };
      return bitti({ ok: false, engel: true, neden: engel, uyari: engel, cikis });
    }
    const secili = secilen.map(id => istek.parseller.find(p => p.id === id));
    const farkli = secilen.length !== 1 || secilen[0] !== cikis.parselId || secili.some(p => p.crop !== cikis.bitki);
    cikis.durum = 'onayli';
    cikis.defterDurum = 'çiftçi onayladı';
    cikis.kullanilanJti = (cikis.kullanilanJti || []).concat(coz.payload.j);
    cikis.beyan = {
      surum: BEYAN_SURUM,
      metin: BEYAN_METNI,
      zaman: new Date(istek.simdi).toISOString(),
      uygulamaTarihi: istek.tarih,
      parseller: secili.map(p => ({ id: p.id, ad: p.name || p.ad || '', bitki: p.crop })),
    };
    if (farkli) cikis.bayiBayragi = { tur: 'parsel', metin: 'Çiftçi önerilen parselden veya bitkiden farklı beyan verdi.', parseller: secilen };
    else if (cikis.bayiBayragi && cikis.bayiBayragi.tur === 'ruhsatsiz') cikis.bayiBayragi = null;
    return bitti({ ok: true, karar: 'onay', farkli, cikis });
  }

  return Object.freeze({
    BEYAN_SURUM, BEYAN_METNI, OMUR_MS, tokenUret, tokenCoz, formTaslagi, engelMetni, isle,
  });
});
