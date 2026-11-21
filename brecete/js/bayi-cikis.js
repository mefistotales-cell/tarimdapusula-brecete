/* Bayi çıkışı ekranı. Stok, çıkış kaydedilince bir kez düşer.
 * Çiftçi onayı ayrıdır; onay ve ret stoku değiştirmez.
 * İmza anahtarı depoda yoktur. Tarayıcıda bir kez üretilir ve yalnızca bu test oturumunda durur.
 */
(function (root) {
  'use strict';
  if (!root.document || !root.TPBku || !root.TPStokCikis || !root.TPCiftciOnay || !root.TPCikisBildirim) return;
  const DEFTER = 'tpCikisDefter.v1';
  const ANAHTAR = 'tpOnayAnahtar.test';
  const KUYRUK = 'tpCikisEposta.v1';
  const BILDIRIM = 'tpBildirim.v1';
  let aktifBaglam = '';
  let cikisAnahtari = '';
  let okutulan = [];
  let adetTaslak = {};
  let kulTaslak = {};
  let kamera = null;

  function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function secret() {
    let s = localStorage.getItem(ANAHTAR);
    if (!s) {
      s = crypto.randomUUID();
      localStorage.setItem(ANAHTAR, s);
    }
    return s;
  }
  function stokListesi() {
    const L = (root.TPBayiStok && root.TPBayiStok.stok) || [];
    return L.map((x, i) => ({
      id: 's' + String(i + 1).padStart(3, '0'),
      urun: x.urun,
      adet: Number(x.adet) || 0,
      ruhsatNo: x.ruhsat_no || '',
      gtin: '0868' + String(i + 1).padStart(10, '0'),
    }));
  }
  function oku(anahtar) {
    try { return JSON.parse(localStorage.getItem(anahtar) || 'null'); }
    catch (e) { return null; }
  }
  function yukle(stok) {
    const raw = oku(DEFTER);
    const adet = new Map();
    if (raw && Array.isArray(raw.stok)) raw.stok.forEach(s => adet.set(s.id, Number(s.adet)));
    const kalemler = stok.map(s => ({ ...s, adet: adet.has(s.id) && Number.isFinite(adet.get(s.id)) ? adet.get(s.id) : s.adet }));
    return { kalemler, cikislar: (raw && Array.isArray(raw.cikislar)) ? raw.cikislar : [], baglar: (raw && Array.isArray(raw.baglar)) ? raw.baglar : null };
  }
  function storeFrom(kalemler, cikislar) {
    const store = root.TPStokCikis.yeni(kalemler);
    for (const c of cikislar) {
      store.byKey.set(c.key, c);
      for (const s of c.satirlar || []) if (s.serial) store.seriler.add(s.serial);
    }
    return store;
  }
  function kaydetDurum(store, baglar) {
    const durum = {
      stok: store.kalemler.map(k => ({ id: k.id, adet: k.adet })),
      cikislar: [...store.byKey.values()],
      baglar: baglar || [],
    };
    localStorage.setItem(DEFTER, JSON.stringify(durum));
  }
  function hazir() {
    const stok = stokListesi();
    const durum = yukle(stok);
    const store = storeFrom(durum.kalemler, durum.cikislar);
    const katalog = (root.TPBkuVeri && root.TPBkuVeri.urunler) || [];
    let baglar = durum.baglar;
    if ((!baglar || baglar.length !== stok.length) && root.TPBkuEslesme && root.TPBkuEslesme.length === stok.length) {
      baglar = JSON.parse(JSON.stringify(root.TPBkuEslesme));
      kaydetDurum(store, baglar);
    } else if ((!baglar || baglar.length !== stok.length) && katalog.length) {
      baglar = root.TPBku.bagla(stok, katalog);
      kaydetDurum(store, baglar);
    }
    return { stok, store, katalog, baglar: baglar || [] };
  }
  function guncelStok(ot) {
    return ot.stok.map(s => {
      const k = ot.store.kalemler.find(x => x.id === s.id);
      return { ...s, adet: k ? k.adet : s.adet };
    });
  }
  function bugun() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function notice(t) {
    if (root.TPPilot && TPPilot.notice) TPPilot.notice(t);
  }
  function ciz() {
    if (root.TPPilot && TPPilot.render) TPPilot.render();
  }
  function baglam(draft) {
    return [draft.tc || '', draft.crop || '', draft.parcelId || ''].join('|');
  }
  function sifirla() {
    aktifBaglam = '';
    cikisAnahtari = '';
    okutulan = [];
    adetTaslak = {};
    kulTaslak = {};
  }

  function oneri(draft, ot) {
    const stok = guncelStok(ot);
    return root.TPBku.oner({ stok, katalog: ot.katalog, baglar: ot.baglar, bitki: draft.crop });
  }

  function bolum(draft) {
    const b = baglam(draft);
    if (b !== aktifBaglam) {
      aktifBaglam = b;
      okutulan = [];
      cikisAnahtari = '';
      adetTaslak = {};
      kulTaslak = {};
    }
    if (!cikisAnahtari) cikisAnahtari = 'c' + crypto.randomUUID();
    if (!root.TPBkuVeri || !(root.TPBkuVeri.urunler || []).length) {
      return '<div class="card"><h2>BKÜ kataloğu yok</h2><p>Ruhsat listesi yüklenemedi. Çıkış kaydı yazılmadı.</p></div>';
    }
    const ot = hazir();
    const sonuc = oneri(draft, ot);
    let liste = sonuc.onerilen.slice();
    if (bolum.llmSira) {
      const ids = bolum.llmSira.split(',');
      const used = new Set();
      const sirali = [];
      for (const id of ids) {
        const found = liste.find(s => s.stokId === id && !used.has(s.stokId));
        if (found) { sirali.push(found); used.add(found.stokId); }
      }
      for (const s of liste) if (!used.has(s.stokId)) sirali.push(s);
      liste = sirali;
    }
    let h = '<div class="card" style="margin-top:16px"><h2>BKÜ’ye göre stoktaki ürünler</h2>';
    h += '<p>Yalnızca bu parselin bitkisi için BKÜ kullanım satırı olan ve stoğunuzda bulunan ürünler seçilebilir. Doz ve bekleme süresi BKÜ metnidir. Sera, örtüaltı ve tarla ayrı ruhsattır. Karantina ve ruhsatsız kayıtlar seçilemez.</p>';
    h += '<label for="bku-ara">Ürün ara</label><input id="bku-ara" type="search" autocomplete="off" enterkeyhint="search" placeholder="Ürün adı veya ruhsat no">';
    h += '<p id="bku-ara-sonuc" class="hint">' + liste.length + ' ürün</p>';
    if (sonuc.onayBekleyen.length) {
      h += '<p class="hint">Onay bekleyen eşleştirme (' + sonuc.onayBekleyen.length + '): stok sekmesinden ruhsatı seçin. Bunlar bu listede yer almaz.</p>';
    }
    if (!sonuc.onerilen.length) {
      h += '<div class="empty">Stoğunuzda ' + esc(draft.crop) + ' için birebir BKÜ kullanım satırı olan ürün yok.</div>';
    }
    h += liste.map(o => urunKart(o)).join('');
    const disarida = sonuc.uygunsuz.concat(sonuc.karantina);
    if (disarida.length) {
      h += '<p class="hint" style="margin-top:10px">Bu bitki için seçilemeyen stok: ' + disarida.map(x => esc(x.urun) + ' (' + esc(x.neden) + ')').join(', ') + '</p>';
    }
    h += '<p class="hint">Katalog ' + esc(root.TPBkuVeri.tarih) + ' tarihli açık BKÜ çekimidir. ' + esc(root.TPBkuVeri.kayit) + ' ruhsatlı kayıt vardır. Eşleştirme ada göredir. Düşük güvenli eşleşme stok sekmesinden onaylanır.</p>';
    h += '</div>';
    h += scannerHtml(liste, ot);
    h += '<p class="hint">Stok, çıkış kaydedilince bir kez düşer. Aynı kaydı yeniden göndermek yeniden düşürmez. Çiftçi onaylayana kadar kayıt “onay bekliyor” görünür. Onay ve ret stoku değiştirmez.</p>';
    h += '<div class="cikis-bar"><button type="submit" class="btn" data-submit="bku-cikis"' + (liste.length ? '' : ' disabled') + '>Çıkışı kaydet</button></div>';
    if (root.TP_LLM_ENABLED && typeof root.TP_LLM_SIRALA === 'function' && liste.length > 1) {
      const imza = liste.map(s => s.stokId).join(',');
      if (bolum.llmImza !== imza) {
        bolum.llmImza = imza;
        root.TPBku.sirala(liste, { llm: root.TP_LLM_SIRALA }).then(sira => {
          const yeni = sira.map(s => s.stokId).join(',');
          if (yeni !== imza) { bolum.llmSira = yeni; ciz(); }
        }).catch(() => {});
      }
    }
    return h;
  }

  function scannerHtml(onerilen, ot) {
    let h = '<div class="scanner"><div class="cardhead"><div><h2>Karekod</h2><p class="small muted">USB okuyucu alanı veya kamera. Okutma stoku hemen düşürmez. Örnek numaralar gerçek GS1 kaydı değildir.</p></div><span class="tag">' + okutulan.length + ' kutu</span></div>';
    h += '<label for="bku-scan">Okuyucudan gelen kod</label><div class="scanrow"><input id="bku-scan" autocomplete="off" placeholder="(01)GTIN(21)seri(10)parti"><button type="button" class="btn" data-bku-scan="ekle">Kontrol et</button></div>';
    h += '<div class="actions"><button type="button" class="btn light" data-bku-scan="kamera">Kamerayla okut</button><button type="button" class="btn light" data-bku-scan="kapat" hidden>Kamerayı kapat</button></div>';
    h += '<video id="bku-video" muted playsinline hidden style="width:100%;max-height:260px;border-radius:12px"></video><p id="bku-scan-durum" class="hint" role="status">Çıkış kaydedilmeden stok değişmez.</p>';
    if (okutulan.length) {
      h += '<div class="list"><table><thead><tr><th>Ürün</th><th>Seri</th><th></th></tr></thead><tbody>' + okutulan.map(s => '<tr><td>' + esc(s.urun) + '</td><td>' + esc(s.serial) + '</td><td><button type="button" class="btn light sm" data-bku-cikar="' + esc(s.serial) + '">Çıkar</button></td></tr>').join('') + '</tbody></table></div>';
    }
    const ornek = onerilen.slice(0, 3);
    if (ornek.length) {
      h += '<details><summary>Örnek okutma kodları</summary>' + ornek.map(o => {
        const st = ot.stok.find(s => s.id === o.stokId);
        const kod = '(01)' + (st ? st.gtin : '') + '(21)SER1(10)L1';
        return '<p class="small">' + esc(o.urun) + '<br><code style="user-select:all">' + esc(kod) + '</code></p>';
      }).join('') + '</details>';
    }
    return h + '</div>';
  }

  function stokHtml() {
    if (!root.TPBkuVeri) return '';
    const ot = hazir();
    const stok = guncelStok(ot);
    const byBag = new Map(ot.baglar.map(b => [b.stokId, b]));
    const byNo = new Map(ot.katalog.map(u => [String(u.ruhsatNo), u]));
    let h = '<div class="card" id="bayi-stok"><div class="cardhead"><h2>Stok ve BKÜ eşleşmesi</h2><span class="tag">' + stok.length + ' satır</span></div>';
    h += '<p class="muted small">Adet, bayi listesindeki stoktur. Çıkıştan sonra düşen miktar burada görünür. Düşük güvenli satırda ruhsatı siz seçersiniz. Örnek GTIN gerçek barkod değildir.</p>';
    h += '<div class="list"><table><thead><tr><th>Ürün</th><th>Adet</th><th>BKÜ</th></tr></thead><tbody>';
    h += stok.map(s => {
      const bag = byBag.get(s.id);
      let hucre = 'Eşleşme yok';
      if (bag && (bag.karar === 'yuksek' || bag.karar === 'onaylandi') && bag.ruhsatNo) {
        const u = byNo.get(String(bag.ruhsatNo));
        hucre = 'Ruhsat ' + esc(bag.ruhsatNo) + (u ? ' · ' + esc(u.ad) : '') + (u && u.karantina ? ' · karantina, önerilmez' : '');
      } else if (bag && bag.karar === 'onay') {
        hucre = '<label>Ruhsat seçin</label><select data-bku-aday="' + esc(s.id) + '">' + (bag.adaylar || []).map(a => '<option value="' + esc(a.ruhsatNo) + '">' + esc(a.ruhsatNo) + ' · ' + esc(a.ad) + '</option>').join('') + '</select> <button type="button" class="btn sm" data-bku-onay="' + esc(s.id) + '">Eşleştirmeyi onayla</button>';
      }
      return '<tr><td><b>' + esc(s.urun) + '</b><div class="muted small">örnek GTIN ' + esc(s.gtin) + '</div></td><td>' + esc(s.adet) + '</td><td>' + hucre + '</td></tr>';
    }).join('');
    return h + '</tbody></table></div></div>';
  }

  function bayiOzet() {
    const ot = hazir();
    const liste = [...ot.store.byKey.values()].slice().reverse();
    if (!liste.length) return '';
    return liste.map(c => {
      const durum = c.defterDurum || 'onay bekliyor';
      const bayrak = c.bayiBayragi ? '<div class="warnbox">' + esc(c.bayiBayragi.metin) + '</div>' : '';
      const bildirim = c.bildirim ? (c.bildirim.durum === 'hata'
        ? '<p>Bildirim gitmedi: ' + esc(c.bildirim.hata || 'hata') + '. Çıkış ve stok duruyor.</p><button type="button" class="btn sm" data-cikis-yenile="' + esc(c.key) + '">Bildirimi yeniden dene</button>'
        : '<p class="small">Bildirim bir kez yazıldı. E-posta test kuyruğunda' + (root.TP_EPOSTA_CANLI ? ' değil; canlı gönderim açık.' : '; canlı gönderim kapalı.') + '</p>') : '';
      const link = c.bildirim && c.bildirim.onayUrl ? '<p class="onay-link">Onay bağlantısı tek kullanımlıktır, 14 gün geçerlidir: <code>' + esc(c.bildirim.onayUrl) + '</code></p>' : '';
      const satir = (c.satirlar || []).map(s => esc(s.urun) + ' · ruhsat ' + esc(s.ruhsatNo) + ' · ' + esc(s.adet) + ' adet · doz ' + esc(s.doz) + ' · ' + esc(s.phi && s.phi.metin)).join('<br>');
      return '<div class="card"><div class="cardhead"><h3>Çıkış · ' + esc(c.bitki) + '</h3><span class="tag' + (durum === 'çiftçi onayladı' ? '' : ' amber') + '">' + esc(durum) + '</span></div><div class="small">' + satir + '</div>' + bayrak + bildirim + link + '</div>';
    }).join('');
  }

  function bekleyenSayisi(tc) {
    const ot = hazir();
    return [...ot.store.byKey.values()].filter(c => c.ciftci === tc && c.defterDurum !== 'çiftçi onayladı' && c.durum !== 'reddedildi').length;
  }
  function cikisSayisi(tc) {
    const ot = hazir();
    return [...ot.store.byKey.values()].filter(c => c.ciftci === tc).length;
  }

  function defterHtml(tc) {
    const ot = hazir();
    const liste = [...ot.store.byKey.values()].filter(c => c.ciftci === tc);
    if (!liste.length) return '';
    const satir = liste.map(c => {
      const beyan = c.beyan ? esc(c.beyan.uygulamaTarihi) + ' · sürüm ' + esc(c.beyan.surum) + ' · ' + esc(c.beyan.zaman) : '—';
      const urun = (c.satirlar || []).map(s => esc(s.urun) + ' (' + esc(s.adet) + ')').join(', ');
      return '<tr><td>' + esc(c.defterDurum || 'onay bekliyor') + (c.durum === 'reddedildi' ? '<br><span class="tag red">Çiftçi reddetti</span>' : '') + '</td><td>' + esc(c.bitki) + '</td><td>' + urun + '</td><td>' + beyan + '</td></tr>';
    }).join('');
    return '<div class="card"><h2>Bitki koruma uygulama kaydı</h2><p class="muted small">Bayi çıkışı deftere işlenir. Çiftçi onayından önce durum “onay bekliyor”dur. Onay stoku değiştirmez.</p><div class="list"><table><thead><tr><th>Durum</th><th>Bitki</th><th>Ürün</th><th>Beyan</th></tr></thead><tbody>' + satir + '</tbody></table></div></div>';
  }

  function onayHtml(f) {
    const ot = hazir();
    const token = new URLSearchParams(location.search).get('onay') || '';
    let liste = [...ot.store.byKey.values()].filter(c => c.ciftci === f.tc && c.bildirim && c.bildirim.token);
    if (token) {
      const bulunan = liste.filter(c => c.bildirim.token === token);
      if (!bulunan.length) return '<div class="card"><h2>Onay bağlantısı</h2><div class="warnbox">Bu bağlantı bu cihazdaki çıkışla eşleşmiyor.</div></div>';
      liste = bulunan;
    } else {
      liste = liste.filter(c => c.defterDurum !== 'çiftçi onayladı' && c.durum !== 'reddedildi');
    }
    if (!liste.length) return '<div class="empty">Onay bekleyen çıkış yok.</div>';
    return liste.map(c => onayKart(c, f, ot.katalog)).join('');
  }

  function onayKart(c, f, katalog) {
    if (c.defterDurum === 'çiftçi onayladı') {
      const p = (c.beyan.parseller || []).map(x => esc(x.ad || x.id) + ' · ' + esc(x.bitki)).join(', ');
      return '<div class="card"><h2>Çiftçi onayladı</h2><p>' + esc(c.bitki) + ' · ' + p + '</p><p class="small">Uygulama tarihi ' + esc(c.beyan.uygulamaTarihi) + ' · beyan sürümü ' + esc(c.beyan.surum) + ' · ' + esc(c.beyan.zaman) + '</p><p class="small">' + esc(c.beyan.metin) + '</p><p class="muted small">Stok bu onayla değişmedi.</p></div>';
    }
    if (c.durum === 'reddedildi') {
      return '<div class="card"><h2>Çıkış reddedildi</h2><p>Bu bağlantı kullanıldı. Defter onaylı değildir. Stok değişmedi.</p></div>';
    }
    const taslak = root.TPCiftciOnay.formTaslagi(c, f.parcels);
    const secili = new Set(taslak.secilen);
    const kutular = f.parcels.map(p => '<label class="parsel-satir" for="parsel-' + esc(c.key) + '-' + esc(p.id) + '"><input id="parsel-' + esc(c.key) + '-' + esc(p.id) + '" type="checkbox" name="parsel" value="' + esc(p.id) + '"' + (secili.has(p.id) ? ' checked' : '') + ' data-onay-parsel="1"><span>' + esc(p.name) + ' (' + esc(p.ada) + '/' + esc(p.parsel) + ') · ' + esc(p.crop) + '</span></label>').join('');
    const urun = (c.satirlar || []).map(s => '<p>' + esc(s.urun) + ' · ruhsat ' + esc(s.ruhsatNo) + ' · ' + esc(s.adet) + ' adet · doz ' + esc(s.doz) + ' · hasat öncesi bekleme: ' + esc(s.phi && s.phi.metin) + '</p>').join('');
    const engel = root.TPCiftciOnay.engelMetni(c, f.parcels, taslak.secilen, katalog);
    const tarih = bugun();
    const kilidi = engel
      ? 'Onayla kapalı: beyan edilen parselin bitkisi bu ürün için ruhsatlı değil.'
      : 'Onayla kapalı. Beyan kutusunu işaretleyince açılır.';
    return '<div class="card" data-onay-kart="' + esc(c.key) + '"><h2>Çıkış onayı</h2><p>Önerilen bitki: <b>' + esc(c.bitki) + '</b>. Parsel beyanı ÇKS parsellerinizden seçilir; önerilen parsel işaretlidir, değiştirebilirsiniz.</p>' + urun +
      '<h3>Parsel beyanı</h3>' + kutular +
      '<div class="formgrid" style="margin-top:12px"><div><label for="onay-tarih-' + esc(c.key) + '">Uygulama tarihi</label><input id="onay-tarih-' + esc(c.key) + '" type="date" name="tarih" lang="tr" value="' + tarih + '"></div></div>' +
      '<p class="hint" data-tarih-yazi>Seçili tarih: ' + esc(tarihYazi(tarih)) + '</p>' +
      '<div data-onay-uyari>' + (engel ? uyariKutusu(engel) : '') + '</div>' +
      '<label class="beyan-satir" for="beyan-' + esc(c.key) + '"><input id="beyan-' + esc(c.key) + '" type="checkbox" name="beyan"><span>Beyanı kabul ediyorum</span></label>' +
      '<p>' + esc(root.TPCiftciOnay.BEYAN_METNI) + '</p><p class="hint">Beyan sürümü ' + esc(root.TPCiftciOnay.BEYAN_SURUM) + '. Onay anındaki metin ve zaman kayda geçer.</p>' +
      '<div class="actions"><button type="button" class="btn" data-onay-karar="onay" data-key="' + esc(c.key) + '" disabled>Onayla</button><button type="button" class="btn light" data-onay-karar="red" data-key="' + esc(c.key) + '">Reddet</button></div>' +
      '<p class="hint" data-onay-engel-yazi>' + esc(kilidi) + '</p>' +
      '<p class="hint">Onay ve ret stok miktarını değiştirmez. Ruhsatı olmayan bitkide onay kaydı yazılmaz.</p></div>';
  }

  function tarihYazi(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    return m ? m[3] + '.' + m[2] + '.' + m[1] : '';
  }

  function uyariKutusu(metin) {
    return '<div class="warnbox" role="alert"><span class="uyari-ikon" aria-hidden="true">!</span><span>' + esc(metin) + '</span></div>';
  }

  function urunKart(o) {
    const nScan = okutulan.filter(s => s.stokId === o.stokId).length;
    const secili = String(kulTaslak[o.stokId] || '0');
    const adet = nScan ? String(nScan) : (adetTaslak[o.stokId] || '');
    const ara = root.TPBku.fold(o.urunAdi + ' ' + o.ruhsatNo + ' ' + o.urun);
    const satirlar = o.kullanimlar.map((u, i) => {
      const id = 'kul-' + o.stokId + '-' + i;
      return '<label class="kullanim-satir" for="' + id + '"><input type="radio" id="' + id + '" name="kul_' + esc(o.stokId) + '" value="' + i + '"' + (String(i) === secili ? ' checked' : '') + '><span><b>' + esc(u.zararli || 'Hedef') + '</b><br>Doz: ' + esc(u.doz) + '<br>Hasat öncesi bekleme: ' + esc(u.phi.metin) + '</span></label>';
    }).join('');
    return '<article class="urun-kart" data-bku-kart data-ara="' + esc(ara) + '"><h3>' + esc(o.urunAdi) + '</h3><p class="hint">Ruhsat ' + esc(o.ruhsatNo) + ' · stok ' + esc(o.adet) + ' adet · ' + esc(o.urun) + '</p><fieldset class="kullanim"><legend>BKÜ kullanım satırı</legend>' + satirlar + '</fieldset><label for="adet-' + esc(o.stokId) + '">Çıkış (adet)</label><input id="adet-' + esc(o.stokId) + '" type="number" name="adet_' + esc(o.stokId) + '" min="0" max="' + esc(o.adet) + '" step="1" inputmode="numeric" value="' + esc(adet) + '"' + (nScan ? ' readonly' : '') + '></article>';
  }

  function ctxOlustur(cikisKaydi) {
    const P = root.TPPilot;
    const fm = P && P.farmer(cikisKaydi.ciftci);
    const d = P && P.dealer(cikisKaydi.bayi);
    const parsel = fm && fm.parcels.find(p => p.id === cikisKaydi.parselId);
    return {
      secret: secret(),
      simdi: Date.now(),
      ciftciAd: fm ? fm.name : '',
      bayiAd: d ? d.name : '',
      tarih: new Date().toLocaleDateString('tr-TR'),
      parsel: parsel && P.plabel ? P.plabel(parsel) : '',
      eposta: (fm && fm.eposta) || '',
      panelUrl: location.origin + '/ciftci-panel.html',
    };
  }

  function panelYaz(paket) {
    const P = root.TPPilot;
    const fm = P.farmer(paket.cikis.ciftci);
    const d = P.dealer(paket.cikis.bayi);
    const nid = 'c' + paket.cikis.key;
    const a = oku(BILDIRIM) || [];
    if (!Array.isArray(a) || a.some(x => x.nid === nid)) return;
    const parsel = fm && fm.parcels.find(p => p.id === paket.cikis.parselId);
    a.unshift({
      nid,
      at: new Date().toISOString(),
      tc: paket.cikis.ciftci,
      farmerName: fm ? fm.name : '',
      dealerName: d ? d.name : '',
      no: 'Çıkış onayı',
      crop: paket.cikis.bitki,
      parcel: parsel && P.plabel ? P.plabel(parsel) : '',
      summary: 'Onay isteği: ' + (paket.cikis.satirlar || []).map(s => s.urun + ' ' + s.adet + ' adet').join(', '),
      read: false,
      status: 'bekliyor',
      tur: 'cikis-onay',
      token: paket.token,
      cikisKey: paket.cikis.key,
    });
    localStorage.setItem(BILDIRIM, JSON.stringify(a.slice(0, 50)));
  }

  async function epostaDep(payload) {
    if (root.TP_EPOSTA_CANLI === true) return root.TPCikisBildirim.epostaGonder(payload, fetch);
    const k = oku(KUYRUK) || [];
    const liste = Array.isArray(k) ? k : [];
    liste.unshift({ at: new Date().toISOString(), to: payload.to, konu_tipi: payload.konu_tipi, alanlar: payload.alanlar });
    localStorage.setItem(KUYRUK, JSON.stringify(liste.slice(0, 20)));
  }

  function deps() {
    return { panel: panelYaz, eposta: epostaDep, sms: root.TPCikisBildirim.smsArayuzu() };
  }

  async function cikisKaydet(form) {
    const P = root.TPPilot;
    const me = P.me();
    if (!me || me.role !== 'dealer') return;
    const draftTc = form.elements.tc.value.trim();
    const fm = P.farmer(draftTc);
    const crop = form.elements.crop.value;
    const parcelId = form.elements.parcelId.value;
    const parsel = P.parcelOf(draftTc, parcelId);
    if (!fm || !parsel || parsel.crop !== crop) { notice('Geçerli parsel seçin.'); return; }
    const ot = hazir();
    const sonuc = oneri({ tc: draftTc, crop, parcelId }, ot);
    const satirlar = [];
    for (const o of sonuc.onerilen) {
      const scans = okutulan.filter(s => s.stokId === o.stokId);
      const el = form.elements['adet_' + o.stokId];
      const yazilan = el ? Number(el.value) : 0;
      const adet = scans.length ? scans.length : yazilan;
      if (!adet) continue;
      if (!Number.isInteger(adet) || adet <= 0) { notice('Adet pozitif tam sayı olmalı.'); return; }
      const kul = o.kullanimlar[Number(form.elements['kul_' + o.stokId].value) || 0];
      if (!kul) { notice('BKÜ kullanım satırı seçin.'); return; }
      if (scans.length) {
        for (const s of scans) {
          satirlar.push({ stokId: o.stokId, adet: 1, gtin: s.gtin, serial: s.serial, izin: true, doz: kul.doz, phi: kul.phi, ruhsatNo: o.ruhsatNo, yontem: 'karekod' });
        }
      } else {
        satirlar.push({ stokId: o.stokId, adet, gtin: (ot.stok.find(s => s.id === o.stokId) || {}).gtin || '', izin: true, doz: kul.doz, phi: kul.phi, ruhsatNo: o.ruhsatNo, yontem: 'elle' });
      }
    }
    if (!satirlar.length) { notice('En az bir ürün için adet girin.'); return; }
    const komut = { key: cikisAnahtari, bayi: me.id, ciftci: fm.tc, parselId: parsel.id, bitki: crop, satirlar };
    try {
      const cevap = await root.TPCikisBildirim.cikisVeBildir(ot.store, komut, ctxOlustur({ ciftci: fm.tc, bayi: me.id, parselId: parsel.id, bitki: crop }), deps());
      kaydetDurum(ot.store, ot.baglar);
      if (cevap.tekrar) { notice('Bu çıkış zaten kayıtlı. Stok yeniden düşmedi, bildirim yeniden gitmedi.'); }
      else if (cevap.bildirim && cevap.bildirim.durum === 'hata') { notice('Çıkış kaydedildi, stok düştü. Bildirim gitmedi; yeniden deneyebilirsiniz.'); }
      else { notice('Çıkış kaydedildi. Stok bir kez düştü. Çiftçi onayı bekleniyor.'); }
      P.S.events.unshift({ at: new Date(), kind: 'Bayi çıkışı', detail: (cevap.tekrar ? 'yeniden deneme · stok aynı' : 'stok bir kez düştü') + ' · defter onay bekliyor', dealer: me.id, tc: fm.tc });
      if (!cevap.tekrar && !(cevap.bildirim && cevap.bildirim.durum === 'hata')) sifirla();
      if (cevap.tekrar) sifirla();
      P.setTab('liste');
      ciz();
    } catch (e) {
      notice(e.message || 'Çıkış yazılamadı.');
    }
  }

  function ekleKod(raw) {
    const form = document.getElementById('f-rx');
    if (!form) throw new Error('Önce çıkış formunu açın.');
    const crop = form.elements.crop.value;
    const code = root.TPBarcode.parse(String(raw || '').trim());
    if (!code.gtin) throw new Error('Kod okunamadı.');
    const ot = hazir();
    const st = ot.stok.find(s => s.gtin === code.gtin);
    if (!st) throw new Error('Bu ürün stok listesinde yok.');
    const sonuc = oneri({ tc: form.elements.tc.value.trim(), crop, parcelId: form.elements.parcelId.value }, ot);
    const o = sonuc.onerilen.find(x => x.stokId === st.id);
    if (!o) throw new Error('Bu ürün seçilen bitki için ruhsatlı stokta değil.');
    if (!code.serial) throw new Error(o.urunAdi + ' bulundu. Çıkış için seri numaralı karekodu okutun ya da adedi elle yazın.');
    if (okutulan.some(s => s.serial === code.serial) || ot.store.seriler.has(code.serial)) throw new Error('Bu seri numarasıyla çıkış zaten var.');
    const kalan = o.adet - okutulan.filter(s => s.stokId === st.id).length;
    if (kalan <= 0) throw new Error('Stoktaki adet kadar okutuldu.');
    okutulan.push({ stokId: st.id, gtin: code.gtin, serial: code.serial, urun: o.urun });
    return o.urun + ' · ' + code.serial + ' hazır. Stok henüz düşmedi.';
  }

  function scanDurum(t) {
    const el = document.getElementById('bku-scan-durum');
    if (el) el.textContent = t;
    notice(t);
  }

  function formdanTaslak() {
    const form = document.getElementById('f-rx');
    if (!form) return;
    for (const el of form.elements) {
      if (el.name && el.name.startsWith('adet_')) adetTaslak[el.name.slice(5)] = el.value;
      if (el.name && el.name.startsWith('kul_') && (el.type !== 'radio' || el.checked)) kulTaslak[el.name.slice(4)] = el.value;
    }
  }

  async function kameraAc() {
    kameraKapat();
    if (!root.BarcodeDetector || !navigator.mediaDevices) { scanDurum('Bu tarayıcı kameradan kod okumuyor. Kodu alana yapıştırın.'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      kamera = stream;
      const video = document.getElementById('bku-video');
      if (!video) { kameraKapat(); return; }
      video.hidden = false;
      const kapat = document.querySelector('[data-bku-scan="kapat"]');
      if (kapat) kapat.hidden = false;
      video.srcObject = stream;
      await video.play();
      const detector = new root.BarcodeDetector({ formats: ['qr_code', 'data_matrix', 'ean_13', 'code_128'] });
      scanDurum('Kodu kameraya gösterin. Stok okutunca düşmez.');
      const kare = async () => {
        if (!kamera || !video.isConnected) return;
        try {
          const codes = await detector.detect(video);
          if (codes.length) {
            formdanTaslak();
            const mesaj = ekleKod(codes[0].rawValue);
            kameraKapat();
            scanDurum(mesaj);
            ciz();
            return;
          }
        } catch (e) { /* bir kare boş geçebilir */ }
        if (kamera) setTimeout(kare, 450);
      };
      kare();
    } catch (e) {
      kameraKapat();
      scanDurum(e.name === 'NotAllowedError' ? 'Kamera izni verilmedi.' : (e.message || 'Kamera açılmadı.'));
    }
  }
  function kameraKapat() {
    if (kamera) { kamera.getTracks().forEach(t => t.stop()); kamera = null; }
    const video = document.getElementById('bku-video');
    if (video) video.hidden = true;
    const kapat = document.querySelector('[data-bku-scan="kapat"]');
    if (kapat) kapat.hidden = true;
  }

  async function onayKarar(key, karar) {
    const kart = document.querySelector('[data-onay-kart="' + key + '"]');
    if (!kart) return;
    const secilen = [...kart.querySelectorAll('input[name="parsel"]:checked')].map(i => i.value);
    const tarih = (kart.querySelector('input[name="tarih"]') || {}).value || '';
    const beyanKabul = !!(kart.querySelector('input[name="beyan"]') || {}).checked;
    const ot = hazir();
    const kayit = ot.store.byKey.get(key);
    if (!kayit || !kayit.bildirim) { notice('Onay bağlantısı bulunamadı.'); return; }
    const fm = root.TPPilot.farmer(kayit.ciftci);
    const cevap = await root.TPCiftciOnay.isle(ot.store, {
      token: kayit.bildirim.token,
      secret: secret(),
      simdi: Date.now(),
      karar,
      parseller: fm ? fm.parcels : [],
      secilen,
      tarih,
      beyanKabul,
      katalog: ot.katalog,
    });
    kaydetDurum(ot.store, ot.baglar);
    if (!cevap.ok) { notice(cevap.neden || 'Onay yazılamadı.'); ciz(); return; }
    notice(karar === 'red' ? 'Çıkış reddedildi. Stok değişmedi.' : 'Beyan kayda geçti. Stok değişmedi.');
    if (karar === 'onay' && root.TPPilot) TPPilot.setTab('kayit');
    ciz();
  }

  document.addEventListener('click', e => {
    const onayBtn = e.target.closest && e.target.closest('[data-bku-onay]');
    if (onayBtn) {
      e.preventDefault();
      const id = onayBtn.dataset.bkuOnay;
      const sec = document.querySelector('[data-bku-aday="' + id + '"]');
      const ot = hazir();
      const i = ot.baglar.findIndex(b => b.stokId === id);
      try {
        ot.baglar[i] = root.TPBku.onayla(ot.baglar[i], sec && sec.value);
        kaydetDurum(ot.store, ot.baglar);
        notice('Eşleştirme onaylandı. Ürün, ruhsatlı olduğu bitkide listeye girer.');
        ciz();
      } catch (err) { notice(err.message || 'Eşleştirme onaylanamadı.'); }
      return;
    }
    const yenile = e.target.closest && e.target.closest('[data-cikis-yenile]');
    if (yenile) {
      e.preventDefault();
      const ot = hazir();
      const kayit = ot.store.byKey.get(yenile.dataset.cikisYenile);
      if (!kayit) return;
      root.TPCikisBildirim.yenidenBildir(ot.store, kayit.key, ctxOlustur(kayit), deps()).then(cevap => {
        kaydetDurum(ot.store, ot.baglar);
        notice(cevap.bildirim.durum === 'gonderildi' ? 'Bildirim yeniden yazıldı. Stok değişmedi.' : 'Bildirim yine gitmedi. Stok değişmedi.');
        ciz();
      }).catch(err => notice(err.message || 'Bildirim yenilenemedi.'));
      return;
    }
    const kararBtn = e.target.closest && e.target.closest('[data-onay-karar]');
    if (kararBtn) {
      e.preventDefault();
      onayKarar(kararBtn.dataset.key, kararBtn.dataset.onayKarar);
      return;
    }
    const cikar = e.target.closest && e.target.closest('[data-bku-cikar]');
    if (cikar) {
      e.preventDefault();
      formdanTaslak();
      okutulan = okutulan.filter(s => s.serial !== cikar.dataset.bkuCikar);
      ciz();
      return;
    }
    const scan = e.target.closest && e.target.closest('[data-bku-scan]');
    if (!scan) return;
    e.preventDefault();
    if (scan.dataset.bkuScan === 'kapat') { kameraKapat(); scanDurum('Kamera kapalı.'); return; }
    if (scan.dataset.bkuScan === 'kamera') { kameraAc(); return; }
    formdanTaslak();
    try { const mesaj = ekleKod(document.getElementById('bku-scan').value); scanDurum(mesaj); ciz(); }
    catch (err) { scanDurum(err.message || 'Kod kabul edilmedi.'); }
  });

  function onayKilidi(kart) {
    const ot = hazir();
    const kayit = ot.store.byKey.get(kart.dataset.onayKart);
    if (!kayit) return;
    const fm = root.TPPilot.farmer(kayit.ciftci);
    const secilen = [...kart.querySelectorAll('input[name="parsel"]:checked')].map(i => i.value);
    const engel = root.TPCiftciOnay.engelMetni(kayit, fm ? fm.parcels : [], secilen, ot.katalog);
    const beyan = !!(kart.querySelector('input[name="beyan"]') || {}).checked;
    const kutu = kart.querySelector('[data-onay-uyari]');
    if (kutu) kutu.innerHTML = engel ? uyariKutusu(engel) : '';
    const btn = kart.querySelector('[data-onay-karar="onay"]');
    if (btn) btn.disabled = !!engel || !beyan;
    const yazi = kart.querySelector('[data-onay-engel-yazi]');
    if (yazi) {
      yazi.textContent = engel
        ? 'Onayla kapalı: beyan edilen parselin bitkisi bu ürün için ruhsatlı değil.'
        : (beyan ? 'Onayla açık. Onay stoku değiştirmez.' : 'Onayla kapalı. Beyan kutusunu işaretleyince açılır.');
    }
  }

  document.addEventListener('input', e => {
    if (!e.target || e.target.id !== 'bku-ara') return;
    const q = root.TPBku.fold(e.target.value.trim());
    let n = 0;
    document.querySelectorAll('[data-bku-kart]').forEach(el => {
      const ok = !q || String(el.dataset.ara || '').includes(q);
      el.hidden = !ok;
      if (ok) n += 1;
    });
    const yazi = document.getElementById('bku-ara-sonuc');
    if (yazi) yazi.textContent = n + ' ürün';
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target && e.target.id === 'bku-ara') e.preventDefault();
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t && t.name && t.name.startsWith('kul_') && (t.type !== 'radio' || t.checked)) kulTaslak[t.name.slice(4)] = t.value;
    if (t && t.name === 'tarih') {
      const kart = t.closest('[data-onay-kart]');
      const yazi = kart && kart.querySelector('[data-tarih-yazi]');
      if (yazi) yazi.textContent = 'Seçili tarih: ' + tarihYazi(t.value);
    }
    if (!t || !t.closest) return;
    const kart = t.closest('[data-onay-kart]');
    if (!kart || !t.matches('[data-onay-parsel], input[name="beyan"]')) return;
    onayKilidi(kart);
  });

  document.addEventListener('submit', e => {
    const btn = e.target.querySelector && e.target.querySelector('[data-submit="bku-cikis"]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    if (!e.target.reportValidity()) return;
    cikisKaydet(e.target);
  }, true);

  window.addEventListener('storage', e => {
    if ((e.key === DEFTER || e.key === BILDIRIM) && root.TPPilot && TPPilot.me()) ciz();
  });
  window.addEventListener('pagehide', kameraKapat);

  root.TPBayiCikis = { bolum, stokHtml, bayiOzet, onayHtml, defterHtml, bekleyenSayisi, cikisSayisi, sifirla };
})(typeof globalThis !== 'undefined' ? globalThis : this);
