/* Çukurova Defteri fiyat görünümü (HTML ve CSS).
   Hal sayfası ve ana sayfa hal alanı düzenini burada değiştirin.
   Veri çekimi, yerinde yazma ve dağıtım: cek.py, patch.js, deploy/build-deploy.js — onlara görünüm kodu eklemeyin. */
function fiyatSablon(C) {
  var esc = C.esc, fmt = C.fmt, ad = C.ad, birimEk = C.birimEk, GUN_M = C.GUN_M;
  var halKaynakNot = C.halKaynakNot;

  var STIL = '<style>.borsa-kart table{width:100%}.tablo-kay{overflow-x:auto;-webkit-overflow-scrolling:touch}.borsa-kart tr.grup th{text-align:left;font:700 .75rem var(--f-arayuz);letter-spacing:.08em;text-transform:uppercase;color:var(--kiremit);padding-top:.9rem}.borsa-kart details{margin:.6rem 0}.borsa-kart summary{cursor:pointer;font:700 .9rem var(--f-arayuz);padding-block:13px}.hal-git{margin:0 0 1rem;font:600 .9rem var(--f-arayuz)}.hal-git a{margin-right:1rem}.yok-not{margin:.5rem 0 0;font-size:.9rem}</style>';

  function satir(s, ortVar) {
    return '<tr><td>' + esc(ad(s.urun)) + esc(birimEk(s.birim)) + '</td><td class="sayi">' + esc(fmt(s.enAz)) + '</td><td class="sayi">' + esc(fmt(s.enCok)) + '</td>' + (ortVar ? '<td class="sayi"><b>' + esc(fmt(s.ort)) + '</b></td>' : '') + '</tr>';
  }
  function tabloHtml(rows, ortVar, bolumler, etiket) {
    var h = '<div class="tablo-kay" tabindex="0" role="region" aria-label="' + esc(etiket || 'Fiyat') + ' fiyat tablosu"><table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th>' + (ortVar ? '<th scope="col" class="sayi">Ortalama</th>' : '') + '</tr></thead><tbody>';
    bolumler.forEach(function (b) {
      if (!b.rows.length) return;
      if (b.baslik) h += '<tr class="grup"><th scope="colgroup" colspan="' + (ortVar ? 4 : 3) + '">' + esc(b.baslik) + '</th></tr>';
      h += b.rows.map(function (s) { return satir(s, ortVar); }).join('');
    });
    return h + '</tbody></table></div>';
  }
  function kaynakSatiri(t, adi) {
    var h = '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(t.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(adi) + '</a>';
    if (t.belge) h += ' · <a href="' + esc(t.belge) + '" target="_blank" rel="noopener nofollow">PDF</a>';
    return h + '</p>';
  }

  function borsaKartiTam(b) {
    var h = '<div class="borsa-kart" id="' + esc(b.id) + '"><h2>' + esc(b.ad) + '</h2>';
    var tablolar = b.tablolar || [];
    if (!tablolar.length || b.durum === 'alinamadi') {
      h += '<p class="yok-not"><b>' + esc(GUN_M) + ' fiyatları alınamadı.</b> ' + (b.not ? esc(b.not) : 'Borsanın bülten sayfasına ulaşılamadı.') + '</p>';
      return h + '</div>';
    }
    tablolar.forEach(function (t, ti) {
      var rows = t.satirlar || [];
      var ortVar = rows.some(function (s) { return s.ort; });
      var ana = rows.filter(function (s) { return !/^TMO /.test(s.urun) && s.grup !== 'diger'; });
      var tmo = rows.filter(function (s) { return /^TMO /.test(s.urun); });
      var dg = rows.filter(function (s) { return s.grup === 'diger' && !/^TMO /.test(s.urun); });
      var bol = [{ rows: ana }, { baslik: 'TMO alım fiyatları', rows: tmo }, { baslik: 'Diğer ürünler', rows: dg }];
      if (!ana.length) bol[2].baslik = null;
      h += '<p class="ara">' + esc(t.baslik) + ', ' + esc(t.tarihMetni) + '</p>' + tabloHtml(rows, ortVar, bol, b.ad + (ti ? ' ' + (ti + 1) : '')) + kaynakSatiri(t, b.ad + ', ' + t.baslik.charAt(0).toLowerCase() + t.baslik.slice(1));
    });
    if (b.not) h += '<p class="yok-not">' + esc(b.not) + '</p>';
    if (b.bulteteYok && b.bulteteYok.length) h += '<p class="yok-not">Bültende yer almayan ürünler: ' + esc(b.bulteteYok.join(', ')) + '.</p>';
    return h + '</div>';
  }

  /* ---------- Hal: sıkı görünüm ----------
     /haller.html: üç şehir yan yana (masaüstü), üstte üç halda da bulunan ürünler, geri kalan her satır
     "Diğer ürünler" açılır bölümünde (sınırlı yükseklikte kaydırılır). Hiçbir satır atılmaz. */
  var SIRA = 'abcçdefgğhıijklmnoöprsştuüvyz';
  function trLower(x) { return String(x).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase(); }
  function kok(u) { return trLower(String(u).split(/[\s(]/)[0]); }
  function trKarsilastir(a, b) {
    a = trLower(a); b = trLower(b);
    for (var i = 0; i < Math.min(a.length, b.length); i++) {
      var x = SIRA.indexOf(a.charAt(i)), y = SIRA.indexOf(b.charAt(i));
      if (x < 0) x = 100 + a.charCodeAt(i); if (y < 0) y = 100 + b.charCodeAt(i);
      if (x !== y) return x - y;
    }
    return a.length - b.length;
  }
  function aralikH(a, b) {
    var x = fmt(a), y = fmt(b);
    if (x === '–') return y;
    if (y === '–' || x === y) return x;
    return x + '–' + y;
  }
  function ortakSatirlar(c, tum) {
    var veri = (tum || [c]).filter(function (x) { return x.durum !== 'alinamadi' && x.satirlar && x.satirlar.length; });
    var sayac = {};
    veri.forEach(function (x) {
      var gor = {};
      x.satirlar.forEach(function (s) { gor[kok(s.urun)] = 1; });
      Object.keys(gor).forEach(function (k) { sayac[k] = (sayac[k] || 0) + 1; });
    });
    var esik = Math.max(veri.length, 1);
    var ortak = Object.keys(sayac).filter(function (k) { return sayac[k] >= esik; });
    if (ortak.length < 8 && esik > 2) { esik = 2; ortak = Object.keys(sayac).filter(function (k) { return sayac[k] >= esik; }); }
    var sec = [];
    ortak.forEach(function (k) {
      var adaylar = c.satirlar.filter(function (s) { return kok(s.urun) === k; });
      if (!adaylar.length) return;
      var en = adaylar[0];
      adaylar.forEach(function (s) { if (ad(s.urun).length < ad(en.urun).length) en = s; });
      sec.push(en);
    });
    return sec;
  }
  var HAL_KAT = ['Sebze', 'Meyve', 'İthal ürün'];
  var HAL_ILK = 8;
  var HAL_ONCELIK = ['domates', 'salatalık', 'biber', 'patlıcan', 'patates', 'soğan', 'limon', 'elma', 'portakal', 'muz', 'mandalina', 'kabak', 'havuç', 'marul'];
  function halBolumler(rows) {
    var out = HAL_KAT.map(function (k) {
      return { baslik: k, rows: rows.filter(function (s) { return s.kategori === k; }) };
    });
    var bilinen = rows.filter(function (s) { return HAL_KAT.indexOf(s.kategori) < 0; });
    if (bilinen.length) out.push({ baslik: 'Diğer', rows: bilinen });
    return out;
  }
  function satirK(s, ortVar) {
    return '<tr><td>' + esc(ad(s.urun)) + esc(birimEk(s.birim)) + '</td><td class="sayi">' + esc(aralikH(s.enAz, s.enCok)) + '</td>' + (ortVar ? '<td class="sayi"><b>' + esc(fmt(s.ort)) + '</b></td>' : '') + '</tr>';
  }
  function tabloK(bolumler, ortVar, etiket, grupsuz) {
    var kolon = ortVar ? 3 : 2;
    var h = '<div class="tablo-kay" tabindex="0" role="region" aria-label="' + esc(etiket) + ' fiyat tablosu"><table class="kisa"><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">Aralık<span class="oku-sadece"> (en düşük–en yüksek, TL/kg)</span></th>' + (ortVar ? '<th scope="col" class="sayi"><abbr title="Ortalama">Ort.</abbr></th>' : '') + '</tr></thead><tbody>';
    bolumler.forEach(function (b) {
      if (!b.rows.length) return;
      if (!grupsuz) h += '<tr class="grup"><th scope="colgroup" colspan="' + kolon + '">' + esc(b.baslik) + '</th></tr>';
      h += b.rows.map(function (s) { return satirK(s, ortVar); }).join('');
    });
    return h + '</tbody></table></div>';
  }
  function halKartiTam(c, i, tum) {
    var h = '<div class="borsa-kart hal-kart" id="' + esc(c.id) + '"><h2>' + esc(c.ad) + ' hali</h2>';
    if (c.durum === 'alinamadi' || !c.satirlar || !c.satirlar.length) {
      return h + '<p class="yok-not"><b>' + esc(GUN_M) + ' fiyatları alınamadı.</b> Belediyenin hal listesine ulaşılamadı.</p><p class="borsa-kaynak">Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.idler) + '</a></p></div>';
    }
    var ortVar = c.satirlar.some(function (s) { return s.ort; });
    var sec = ortakSatirlar(c, tum);
    function oncelik(s) { var i = HAL_ONCELIK.indexOf(kok(s.urun)); return i < 0 ? 999 : i; }
    sec.sort(function (a, b) {
      return (oncelik(a) - oncelik(b)) || trKarsilastir(ad(a.urun), ad(b.urun));
    });
    var ilk = sec.slice(0, HAL_ILK);
    var kalan = c.satirlar.filter(function (s) { return ilk.indexOf(s) < 0; });
    sec = ilk;
    h += '<p class="ara hal-ozet">' + esc(c.idler) + ' · ' + esc(c.tarihMetni) + ' · ' + c.satirlar.length + ' ürün' + '' + '</p>';
    var n = halKaynakNot(c); if (n) h += '<p class="yok-not"><b>' + esc(n) + '</b></p>';
    if (sec.length) h += tabloK([{ baslik: 'Sık aranan ürünler', rows: sec }], ortVar, c.ad + ' hali, sık aranan ürünler', true);
    if (kalan.length) h += '<details class="hal-rest"' + (sec.length ? '' : ' open') + '><summary>' + (sec.length ? 'Tüm ürünleri göster' : 'Tüm ürünler') + ' (+' + kalan.length + ')</summary>' + tabloK(halBolumler(kalan), ortVar, c.ad + ' hali, ' + (sec.length ? 'diğer ürünler' : 'tüm ürünler')) + (c.id === 'mersin' ? '<p class="yok-not">İlçe hallerinin fiyatları ürün adının sonunda ilçe adıyla yazılıdır. En düşük ve en yüksek fiyat bültendeki gibidir, tekil işlemlerin uç değerleri olabilir; ortalama belediyenin yayımladığı değerdir.</p>' : '') + '</details>';
    h += '<p class="borsa-kaynak">TL/kg; adet ve bağ olarak satılanlarda birim ürün adının yanındadır · Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.idler) + ' hal listesi</a>';
    if (c.liste && c.liste !== c.kaynak) h += ' · <a href="' + esc(c.liste) + '" target="_blank" rel="noopener nofollow">Tüm listeler</a>';
    h += '</p>';
    return h + '</div>';
  }

  function anaKartHtml(b) {
    var ortVar = (b.satirlar || []).some(function (s) { return s.ort; });
    var tl = function (v) { return v == null || v === '' ? '–' : esc(v); };
    return '<div class="borsa-kart"><h3>' + esc(b.ad) + '</h3><p class="ara">' + esc(b.tarih || '') + '</p>' +
      '<table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th>' + (ortVar ? '<th scope="col" class="sayi">Ortalama</th>' : '') + '</tr></thead><tbody>' +
      (b.satirlar || []).map(function (s) { return '<tr><td>' + esc(s.urun) + '</td><td class="sayi">' + tl(s.enAz) + '</td><td class="sayi">' + tl(s.enCok) + '</td>' + (ortVar ? '<td class="sayi"><b>' + tl(s.ort) + '</b></td>' : '') + '</tr>'; }).join('') + '</tbody></table>' +
      '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(b.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(b.ad) + '</a>' + (b.not ? ' · ' + esc(b.not) : '') + '</p></div>';
  }

  function halKartHtml(c) {
    var hid = c.ad === 'Mersin' ? 'mersin' : c.ad === 'Adana' ? 'adana' : 'antalya';
    return '<div class="borsa-kart hal-kart"><h3>' + esc(c.ad) + ' hali</h3><p class="ara hal-ozet">' + esc(c.tarih || '') + '</p>' +
      ((c.satirlar || []).length ? '<table class="kisa"><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">Aralık<span class="oku-sadece"> (en düşük–en yüksek, TL/kg)</span></th></tr></thead><tbody>' +
      c.satirlar.map(function (s) { return '<tr><td>' + esc(s.urun) + '</td><td class="sayi">' + esc(aralikH(s.enAz, s.enCok)) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="yok-not"><b>Bu gün alınamadı.</b></p>') +
      '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.kaynakAd) + '</a>' + (c.not ? ' · ' + esc(c.not) : '') + ' · <a href="/haller.html#' + hid + '">Tüm liste</a></p></div>';
  }

  /* Genel CSS (anasayfa.css içine tasarım dağıtımıyla eklenir; sayfa başına yazılmaz). Tek kaynak burası. */
  var HAL_CSS = [
    '/* ===== Tasarım 3 (3 Aralık 2026): hal fiyatları sıkı görünüm ===== */',
    '.oku-sadece { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }',
    '.hal-tek:has(> .hal-kart), #hal-tablolar:has(> .hal-kart) { grid-template-columns: minmax(0, 1fr); gap: var(--b6); align-items: start; }',
    '@media (min-width: 1000px) { .hal-tek:has(> .hal-kart), #hal-tablolar:has(> .hal-kart) { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--b6) var(--b5); } }',
    '.hal-kart h2, .hal-kart h3 { font-size: 1.3rem; line-height: 1.15; }',
    '.hal-kart .hal-ozet { font-size: 0.8125rem; line-height: 1.35; margin-top: var(--b1); }',
    '.hal-kart table.kisa { margin-top: var(--b2); font: 500 0.8125rem/1.25 var(--f-arayuz); font-variant-numeric: tabular-nums; }',
    '.hal-kart table.kisa th { padding: 0 0 0.3rem; font-size: 0.75rem; }',
    '.hal-kart table.kisa td { padding: 0.24rem 0; }',
    '.hal-kart table.kisa th + th, .hal-kart table.kisa td + td { padding-left: var(--b2); }',
    '.hal-kart table.kisa tr.grup th { padding: 0.55rem 0 0.15rem; }',
    '.hal-kart table.kisa .sayi { white-space: nowrap; text-align: right; }',
    '.hal-kart table.kisa td:first-child { overflow-wrap: anywhere; }',
    '.hal-kart details.hal-rest { margin: var(--b3) 0 0; border-top: 1px solid var(--cizgi); }',
    '.hal-kart details.hal-rest > summary { font: 700 0.875rem var(--f-arayuz); padding-block: 13px; }',
    '.hal-rest .tablo-kay { max-height: 26rem; overflow: auto; overscroll-behavior: contain; }',
    '.hal-rest thead th { position: sticky; top: 0; z-index: 1; background: var(--kagit); }',
    '.hal-kart .borsa-kaynak { font-size: 0.75rem; line-height: 1.4; margin-top: var(--b3); }',
    '.hal-kart .yok-not { font-size: 0.8125rem; line-height: 1.4; margin-top: var(--b2); }',
    '@media (max-width: 640px) { .hal-kart table.kisa { font-size: 0.84375rem; } .borsa-kart.hal-kart { overflow-x: visible; } }',
    '/* ===== /Tasarım 3 ===== */'
  ].join('\n');

  function atlilikHtml(maddeler) {
    return '<p class="hal-git">' + maddeler.map(function (m) { return '<a href="#' + m.id + '">' + esc(m.ad) + '</a>'; }).join('') + '</p>';
  }

  function anaSayfaHalBolumu(sehirler) {
    return '\n  <section class="bolum borsa" id="hal" aria-labelledby="hal-baslik">\n    <div class="kap">\n      <div class="bolum-bas">\n        <div>\n          <h2 id="hal-baslik">Hal fiyatları</h2>\n          <p>Mersin, Adana ve Antalya hallerinin günlük toptan sebze ve meyve fiyatları, her şehrin kendi liste tarihiyle. <span id="hal-guncel">Güncelleme: ' + esc(GUN_M) + ' · <a href="/haller.html">Tüm hal fiyatları</a></span></p>\n        </div>\n      </div>\n      <div class="borsa-izgara" id="hal-tablolar">' + sehirler.map(halKartHtml).join('') + '</div>\n    </div>\n  </section>';
  }

  function digerBaslikHtml() {
    return '<h2 style="grid-column:1/-1;margin:1rem 0 0;font:700 1.1rem var(--f-arayuz)">Diğer borsa ve kurum fiyatları</h2>';
  }

  return {
    STIL: STIL,
    HAL_CSS: HAL_CSS,
    tabloHtml: tabloHtml,
    borsaKartiTam: borsaKartiTam,
    halKartiTam: halKartiTam,
    anaKartHtml: anaKartHtml,
    halKartHtml: halKartHtml,
    atlilikHtml: atlilikHtml,
    anaSayfaHalBolumu: anaSayfaHalBolumu,
    digerBaslikHtml: digerBaslikHtml
  };
}
if (typeof module !== 'undefined') module.exports = { fiyatSablon: fiyatSablon };
