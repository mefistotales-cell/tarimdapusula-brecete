async () => {
  const DRY=false;
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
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
  function kaynakAdi(ad, baslik) {
    var eklenti = /^[A-Z]{2,}\b/.test(baslik) ? baslik : (baslik.charAt(0).toLowerCase() + baslik.slice(1));
    return ad + ', ' + eklenti;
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
      h += '<p class="ara">' + esc(t.baslik) + ', ' + esc(t.tarihMetni) + '</p>' + tabloHtml(rows, ortVar, bol, b.ad + (ti ? ' ' + (ti + 1) : '')) + kaynakSatiri(t, kaynakAdi(b.ad, t.baslik));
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

  /* Çukurova Defteri: borsa ve hal fiyatları yaması (veri ve yerinde yazma).
   Görünüm ve CSS: build/sablon.js — düzen değişikliğini oraya yazın, buraya değil. */
var _sablon = (typeof fiyatSablon === 'function') ? { fiyatSablon: fiyatSablon } : require('./sablon');
function apply(V, D) {
  var rapor = { degisen: [], yeni: [] };
  var GUN = D.ts.gun, GUN_M = D.ts.gunMetni, SAAT = D.ts.saat;
  var ORIGIN = 'https://www.cukurovadefteri.com';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fmt(v) { if (v == null || v === '') return '–'; return String(v).replace(/\./g, ','); }
  function need(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  function setKey(k, s) {
    var e = V[k];
    if (e) { need(e.t !== undefined && e.s !== undefined, k + ' metin değil'); if (e.s !== s) { e.s = s; rapor.degisen.push(k); } }
    else { V[k] = { t: 'text/html; charset=utf-8', s: s }; rapor.yeni.push(k); }
  }
  function ad(n) { return String(n).replace(/(\d)\.Sınıf/g, '$1. sınıf').replace(/\.sınıf/g, '. sınıf').replace(/ \)/g, ')'); }
  function birimEk(b) { return b === 'ADET' ? ' (adet)' : b === 'BAĞ' ? ' (bağ)' : ''; }
  function sayi(v) { var m = String(v).match(/[\d.]+/g); return m ? m.map(parseFloat) : []; }

  /* ---------- Ana sayfa borsa kartları (icerik.json biçimi) ---------- */
  function anaSatirlar(b) {
    var out = [];
    (b.tablolar || []).forEach(function (t, i) {
      var rows = (t.satirlar || []).filter(function (s) { return !/^TMO /.test(s.urun) && s.grup !== 'diger'; });
      if (b.id === 'adana' && i > 0) return; // ana sayfada yalnız işlem fiyatları
      var yokluk = rows.filter(function (s) { return s.grup === 'bugday' && s.enAz === 'İşlem yok'; });
      if (yokluk.length > 1) {
        out.push({ urun: 'Buğday (1–3. sınıf, serbest piyasa)', enAz: 'İşlem yok', enCok: 'İşlem yok' });
        rows = rows.filter(function (s) { return yokluk.indexOf(s) < 0; });
      }
      rows.forEach(function (s) { out.push({ urun: ad(s.urun), enAz: fmt(s.enAz), enCok: fmt(s.enCok), ort: s.ort ? fmt(s.ort) : undefined }); });
    });
    return out;
  }
  function anaKart(b) {
    var t0 = (b.tablolar || [])[0];
    var k = { ad: b.ad, tarih: t0 ? ((b.tablolar.length > 1 && b.id === 'mersin' ? 'Teslim fiyatları ve salon bülteni' : t0.baslik) + ', ' + t0.tarihMetni) : GUN_M + ' fiyatları alınamadı',
      kaynak: t0 ? t0.kaynak : b.kaynak, satirlar: anaSatirlar(b) };
    var not = b.not || '';
    if (b.bulteteYok && b.bulteteYok.length) not += (not ? ' ' : '') + 'Bültende yer almayanlar: ' + b.bulteteYok.join(', ') + '.';
    if (not) k.not = not;
    return k;
  }

  /* ---------- Hal ---------- */
  var HAL_ANAHTAR = ['Domates', 'Salatalık', 'Biber', 'Patlıcan', 'Kabak', 'Limon', 'Portakal', 'Mandalina', 'Elma', 'Muz'];
  function halOne(c) {
    var out = [];
    HAL_ANAHTAR.forEach(function (a) {
      if (out.length >= 8) return;
      var r = c.satirlar.filter(function (s) { return s.urun === a; })[0] ||
        c.satirlar.filter(function (s) { return s.urun.indexOf(a) === 0 && s.urun.indexOf(' – ') < 0; })[0];
      if (r && out.indexOf(r) < 0) out.push(r);
    });
    return out.map(function (s) { return { urun: ad(s.urun) + birimEk(s.birim), enAz: fmt(s.enAz), enCok: fmt(s.enCok) }; });
  }
  function halKaynakAd(c) { return c.idler; }
  function halKaynakNot(c) {
    var n = '';
    if (c.durum === 'alinamadi') return GUN_M + ' listesi alınamadı.';
    if (c.tarih !== GUN) n = GUN_M + ' listesi henüz yayımlanmadı; son liste ' + c.tarihMetni + '.';
    return n;
  }
  function halAna(c) {
    var k = { ad: c.ad, tarih: 'Günlük hal listesi, ' + c.tarihMetni, kaynak: c.liste || c.kaynak, kaynakAd: halKaynakAd(c), satirlar: c.durum === 'alinamadi' ? [] : halOne(c) };
    var n = halKaynakNot(c); if (c.id === 'mersin' && c.durum !== 'alinamadi') n += (n ? ' ' : '') + 'Uç değerler bültendeki gibidir.'; if (n) k.not = n;
    return k;
  }
  var sab = _sablon.fiyatSablon({ esc: esc, fmt: fmt, ad: ad, birimEk: birimEk, GUN_M: GUN_M, halKaynakNot: halKaynakNot });
  var STIL = sab.STIL, borsaKartiTam = sab.borsaKartiTam, halKartiTam = sab.halKartiTam;
  var anaKartHtml = sab.anaKartHtml, halKartHtml = sab.halKartHtml;
  var atlilikHtml = sab.atlilikHtml, anaSayfaHalBolumu = sab.anaSayfaHalBolumu, digerBaslikHtml = sab.digerBaslikHtml;

  /* ---------- Genel: bant, menü, alt bilgi ---------- */
  function sembol(b, id) { return b.borsalar.filter(function (x) { return x.id === id; })[0]; }
  function bulSatir(b, id, re) { var x = sembol(b, id); if (!x) return null; var r = null; (x.tablolar || []).forEach(function (t) { (t.satirlar || []).forEach(function (s) { if (!r && re.test(s.urun)) r = s; }); }); return r; }
  function aralik(s) {
    var n = sayi(s.enAz).concat(sayi(s.enCok)); if (!n.length) return null;
    var lo = Math.min.apply(null, n), hi = Math.max.apply(null, n);
    var f = function (x) { return x.toFixed(2).replace('.', ','); };
    return Math.abs(hi - lo) < 0.005 ? f(lo) : f(lo) + '–' + f(hi);
  }
  function bantListesi(eskiBant) {
    var L = [];
    function ekle(href, etiket, s) { if (!s) return; var a = aralik(s); if (a) L.push('<li><a href="' + href + '">' + esc(etiket) + ' <b>' + a + '</b></a></li>'); }
    var B = D.borsa;
    ekle('/borsa.html', 'Buğday (Konya, kırmızı sert 1. grup)', bulSatir(B, 'konya', /^Kırmızı sert ekmeklik buğday \(1\. grup\)/));
    ekle('/borsa.html', 'Buğday (Gaziantep, ekmeklik 1. grup)', bulSatir(B, 'gaziantep', /^Ekmeklik buğday \(1\. grup\)/));
    ekle('/borsa.html', 'Buğday (Mersin, salon)', bulSatir(B, 'mersin', /^Buğday \(ekmeklik\)/));
    ekle('/borsa.html', 'Arpa (Gaziantep)', bulSatir(B, 'gaziantep', /^Çakır arpa/));
    ekle('/borsa.html', 'Mısır (Adana)', bulSatir(B, 'adana', /^Mısır \(1\.Sınıf Serbest/));
    ekle('/borsa.html', 'Soya (Adana)', bulSatir(B, 'adana', /^Soya Fasulyesi/));
    ekle('/borsa/pamuk.html', 'Kütlü pamuk', bulSatir(B, 'adana', /^Kütlü Pamuk/));
    [['mersin', 'Domates', 'Domates'], ['antalya', 'Domates', 'Domates'], ['adana', 'Limon (Enter)', 'Limon'], ['antalya', 'Limon', 'Limon']].forEach(function (p) {
      var c = D.hal.haller.filter(function (x) { return x.id === p[0]; })[0];
      if (!c || c.durum === 'alinamadi') return;
      var r = c.satirlar.filter(function (s) { return s.urun === p[1]; })[0];
      if (r) ekle('/haller.html', p[2] + ' (' + c.ad + ' hali)', r);
    });
    (eskiBant.match(/<li><a href="\/borsa\.html">(Tosun karkas \(ESK\)|Çiğ süt \(USK[^<]*)\s*<b>[^<]*<\/b><\/a><\/li>/g) || []).forEach(function (x) { L.push(x); });
    L.push('<li class="not">TL/kg · her fiyatın bülten tarihi ilgili sayfada yazılı</li>');
    return L.join('');
  }


  function kaydet(k) { if (rapor.degisen.indexOf(k) < 0) rapor.degisen.push(k); }
  function setIfChanged(k, s) {
    var e = V[k];
    if (e) { need(e.t !== undefined && e.s !== undefined, k + ' metin değil'); if (e.s !== s) { e.s = s; kaydet(k); } }
    else { V[k] = { t: 'text/html; charset=utf-8', s: s }; rapor.yeni.push(k); }
  }
  /* Dengeli <div id="..."> içini değiştir; yoksa null. */
  function idIci(html, id) {
    var re = new RegExp('<div\\b[^>]*\\bid="' + id + '"[^>]*>');
    var m = html.match(re);
    if (!m) return null;
    var start = m.index + m[0].length;
    var i = start, depth = 1;
    while (i < html.length && depth > 0) {
      var open = html.indexOf('<div', i), close = html.indexOf('</div>', i);
      if (close < 0) return null;
      if (open >= 0 && open < close && /<div[\s>]/i.test(html.slice(open, open + 5))) { depth++; i = open + 4; }
      else { depth--; if (depth === 0) return { once: html.slice(0, start), ic: html.slice(start, close), sonra: html.slice(close), start: start, end: close, acilis: m[0] }; i = close + 6; }
    }
    return null;
  }
  function idYaz(html, id, ic) {
    var p = idIci(html, id);
    if (!p) return null;
    return p.once + ic + p.sonra;
  }

  /* 1) Bant + (yalnız eski kalıpsa) menü ve alt bilgi */
  var sayac = { bant: 0, menuYeni: 0, menuHazir: 0, altYeni: 0, altHazir: 0, html: 0 };
  var eskiBantOrnek = null;
  Object.keys(V).forEach(function (k) {
    var e = V[k]; if (!/\.html$/.test(k)) return;
    if (!e || typeof e.s !== 'string') return;
    sayac.html++;
    var m = e.s.match(/<ul class="bant-liste" id="piyasa-bant">([\s\S]*?)<\/ul>/);
    if (m && !eskiBantOrnek) eskiBantOrnek = m[1];
  });
  need(eskiBantOrnek, 'bant bulunamadı');
  var YENI_BANT = bantListesi(eskiBantOrnek);
  rapor.bantDegisti = YENI_BANT !== eskiBantOrnek;
  Object.keys(V).forEach(function (k) {
    var e = V[k]; if (!/\.html$/.test(k)) return;
    var s = e.s, o = s;
    s = s.replace(/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/, function () { sayac.bant++; return '<ul class="bant-liste" id="piyasa-bant">' + YENI_BANT + '</ul>'; });
    if (/<a href="\/borsa\.html"( aria-current="page")?>Borsa fiyatları<\/a><a href="\/haller\.html"( aria-current="page")?>Hal fiyatları<\/a>/.test(s) ||
        /<a href="\/borsa\.html"( aria-current="page")?>Borsa fiyatları<\/a><a href="\/haller\.html" aria-current="page">/.test(s)) {
      sayac.menuHazir++;
    } else if (/<a href="\/borsa\.html"( aria-current="page")?>Borsa<\/a><a href="\/konu\//.test(s)) {
      s = s.replace(/<a href="\/borsa\.html"( aria-current="page")?>Borsa<\/a><a href="\/konu\//, function (_, ac) { sayac.menuYeni++; return '<a href="/borsa.html"' + (ac || '') + '>Borsa fiyatları</a><a href="/haller.html">Hal fiyatları</a><a href="/konu/'; });
    }
    if (/<li><a href="\/borsa\.html">Borsa fiyatları<\/a><\/li>\s*<li><a href="\/haller\.html">Hal fiyatları<\/a><\/li>/.test(s)) {
      sayac.altHazir++;
    } else if (/<li><a href="\/borsa\.html">Borsa<\/a><\/li>/.test(s)) {
      s = s.replace(/<li><a href="\/borsa\.html">Borsa<\/a><\/li>/, function () { sayac.altYeni++; return '<li><a href="/borsa.html">Borsa fiyatları</a></li>\n        <li><a href="/haller.html">Hal fiyatları</a></li>'; });
    }
    if (s !== o) { e.s = s; kaydet(k); }
  });
  rapor.sayac = sayac;
  need(sayac.bant >= 170, 'bant sayısı düşük ' + JSON.stringify(sayac));
  need(sayac.menuYeni + sayac.menuHazir >= 170 && sayac.altYeni + sayac.altHazir >= 170, 'menü/alt eksik ' + JSON.stringify(sayac));

  /* 2–3) /borsa.html ve /haller.html: yalnız fiyat bölgesi */
  var bors = D.borsa.borsalar;
  var BORSA_BASLIK = 'Borsa fiyatları bugün: Mersin teslimi fiyatlar | Çukurova Defteri';
  var BORSA_ACIK = 'Mersin teslimi fiyatlar; Adana, Konya ve Gaziantep borsalarında buğday, arpa, mısır ve soya fiyatları. En düşük, en yüksek ve ortalama TL/kg, bülten tarihiyle.';
  var HAL_BASLIK = 'Hal fiyatları bugün: Mersin, Adana, Antalya | Çukurova Defteri';
  var HAL_ACIK = 'Mersin, Adana ve Antalya hallerinde sebze ve meyve toptan fiyatları: en düşük ve en yüksek TL/kg; listenin tarihi ve belediye kaynağıyla.';
  [BORSA_BASLIK, HAL_BASLIK].forEach(function (x) { need(x.length <= 75 && x.indexOf('—') < 0 && x.indexOf('–') < 0, 'başlık: ' + x); });
  [BORSA_ACIK, HAL_ACIK].forEach(function (x) { need(x.length <= 160 && x.indexOf('—') < 0, 'açıklama: ' + x); });

  var GUNCEL_RE = /<span id="guncel">[^<]*<\/span>/;

  function sayfaKur(src, o) {
    var s = src;
    function bir(re, yeni, ad) { var n = 0; s = s.replace(re, function () { n++; return yeni; }); need(n === 1, 'kalıp: ' + ad); }
    bir(/<title>[^<]*<\/title>/, '<title>' + esc(o.baslik) + '</title>', 'title');
    bir(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(o.acik) + '">', 'description');
    bir(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(o.baslik) + '">', 'og:title');
    bir(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(o.acik) + '">', 'og:description');
    bir(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + o.url + '">', 'canonical');
    bir(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + o.url + '">', 'og:url');
    if (/<meta name="twitter:title"/.test(s)) bir(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(o.baslik) + '">', 'twitter:title');
    if (/<meta name="twitter:description"/.test(s)) bir(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(o.acik) + '">', 'twitter:description');
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': o.url, url: o.url, name: o.baslik.replace(' | Çukurova Defteri', '') + ' (' + GUN_M + ')', description: o.acik, inLanguage: 'tr-TR', dateModified: GUN, isPartOf: { '@id': ORIGIN + '/#site' }, publisher: { '@id': ORIGIN + '/#kurulus' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: ORIGIN + '/' }, { '@type': 'ListItem', position: 2, name: o.adYol, item: o.url }] }] };
    bir(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n<!-- \/statik-sayfa -->/, '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>\n<!-- /statik-sayfa -->', 'ld+json');
    bir(/<p class="ara" id="kat-yol">[\s\S]*?<\/p>/, '<p class="ara" id="kat-yol"><a href="/">Ana sayfa</a> · ' + esc(o.adYol) + '</p>', 'kat-yol');
    bir(/<h1 id="kat-baslik">[\s\S]*?<\/h1>/, '<h1 id="kat-baslik">' + esc(o.h1) + '</h1>', 'h1');
    bir(/<p class="kat-ozet" id="kat-ozet">[\s\S]*?<\/p>/, '<p class="kat-ozet" id="kat-ozet">' + o.ozet + '</p>', 'kat-ozet');
    if (o.rehberKaldir) bir(/\s*<!-- kalici-rehberler -->[\s\S]*?<!-- \/kalici-rehberler -->/, '', 'kalici-rehber');
    bir(/(?:<style>[\s\S]*?<\/style><p class="hal-git">[\s\S]*?<\/p>)?<div class="borsa-izgara(?: hal-tek)?" id="kat-liste"[\s\S]*?(?=\n  <\/div>\n<\/main>)/, function () { return (s.indexOf('<style>.borsa-kart table') >= 0 ? '' : STIL) + o.liste; }(), 'kat-liste');
    if (GUNCEL_RE.test(s)) bir(GUNCEL_RE, '<span id="guncel">' + o.dip + '</span>', 'guncel');
    return s;
  }

  function digerBolumu(listeIc) {
    var ix = listeIc.search(/<h2[^>]*>Diğer borsa ve kurum fiyatları<\/h2>/);
    if (ix >= 0) return listeIc.slice(ix);
    var kartlar = [];
    listeIc.replace(/<div class="borsa-kart">(?:(?!<div class="borsa-kart">)[\s\S])*/g, function (m) {
      var h3 = (m.match(/<h[23]>([^<]*)<\/h[23]>/) || [])[1] || '';
      if (/^(Polatlı Ticaret Borsası|Et ve Süt Kurumu|Ulusal Süt Konseyi)$/.test(h3)) kartlar.push(m.replace(/<\/div><\/div>\s*$/, '</div>').replace(/(<\/p>)\s*<\/div>\s*$/, '$1</div>'));
      return m;
    });
    if (kartlar.length === 3) return digerBaslikHtml() + kartlar.join('');
    return null;
  }

  function guncelYaz(s, metin) {
    if (!GUNCEL_RE.test(s)) return s;
    return s.replace(GUNCEL_RE, '<span id="guncel">' + metin + '</span>');
  }
  function dateModYaz(s) {
    return s.replace(/("dateModified":")[^"]+(")/, function (_, a, b) { return a + GUN + b; });
  }
  function halGitYaz(s, html) {
    if (/<p class="hal-git">[\s\S]*?<\/p>/.test(s)) return s.replace(/<p class="hal-git">[\s\S]*?<\/p>/, html);
    var p = idIci(s, 'kat-liste');
    if (!p) return s;
    return s.slice(0, p.start - p.acilis.length) + html + p.acilis + s.slice(p.start);
  }

  var borsaSrc = V['/borsa.html'] && V['/borsa.html'].s; need(borsaSrc, '/borsa.html yok');
  var borsaGit = atlilikHtml(bors.map(function (b) { return { id: b.id, ad: b.id === 'mersin' ? 'Mersin teslimi fiyatlar' : b.ad.replace(' Ticaret Borsası', '') }; }));
  var borsaListeP = idIci(borsaSrc, 'kat-liste');
  need(borsaListeP, '/borsa.html #kat-liste yok');
  var diger = digerBolumu(borsaListeP.ic);
  need(diger && /Polatlı Ticaret Borsası/.test(diger) && /Et ve Süt Kurumu/.test(diger) && /Ulusal Süt Konseyi/.test(diger), 'Diğer kartlar korunamiyor');
  var borsaIc = bors.map(borsaKartiTam).join('') + diger;
  var yeniBorsa = halGitYaz(borsaSrc, borsaGit);
  yeniBorsa = idYaz(yeniBorsa, 'kat-liste', borsaIc);
  need(yeniBorsa, '/borsa.html yazılamadı');
  yeniBorsa = guncelYaz(yeniBorsa, 'Borsa güncelleme: ' + GUN_M);
  yeniBorsa = dateModYaz(yeniBorsa);
  setIfChanged('/borsa.html', yeniBorsa);

  var halGit = atlilikHtml(D.hal.haller.map(function (c) { return { id: c.id, ad: c.ad }; }));
  var halIc = D.hal.haller.map(halKartiTam).join('');
  if (V['/haller.html'] && V['/haller.html'].s) {
    var hs = V['/haller.html'].s;
    need(idIci(hs, 'kat-liste'), '/haller.html #kat-liste yok');
    hs = halGitYaz(hs, halGit);
    hs = idYaz(hs, 'kat-liste', halIc);
    hs = guncelYaz(hs, 'Hal güncelleme: ' + GUN_M);
    hs = dateModYaz(hs);
    setIfChanged('/haller.html', hs);
  } else {
    var halOzet = 'Mersin, Adana ve Antalya büyükşehir belediyelerinin resmî günlük hal listelerinden sebze ve meyve toptan fiyatları. Bunlar haldeki toptan fiyatlardır, market fiyatı değildir. Fiyatlar TL/kg; adet ya da bağ olarak satılanlarda birim ürün adının yanında yazılıdır. Her şehrin kartında listenin tarihi ve kaynağı var. Son güncelleme: ' + GUN_M + '.' +
      '<br>Hububat ve soya için: <a href="/borsa.html">Borsa fiyatları</a> · <a href="/borsa.html#mersin">Mersin teslimi fiyatlar</a>';
    var halListe = '<div class="borsa-izgara hal-tek" id="kat-liste" aria-live="polite">' + halIc + '</div>';
    var stilVar = yeniBorsa.indexOf('<style>.borsa-kart table') >= 0;
    var haller = sayfaKur(yeniBorsa, { baslik: HAL_BASLIK, acik: HAL_ACIK, url: ORIGIN + '/haller.html', adYol: 'Hal fiyatları', h1: 'Hal fiyatları: Mersin, Adana, Antalya', ozet: halOzet, liste: (stilVar ? '' : STIL) + halGit + halListe, dip: 'Hal güncelleme: ' + GUN_M, rehberKaldir: true });
    var n1 = 0;
    haller = haller.replace(/<a href="\/borsa\.html" aria-current="page">Borsa fiyatları<\/a><a href="\/haller\.html">/, function () { n1++; return '<a href="/borsa.html">Borsa fiyatları</a><a href="/haller.html" aria-current="page">'; });
    need(n1 === 1, 'menü aria-current');
    setIfChanged('/haller.html', haller);
  }

  /* 4) icerik.json: yalnız borsa ve hal */
  var ic = JSON.parse(V['/haber/icerik.json'].s);
  need(ic.borsa && ic.borsa.borsalar, 'icerik.borsa yok');
  var tut = ic.borsa.borsalar.filter(function (b) { return /^(Polatlı Ticaret Borsası|Et ve Süt Kurumu|Ulusal Süt Konseyi)$/.test(b.ad); });
  need(tut.length === 3, 'icerik tutulan kart: ' + tut.length);
  var ana = ['adana', 'mersin', 'konya', 'gaziantep'].map(function (id) { return anaKart(sembol(D.borsa, id)); });
  var yeniBorsaJson = { guncelleme: GUN, borsalar: ana.concat(tut) };
  var yeniHalJson = { guncelleme: GUN, sehirler: D.hal.haller.map(halAna) };
  var icerikFiyatDegisti = JSON.stringify(ic.borsa) !== JSON.stringify(yeniBorsaJson) || JSON.stringify(ic.hal || null) !== JSON.stringify(yeniHalJson);
  ic.borsa = yeniBorsaJson;
  ic.hal = yeniHalJson;
  setIfChanged('/haber/icerik.json', JSON.stringify(ic, null, 2) + '\n');

  /* 5) Ana sayfa: borsa ve hal ızgaraları */
  var idx = V['/index.html'].s;
  need(idIci(idx, 'borsa-tablolar'), 'index #borsa-tablolar yok');
  idx = idYaz(idx, 'borsa-tablolar', ic.borsa.borsalar.map(anaKartHtml).join(''));
  if (idIci(idx, 'hal-tablolar')) {
    idx = idYaz(idx, 'hal-tablolar', ic.hal.sehirler.map(halKartHtml).join(''));
  } else {
    var sonSec = idx.indexOf('\n  </section>', idx.indexOf('id="borsa-tablolar"'));
    need(sonSec > 0, 'index borsa bölüm sonu yok');
    var yeniHalSec = anaSayfaHalBolumu(ic.hal.sehirler);
    idx = idx.slice(0, sonSec + '\n  </section>'.length) + '\n' + yeniHalSec + idx.slice(sonSec + '\n  </section>'.length);
  }
  idx = idx.replace(/<span id="borsa-guncel">[\s\S]*?<\/span>/, '<span id="borsa-guncel">Güncelleme: ' + esc(GUN_M) + ' · <a href="/borsa.html">Tüm borsa fiyatları</a></span>');
  idx = idx.replace(/<span id="hal-guncel">[\s\S]*?<\/span>/, '<span id="hal-guncel">Güncelleme: ' + esc(GUN_M) + ' · <a href="/haller.html">Tüm hal fiyatları</a></span>');
  setIfChanged('/index.html', idx);

  /* 6) anasayfa.js: yoksa hal çizici ekle; varsa dokunma */
  var js = V['/haber/anasayfa.js'].s;
  if (js.indexOf('hal-tablolar') < 0) {
    var ek = "    // Hal fiyatları (icerik.json → hal): her şehir için seçili ürünler.\n" +
      "    var hl = d.hal;\n" +
      "    if (hl && $('hal-tablolar')) {\n" +
      "      var tlh = function (v) { return v == null || v === '' ? '–' : esc(v); };\n" +
      "      $('hal-tablolar').innerHTML = (hl.sehirler || []).map(function (c) {\n" +
      "        var id = c.ad === 'Mersin' ? 'mersin' : c.ad === 'Adana' ? 'adana' : 'antalya';\n" +
      "        return '<div class=\"borsa-kart\"><h3>' + esc(c.ad) + ' hali</h3><p class=\"ara\">' + esc(c.tarih || '') + '</p>' +\n" +
      "          ((c.satirlar || []).length ? '<table><thead><tr><th scope=\"col\">Ürün</th><th scope=\"col\" class=\"sayi\">En düşük</th><th scope=\"col\" class=\"sayi\">En yüksek</th></tr></thead><tbody>' +\n" +
      "          c.satirlar.map(function (s) { return '<tr><td>' + esc(s.urun) + '</td><td class=\"sayi\">' + tlh(s.enAz) + '</td><td class=\"sayi\">' + tlh(s.enCok) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class=\"yok-not\"><b>Bu gün alınamadı.</b></p>') +\n" +
      "          '<p class=\"borsa-kaynak\">TL/kg · Kaynak: <a href=\"' + esc(c.kaynak) + '\" target=\"_blank\" rel=\"noopener nofollow\">' + esc(c.kaynakAd) + '</a>' + (c.not ? ' · ' + esc(c.not) : '') + ' · <a href=\"/haller.html#' + id + '\">Tüm liste</a></p></div>';\n" +
      "      }).join('');\n" +
      "      if ($('hal-guncel')) $('hal-guncel').innerHTML = 'Güncelleme: ' + tarih(hl.guncelleme) + ' · <a href=\"/haller.html\">Tüm hal fiyatları</a>';\n" +
      "    }\n";
    var kalip = "    if ($('guncel')) $('guncel').textContent = 'İçerik son güncelleme: '";
    need(js.split(kalip).length === 2, 'anasayfa.js kalıbı');
    js = js.replace(kalip, function () { return ek + kalip; });
    js = js.replace("if ($('borsa-guncel')) $('borsa-guncel').textContent = 'Güncelleme: ' + tarih(bo.guncelleme);",
      "if ($('borsa-guncel')) $('borsa-guncel').innerHTML = 'Güncelleme: ' + tarih(bo.guncelleme) + ' · <a href=\"/borsa.html\">Tüm borsa fiyatları</a>';");
    setIfChanged('/haber/anasayfa.js', js);
    var idx2 = V['/index.html'].s, n3 = 0;
    idx2 = idx2.replace(/haber\/anasayfa\.js\?v=([A-Za-z0-9._-]+)/, function (_, v) { n3++; return 'haber/anasayfa.js?v=' + v.replace(/-fiyat\d+$/, '') + '-fiyat' + GUN.replace(/-/g, ''); });
    need(n3 === 1, 'anasayfa.js ?v');
    setIfChanged('/index.html', idx2);
  }

  /* 7) sitemap, llms.txt: varsa lastmod; yoksa ekle */
  var sm = V['/sitemap.xml'].s;
  if (sm.indexOf('/haller.html') < 0) {
    var ns = 0;
    sm = sm.replace(/(<url><loc>https:\/\/www\.cukurovadefteri\.com\/borsa\.html<\/loc><lastmod>)[^<]*(<\/lastmod><\/url>)/, function (_, a, b) { ns++; return a + GUN + b + '\n<url><loc>' + ORIGIN + '/haller.html</loc><lastmod>' + GUN + '</lastmod></url>'; });
    need(ns === 1, 'sitemap borsa girdisi');
  } else {
    sm = sm.replace(/(<url><loc>https:\/\/www\.cukurovadefteri\.com\/(?:borsa|haller)\.html<\/loc><lastmod>)[^<]*(<\/lastmod><\/url>)/g, function (_, a, b) { return a + GUN + b; });
  }
  setIfChanged('/sitemap.xml', sm);
  if (V['/llms.txt']) {
    var ll = V['/llms.txt'].s;
    var borsaSatir = '- [Borsa fiyatları](' + ORIGIN + '/borsa.html): ' + BORSA_ACIK;
    var halSatir = '- [Hal fiyatları](' + ORIGIN + '/haller.html): ' + HAL_ACIK;
    if (/^- \[Borsa fiyatları\]\(https:\/\/www\.cukurovadefteri\.com\/borsa\.html\):.*$/m.test(ll)) {
      ll = ll.replace(/^- \[Borsa fiyatları\]\(https:\/\/www\.cukurovadefteri\.com\/borsa\.html\):.*$/m, borsaSatir);
    }
    if (/^- \[Hal fiyatları\]\(https:\/\/www\.cukurovadefteri\.com\/haller\.html\):.*$/m.test(ll)) {
      ll = ll.replace(/^- \[Hal fiyatları\]\(https:\/\/www\.cukurovadefteri\.com\/haller\.html\):.*$/m, halSatir);
    } else {
      ll = ll.replace(borsaSatir, borsaSatir + '\n' + halSatir);
    }
    setIfChanged('/llms.txt', ll);
  }

  rapor.icerikFiyatDegisti = icerikFiyatDegisti;
  rapor.fiyatDegisti = !!(rapor.bantDegisti || icerikFiyatDegisti || rapor.yeni.length ||
    rapor.degisen.filter(function (k) { return k === '/borsa.html' || k === '/haller.html' || k === '/index.html' || k === '/haber/icerik.json'; }).length);
  rapor.ozet = { bant: YENI_BANT };
  return { V: V, rapor: rapor };
}

  const D={borsa:{"olusturma":"2026-12-05T08:54:33+03:00","gun":"2026-12-05","birim":"TL/kg","borsalar":[{"id":"adana","ad":"Adana Ticaret Borsası","durum":"eski","tablolar":[{"baslik":"Günlük işlem fiyatları","tarih":"2026-12-04","tarihMetni":"4 Aralık 2026","kaynak":"https://adanatb.org.tr/bultenler/gunluk-islem/04-12-2026/","belge":"https://adanatb.org.tr/wp-content/uploads/2026/12/04122026.pdf","birim":"TL/kg","satirlar":[{"urun":"Buğday (1.Sınıf Serbest Piyasa Fiyatı)","grup":"bugday","enAz":"İşlem yok","enCok":"İşlem yok","ort":null},{"urun":"Buğday (2.Sınıf Serbest Piyasa Fiyatı)","grup":"bugday","enAz":"İşlem yok","enCok":"İşlem yok","ort":null},{"urun":"Buğday (3.Sınıf Serbest Piyasa Fiyatı)","grup":"bugday","enAz":"İşlem yok","enCok":"İşlem yok","ort":null},{"urun":"Mısır (1.Sınıf Serbest Piyasa Fiyatı)","grup":"misir","enAz":"14.50","enCok":"14.70","ort":null},{"urun":"Mısır (1.Sınıf TÜRİB Ort. Fiyatı)","grup":"misir","enAz":"14.50","enCok":"14.70","ort":null},{"urun":"Ayçiçeği (40 Rand. Serbest Piyasa Fiyatı)","grup":"diger","enAz":"32.50","enCok":"33.50","ort":null},{"urun":"Soya Fasulyesi","grup":"soya","enAz":"27.00–28.00","enCok":"28.00–29.00","ort":null},{"urun":"Çiğit (Roll.Mak.Top %5 Emp.)","grup":"diger","enAz":"17.50","enCok":"18.00","ort":null},{"urun":"Kütlü Pamuk (40 Rand. Makine Toplama)","grup":"diger","enAz":"38.00","enCok":"39.50","ort":null},{"urun":"Roll. Çuk. Std. Eks.(41R)","grup":"diger","enAz":"93.00","enCok":"94.00","ort":null},{"urun":"Roll. Çuk. Std. 1B (51-52R)","grup":"diger","enAz":"92.00","enCok":"93.00","ort":null},{"urun":"TMO Ekmeklik Buğday (1.Sınıf)","grup":"bugday","enAz":"16.75","enCok":"16.75","ort":null},{"urun":"TMO Ekmeklik Buğday (2.Sınıf)","grup":"bugday","enAz":"16.50","enCok":"16.50","ort":null},{"urun":"TMO Ekmeklik Buğday (3.Sınıf)","grup":"bugday","enAz":"15.75","enCok":"15.75","ort":null}]},{"baslik":"Günlük bülten, gerçekleşen işlemler","tarih":"2026-12-03","tarihMetni":"3 Aralık 2026","kaynak":"https://adanatb.org.tr/bultenler/gunluk-bulten/03-12-2026-2/","belge":"https://adanatb.org.tr/wp-content/uploads/2026/12/03.12.2026.pdf","birim":"TL/kg","satirlar":[{"urun":"Buğday","grup":"bugday","enAz":null,"enCok":null,"ort":"19.00","miktarKg":322700},{"urun":"Buğday","grup":"bugday","enAz":null,"enCok":null,"ort":"19.70","miktarKg":1979040},{"urun":"Buğday (2.sınıf)","grup":"bugday","enAz":null,"enCok":null,"ort":"18.00","miktarKg":251060},{"urun":"Buğday (2.sınıf)","grup":"bugday","enAz":null,"enCok":null,"ort":"18.50","miktarKg":286440},{"urun":"Mısır","grup":"misir","enAz":"13.66","enCok":"14.50","ort":null,"miktarKg":16401638},{"urun":"Ayçiçeği (Yağlık)","grup":"diger","enAz":null,"enCok":null,"ort":"30.00","miktarKg":19560},{"urun":"Ayçiçeği (Yağlık)","grup":"diger","enAz":null,"enCok":null,"ort":"31.60","miktarKg":16560}]}],"not":"5 Aralık 2026 bülteni henüz yayımlanmadı; son yayımlanan bülten (4 Aralık 2026) gösteriliyor.","bulteteYok":["arpa","çavdar","yulaf"]},{"id":"mersin","ad":"Mersin Ticaret Borsası","durum":"eski","tablolar":[{"baslik":"Teslim fiyatları","tarih":"2026-12-02","tarihMetni":"2 Aralık 2026","kaynak":"https://mersintb.org.tr/gunlukFiyatlar/GUNLUK_FIYAT_LISTESI","birim":"TL/kg","satirlar":[{"urun":"Kırmızı mercimek","grup":"diger","enAz":"42.00","enCok":"42.00","ort":null,"not":"Kaynakta ton başına yazılı; kg'a çevrildi"},{"urun":"Nohut","grup":"diger","enAz":"37.50","enCok":"37.50","ort":null,"not":"Kaynakta ton başına yazılı; kg'a çevrildi"},{"urun":"Fasulye","grup":"diger","enAz":"67.00","enCok":"67.00","ort":null,"not":"Kaynakta ton başına yazılı; kg'a çevrildi"},{"urun":"Pop corn","grup":"diger","enAz":"33.00","enCok":"33.00","ort":null,"not":"Kaynakta ton başına yazılı; kg'a çevrildi"},{"urun":"Buğday (Konya malları)","grup":"bugday","enAz":"18.00","enCok":"18.00","ort":null,"not":"Kaynakta ton başına yazılı; kg'a çevrildi"},{"urun":"Buğday (Doğu malları)","grup":"bugday","enAz":"19.50","enCok":"19.50","ort":null,"not":"Kaynakta ton başına yazılı; kg'a çevrildi"}]},{"baslik":"Günlük bülten, salon satışları","tarih":"2026-12-03","tarihMetni":"3 Aralık 2026","kaynak":"https://mersintb.org.tr/bulten/GUNLUK_BULTEN","birim":"TL/kg","satirlar":[{"urun":"Buğday (natürel)","grup":"bugday","enAz":"28.00","enCok":"44.38","ort":"28.90","miktarKg":6770,"not":"TACİR"},{"urun":"Buğday (makarnalık)","grup":"bugday","enAz":"18.96","enCok":"19.54","ort":"19.40","miktarKg":1179880,"not":"MÜSTAHSIL"},{"urun":"Buğday (makarnalık)","grup":"bugday","enAz":"17.93","enCok":"18.19","ort":"18.09","miktarKg":4097280,"not":"TACİR"},{"urun":"Buğday (yemlik)","grup":"bugday","enAz":"12.00","enCok":"12.00","ort":"12.00","miktarKg":12960,"not":"TACİR"},{"urun":"Buğday kepeği","grup":"bugday","enAz":"16.11","enCok":"16.36","ort":"16.30","miktarKg":122440,"not":"TACİR"},{"urun":"Buğday aşur.paketli","grup":"bugday","enAz":"21.00","enCok":"38.75","ort":"24.91","miktarKg":16594,"not":"TACİR"},{"urun":"Buğday (döğmelik)","grup":"bugday","enAz":"23.50","enCok":"23.50","ort":"23.50","miktarKg":12000,"not":"TACİR"},{"urun":"Buğday (kara)","grup":"bugday","enAz":"45.75","enCok":"45.75","ort":"45.75","miktarKg":150,"not":"TACİR"}]}],"not":"Teslim fiyatları listesi 2 Aralık 2026 tarihli; 5 Aralık 2026 için henüz güncellenmedi. Salon bülteninde 5 Aralık 2026 için henüz işlem yok; son bülten 3 Aralık 2026.","bulteteYok":["arpa","mısır","çavdar","yulaf","soya"]},{"id":"konya","ad":"Konya Ticaret Borsası","durum":"eski","tablolar":[{"baslik":"TR Hububat Bülteni (Konya sütunu)","tarih":"2026-12-04","tarihMetni":"4 Aralık 2026","kaynak":"https://www.polatliborsa.org.tr/tr-hububat-bulteni/","birim":"TL/kg","satirlar":[{"urun":"Düşük Vasıflı Durum Buğdayı","grup":"bugday","enAz":"16.601","enCok":"16.601","ort":"16.601","miktarKg":35000},{"urun":"Standart Dışı Durum Buğdayı","grup":"bugday","enAz":"16.601","enCok":"16.601","ort":"16.601","miktarKg":35000},{"urun":"Kırmızı Sert Buğday (1.Derece)","grup":"bugday","enAz":"20.314","enCok":"21.308","ort":"20.9431","miktarKg":80000},{"urun":"Kırmızı Sert Buğday (2.Derece)","grup":"bugday","enAz":"19.202","enCok":"20.705","ort":"20.0231","miktarKg":90000},{"urun":"Kırmızı Sert Buğday (3.Derece)","grup":"bugday","enAz":"18.142","enCok":"18.142","ort":"18.142","miktarKg":28000},{"urun":"Beyaz Sert Buğday (3.Derece)","grup":"bugday","enAz":"22.50","enCok":"22.50","ort":"22.50","miktarKg":30000},{"urun":"Diğer Kırmızı Buğday (2.Derece)","grup":"bugday","enAz":"17.402","enCok":"17.402","ort":"17.402","miktarKg":30000},{"urun":"Diğer Kırmızı Buğday (3.Derece)","grup":"bugday","enAz":"16.667","enCok":"18.507","ort":"17.5696","miktarKg":53000},{"urun":"Diğer Beyaz Buğday (3.Derece)","grup":"bugday","enAz":"16.001","enCok":"16.001","ort":"16.001","miktarKg":4000},{"urun":"Standart Dışı Buğday","grup":"bugday","enAz":"19.752","enCok":"19.752","ort":"19.752","miktarKg":27000},{"urun":"Beyaz Arpa (1.Grup)","grup":"arpa","enAz":"15.501","enCok":"15.665","ort":"15.5855","miktarKg":84000},{"urun":"Beyaz Arpa (2.Grup)","grup":"arpa","enAz":"15.074","enCok":"15.461","ort":"15.4056","miktarKg":58000},{"urun":"Standart Dışı Arpa","grup":"arpa","enAz":"14.828","enCok":"14.828","ort":"14.828","miktarKg":21000},{"urun":"Standart Dışı Mısır","grup":"misir","enAz":"9.601","enCok":"15.382","ort":"13.1693","miktarKg":3376000}],"okuma":"polatliborsa.org.tr"}],"not":"5 Aralık 2026 bülteni henüz alınamadı; son bülten 4 Aralık 2026. Konya Ticaret Borsası sitesine erişilemediğinde Polatlı Borsası'nın yayımladığı TR Hububat Bülteni'ndeki Konya sütunu kullanılır.","bulteteYok":["çavdar","yulaf","soya"]},{"id":"gaziantep","ad":"Gaziantep Ticaret Borsası","durum":"eski","tablolar":[{"baslik":"Salon satış fiyatları","tarih":"2026-12-04","tarihMetni":"4 Aralık 2026","kaynak":"https://www.gtb.org.tr/salon-satis-fiyatlari","birim":"TL/kg","satirlar":[{"urun":"Sert buğday (Güneydoğu - baklavalık)","grup":"bugday","enAz":"19.50","enCok":"19.70","ort":null},{"urun":"Sert buğday (Güneydoğu - 1. grup)","grup":"bugday","enAz":"18.50","enCok":"19.00","ort":null},{"urun":"Sert buğday (Güneydoğu - 2. grup)","grup":"bugday","enAz":"18.00","enCok":"18.20","ort":null},{"urun":"Ekmeklik buğday (1. grup)","grup":"bugday","enAz":"19.00","enCok":"19.50","ort":null},{"urun":"Ekmeklik buğday (2. grup)","grup":"bugday","enAz":"18.40","enCok":"18.70","ort":null},{"urun":"Ekmeklik buğday (3. grup)","grup":"bugday","enAz":"17.20","enCok":"17.50","ort":null},{"urun":"Ekmeklik buğday (yemlik)","grup":"bugday","enAz":"16.00","enCok":"16.40","ort":null},{"urun":"Çakır arpa","grup":"arpa","enAz":"15.60","enCok":"15.65","ort":null},{"urun":"Beyaz arpa (İç Anadolu)","grup":"arpa","enAz":"15.50","enCok":"15.60","ort":null},{"urun":"Mısır (1. grup - naturel)","grup":"misir","enAz":"14.50","enCok":"14.60","ort":null},{"urun":"Mısır (3. grup - rutubetli)","grup":"misir","enAz":"13.50","enCok":"13.60","ort":null}]}],"not":"5 Aralık 2026 listesi henüz yayımlanmadı; son liste 4 Aralık 2026. Borsanın TÜRİB fiyatları sayfasındaki son bülten 10 Ocak 2025 tarihli olduğu için kullanılmadı.","bulteteYok":["çavdar","yulaf","soya"]}],"alinamayan":[]},hal:{"olusturma":"2026-12-05T08:54:33+03:00","gun":"2026-12-05","haller":[{"id":"mersin","ad":"Mersin","idler":"Mersin Büyükşehir Belediyesi","tarih":"2026-12-04","tarihMetni":"4 Aralık 2026","kaynak":"https://www.mersin.bel.tr/hal-fiyatlari","satirlar":[{"urun":"Alabaş (Kohlrabi) (Beyaz) (iyi tarım)","kategori":"Sebze","enAz":"40.00","enCok":"40.00","ort":"40.00","birim":"KG","sube":"Merkez","ham":"ALABAŞ(KOHLRABİ)"},{"urun":"Bakla Taze (Sakız)","kategori":"Sebze","enAz":"130.00","enCok":"130.00","ort":"130.00","birim":"KG","sube":"Merkez","ham":"BAKLA TAZE"},{"urun":"Beyaz Lahana","kategori":"Sebze","enAz":"4.00","enCok":"22.00","ort":"11.19","birim":"KG","sube":"Merkez","ham":"BEYAZ LAHANA"},{"urun":"Biber Çarliston","kategori":"Sebze","enAz":"7.00","enCok":"45.00","ort":"19.68","birim":"KG","sube":"Merkez","ham":"BİBER ÇARLİSTON"},{"urun":"Biber Çarliston (iyi tarım)","kategori":"Sebze","enAz":"15.00","enCok":"15.00","ort":"15.00","birim":"KG","sube":"Merkez","ham":"BİBER ÇARLİSTON"},{"urun":"Biber Dolmalık (iyi tarım)","kategori":"Sebze","enAz":"15.00","enCok":"30.00","ort":"28.84","birim":"KG","sube":"Merkez","ham":"BİBER DOLMALIK"},{"urun":"Biber Dolmalık","kategori":"Sebze","enAz":"10.00","enCok":"85.00","ort":"22.98","birim":"KG","sube":"Merkez","ham":"BİBER DOLMALIK"},{"urun":"Biber Salçalık (Kapya)","kategori":"Sebze","enAz":"10.00","enCok":"80.00","ort":"50.28","birim":"KG","sube":"Merkez","ham":"BİBER SALÇALIK (KAPYA)"},{"urun":"Biber Sivri (Süs)","kategori":"Sebze","enAz":"103.00","enCok":"103.00","ort":"103.00","birim":"KG","sube":"Merkez","ham":"BİBER SİVRİ"},{"urun":"Biber Sivri (Meksika)","kategori":"Sebze","enAz":"60.00","enCok":"150.00","ort":"90.47","birim":"KG","sube":"Merkez","ham":"BİBER SİVRİ"},{"urun":"Biber Sivri (Kıl)","kategori":"Sebze","enAz":"30.00","enCok":"70.00","ort":"49.17","birim":"KG","sube":"Merkez","ham":"BİBER SİVRİ"},{"urun":"Biber Sivri (Cin)","kategori":"Sebze","enAz":"40.00","enCok":"355.00","ort":"227.42","birim":"KG","sube":"Merkez","ham":"BİBER SİVRİ"},{"urun":"Biber Sivri","kategori":"Sebze","enAz":"10.00","enCok":"355.00","ort":"25.91","birim":"KG","sube":"Merkez","ham":"BİBER SİVRİ"},{"urun":"Biber Sivri (Köybiberi)","kategori":"Sebze","enAz":"15.00","enCok":"62.00","ort":"32.58","birim":"KG","sube":"Merkez","ham":"BİBER SİVRİ"},{"urun":"Biberiye","kategori":"Sebze","enAz":"35.00","enCok":"62.50","ort":"39.17","birim":"KG","sube":"Merkez","ham":"BİBERİYE"},{"urun":"Brokoli","kategori":"Sebze","enAz":"8.00","enCok":"75.00","ort":"28.16","birim":"KG","sube":"Merkez","ham":"BROKOLİ"},{"urun":"Deniz Börülcesi (Deniz Otu Ege Otu)","kategori":"Sebze","enAz":"22.00","enCok":"35.00","ort":"28.50","birim":"KG","sube":"Merkez","ham":"DENİZ BÖRÜLCESİ(DENİZ OTU EGE OTU)"},{"urun":"Dereotu (Yaş-Taze)","kategori":"Sebze","enAz":"5.05","enCok":"18.00","ort":"9.97","birim":"BAĞ","sube":"Merkez","ham":"DEREOTU (YAŞ-TAZE)"},{"urun":"Domates (Ayaş)","kategori":"Sebze","enAz":"15.00","enCok":"40.00","ort":"21.68","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Petemek (Erik))","kategori":"Sebze","enAz":"31.00","enCok":"31.00","ort":"31.00","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Beef) (iyi tarım)","kategori":"Sebze","enAz":"20.00","enCok":"50.00","ort":"31.75","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Cherry)","kategori":"Sebze","enAz":"40.00","enCok":"45.00","ort":"43.31","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Salkım)","kategori":"Sebze","enAz":"15.00","enCok":"80.00","ort":"45.77","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Beef)","kategori":"Sebze","enAz":"25.00","enCok":"25.00","ort":"25.00","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Kokteyl)","kategori":"Sebze","enAz":"20.00","enCok":"80.00","ort":"36.06","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Pembe)","kategori":"Sebze","enAz":"53.00","enCok":"60.00","ort":"57.40","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates","kategori":"Sebze","enAz":"7.00","enCok":"65.00","ort":"21.65","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (iyi tarım)","kategori":"Sebze","enAz":"70.00","enCok":"70.00","ort":"70.00","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Domates (Salkım) (iyi tarım)","kategori":"Sebze","enAz":"40.00","enCok":"170.00","ort":"73.20","birim":"KG","sube":"Merkez","ham":"DOMATES"},{"urun":"Enginar","kategori":"Sebze","enAz":"20.00","enCok":"35.00","ort":"25.55","birim":"KG","sube":"Merkez","ham":"ENGİNAR"},{"urun":"Havuç (iyi tarım)","kategori":"Sebze","enAz":"15.00","enCok":"40.00","ort":"35.83","birim":"KG","sube":"Merkez","ham":"HAVUÇ"},{"urun":"Ispanak (iyi tarım)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":"12.13","birim":"KG","sube":"Merkez","ham":"ISPANAK"},{"urun":"Ispanak","kategori":"Sebze","enAz":"5.00","enCok":"60.00","ort":"18.28","birim":"KG","sube":"Merkez","ham":"ISPANAK"},{"urun":"Kabak","kategori":"Sebze","enAz":"10.00","enCok":"90.00","ort":"51.90","birim":"KG","sube":"Merkez","ham":"KABAK"},{"urun":"Karalahana","kategori":"Sebze","enAz":"6.00","enCok":"16.00","ort":"10.76","birim":"KG","sube":"Merkez","ham":"KARALAHANA"},{"urun":"Karnabahar","kategori":"Sebze","enAz":"5.00","enCok":"60.00","ort":"20.38","birim":"KG","sube":"Merkez","ham":"KARNABAHAR"},{"urun":"Kereviz","kategori":"Sebze","enAz":"8.00","enCok":"50.00","ort":"29.86","birim":"KG","sube":"Merkez","ham":"KEREVİZ"},{"urun":"Kırmızı Lahana","kategori":"Sebze","enAz":"5.00","enCok":"31.00","ort":"14.22","birim":"KG","sube":"Merkez","ham":"KIRMIZI LAHANA"},{"urun":"Kuzukulağı","kategori":"Sebze","enAz":"10.00","enCok":"30.00","ort":"10.63","birim":"KG","sube":"Merkez","ham":"KUZUKULAĞI"},{"urun":"Labada","kategori":"Sebze","enAz":"5.00","enCok":"5.00","ort":"5.00","birim":"KG","sube":"Merkez","ham":"LABADA"},{"urun":"Mantar (iyi tarım)","kategori":"Sebze","enAz":"155.00","enCok":"200.00","ort":"166.20","birim":"KG","sube":"Merkez","ham":"MANTAR"},{"urun":"Mantar","kategori":"Sebze","enAz":"200.00","enCok":"239.76","ort":"219.17","birim":"KG","sube":"Merkez","ham":"MANTAR"},{"urun":"Marul Göbekli (Marul Göbekli (Yağlı-Kop Salat))","kategori":"Sebze","enAz":"3.70","enCok":"50.00","ort":"12.18","birim":"ADET","sube":"Merkez","ham":"MARUL GÖBEKLİ"},{"urun":"Marul Iceberg","kategori":"Sebze","enAz":"6.50","enCok":"70.00","ort":"26.47","birim":"ADET","sube":"Merkez","ham":"MARUL ICEBERG"},{"urun":"Marul Iceberg (iyi tarım)","kategori":"Sebze","enAz":"20.00","enCok":"20.00","ort":"20.00","birim":"ADET","sube":"Merkez","ham":"MARUL ICEBERG"},{"urun":"Marul Kıvırcık (Kıvırcık Kırmızı (Lolorosso))","kategori":"Sebze","enAz":"10.00","enCok":"55.00","ort":"36.40","birim":"ADET","sube":"Merkez","ham":"MARUL KIVIRCIK"},{"urun":"Marul Kıvırcık","kategori":"Sebze","enAz":"6.00","enCok":"350.00","ort":"23.07","birim":"ADET","sube":"Merkez","ham":"MARUL KIVIRCIK"},{"urun":"Marul Kıvırcık (Kıvırcık (Lolorosso Y.))","kategori":"Sebze","enAz":"15.00","enCok":"20.83","ort":"15.27","birim":"ADET","sube":"Merkez","ham":"MARUL KIVIRCIK"},{"urun":"Maydanoz","kategori":"Sebze","enAz":"4.00","enCok":"15.00","ort":"8.32","birim":"BAĞ","sube":"Merkez","ham":"MAYDANOZ"},{"urun":"Nane","kategori":"Sebze","enAz":"4.00","enCok":"19.00","ort":"7.61","birim":"BAĞ","sube":"Merkez","ham":"NANE"},{"urun":"Pancar","kategori":"Sebze","enAz":"6.00","enCok":"95.00","ort":"22.78","birim":"KG","sube":"Merkez","ham":"PANCAR"},{"urun":"Patates","kategori":"Sebze","enAz":"6.20","enCok":"30.25","ort":"16.48","birim":"KG","sube":"Merkez","ham":"PATATES"},{"urun":"Patates (iyi tarım)","kategori":"Sebze","enAz":"7.00","enCok":"8.00","ort":"7.31","birim":"KG","sube":"Merkez","ham":"PATATES"},{"urun":"Patlıcan","kategori":"Sebze","enAz":"10.00","enCok":"80.00","ort":"28.40","birim":"KG","sube":"Merkez","ham":"PATLICAN"},{"urun":"Pazı","kategori":"Sebze","enAz":"5.00","enCok":"20.00","ort":"6.26","birim":"KG","sube":"Merkez","ham":"PAZI"},{"urun":"Pırasa","kategori":"Sebze","enAz":"5.00","enCok":"40.00","ort":"24.45","birim":"KG","sube":"Merkez","ham":"PIRASA"},{"urun":"Roka","kategori":"Sebze","enAz":"4.00","enCok":"18.00","ort":"7.40","birim":"BAĞ","sube":"Merkez","ham":"ROKA"},{"urun":"Salatalık (Çengelköy)","kategori":"Sebze","enAz":"61.00","enCok":"61.00","ort":"61.00","birim":"KG","sube":"Merkez","ham":"SALATALIK"},{"urun":"Salatalık (Silor)","kategori":"Sebze","enAz":"20.00","enCok":"85.00","ort":"27.42","birim":"KG","sube":"Merkez","ham":"SALATALIK"},{"urun":"Salatalık (iyi tarım)","kategori":"Sebze","enAz":"60.15","enCok":"60.15","ort":"60.15","birim":"KG","sube":"Merkez","ham":"SALATALIK"},{"urun":"Salatalık","kategori":"Sebze","enAz":"8.00","enCok":"90.00","ort":"51.74","birim":"KG","sube":"Merkez","ham":"SALATALIK"},{"urun":"Sarımsak Kuru (iyi tarım)","kategori":"Sebze","enAz":"50.00","enCok":"130.00","ort":"100.27","birim":"KG","sube":"Merkez","ham":"SARIMSAK KURU"},{"urun":"Sarımsak Kuru","kategori":"Sebze","enAz":"15.00","enCok":"120.00","ort":"43.87","birim":"KG","sube":"Merkez","ham":"SARIMSAK KURU"},{"urun":"Sarımsak Taze (iyi tarım)","kategori":"Sebze","enAz":"10.00","enCok":"10.00","ort":"10.00","birim":"KG","sube":"Merkez","ham":"SARIMSAK TAZE"},{"urun":"Semizotu","kategori":"Sebze","enAz":"6.00","enCok":"25.00","ort":"14.26","birim":"KG","sube":"Merkez","ham":"SEMİZOTU"},{"urun":"Soğan Kuru (Beyaz (Gümüş))","kategori":"Sebze","enAz":"35.00","enCok":"42.00","ort":"38.94","birim":"KG","sube":"Merkez","ham":"SOĞAN KURU"},{"urun":"Soğan Kuru (Mor)","kategori":"Sebze","enAz":"35.00","enCok":"40.00","ort":"38.49","birim":"KG","sube":"Merkez","ham":"SOĞAN KURU"},{"urun":"Soğan Kuru (Mor) (iyi tarım)","kategori":"Sebze","enAz":"7.00","enCok":"27.25","ort":"7.24","birim":"KG","sube":"Merkez","ham":"SOĞAN KURU"},{"urun":"Soğan Kuru (iyi tarım)","kategori":"Sebze","enAz":"8.00","enCok":"8.50","ort":"8.39","birim":"KG","sube":"Merkez","ham":"SOĞAN KURU"},{"urun":"Soğan Kuru","kategori":"Sebze","enAz":"5.00","enCok":"45.25","ort":"11.83","birim":"KG","sube":"Merkez","ham":"SOĞAN KURU"},{"urun":"Şalgam","kategori":"Sebze","enAz":"7.00","enCok":"40.00","ort":"30.10","birim":"KG","sube":"Merkez","ham":"ŞALGAM"},{"urun":"Tatlı Patates","kategori":"Sebze","enAz":"30.00","enCok":"100.00","ort":"39.05","birim":"KG","sube":"Merkez","ham":"TATLI PATATES"},{"urun":"Tere","kategori":"Sebze","enAz":"4.00","enCok":"18.00","ort":"12.70","birim":"BAĞ","sube":"Merkez","ham":"TERE"},{"urun":"Turp (Kırmızı)","kategori":"Sebze","enAz":"6.00","enCok":"52.00","ort":"18.48","birim":"KG","sube":"Merkez","ham":"TURP"},{"urun":"Turp (Fındık)","kategori":"Sebze","enAz":"11.00","enCok":"20.00","ort":"15.50","birim":"KG","sube":"Merkez","ham":"TURP"},{"urun":"Turp (Siyah)","kategori":"Sebze","enAz":"10.00","enCok":"40.00","ort":"37.06","birim":"KG","sube":"Merkez","ham":"TURP"},{"urun":"Turp (Japon)","kategori":"Sebze","enAz":"20.00","enCok":"20.00","ort":"20.00","birim":"KG","sube":"Merkez","ham":"TURP"},{"urun":"Turp (Çin)","kategori":"Sebze","enAz":"8.00","enCok":"10.00","ort":"9.50","birim":"KG","sube":"Merkez","ham":"TURP"},{"urun":"Turp Beyaz","kategori":"Sebze","enAz":"5.00","enCok":"50.00","ort":"15.40","birim":"KG","sube":"Merkez","ham":"TURP BEYAZ"},{"urun":"Turp Beyaz (iyi tarım)","kategori":"Sebze","enAz":"15.00","enCok":"40.00","ort":"24.46","birim":"KG","sube":"Merkez","ham":"TURP BEYAZ"},{"urun":"Yeşil Soğan","kategori":"Sebze","enAz":"10.00","enCok":"140.00","ort":"37.55","birim":"KG","sube":"Merkez","ham":"YEŞİL SOĞAN"},{"urun":"Zencefil","kategori":"Sebze","enAz":"25.00","enCok":"270.00","ort":"154.34","birim":"KG","sube":"Merkez","ham":"ZENCEFİL"},{"urun":"Mantar – Anamur","kategori":"Sebze","enAz":"135.00","enCok":"135.00","ort":"135.00","birim":"KG","sube":"Anamur","ham":"MANTAR"},{"urun":"Patlıcan – Anamur","kategori":"Sebze","enAz":"27.00","enCok":"33.00","ort":"31.50","birim":"KG","sube":"Anamur","ham":"PATLICAN"},{"urun":"Patlıcan – Aydıncık","kategori":"Sebze","enAz":"40.00","enCok":"40.00","ort":"40.00","birim":"KG","sube":"Aydıncık","ham":"PATLICAN"},{"urun":"Salatalık – Aydıncık","kategori":"Sebze","enAz":"35.00","enCok":"74.00","ort":"64.10","birim":"KG","sube":"Aydıncık","ham":"SALATALIK"},{"urun":"Domates (Salkım) – Erdemli","kategori":"Sebze","enAz":"20.00","enCok":"45.00","ort":"30.44","birim":"KG","sube":"Erdemli","ham":"DOMATES"},{"urun":"Domates (Cherry) – Erdemli","kategori":"Sebze","enAz":"50.00","enCok":"50.00","ort":"50.00","birim":"KG","sube":"Erdemli","ham":"DOMATES"},{"urun":"Domates – Erdemli","kategori":"Sebze","enAz":"5.00","enCok":"40.00","ort":"21.72","birim":"KG","sube":"Erdemli","ham":"DOMATES"},{"urun":"Karnabahar – Erdemli","kategori":"Sebze","enAz":"15.00","enCok":"15.00","ort":"15.00","birim":"KG","sube":"Erdemli","ham":"KARNABAHAR"},{"urun":"Patlıcan – Erdemli","kategori":"Sebze","enAz":"30.00","enCok":"50.00","ort":"36.67","birim":"KG","sube":"Erdemli","ham":"PATLICAN"},{"urun":"Beyaz Lahana – Tarsus","kategori":"Sebze","enAz":"4.00","enCok":"10.00","ort":"6.90","birim":"KG","sube":"Tarsus","ham":"BEYAZ LAHANA"},{"urun":"Biber Çarliston – Tarsus","kategori":"Sebze","enAz":"20.00","enCok":"80.00","ort":"29.62","birim":"KG","sube":"Tarsus","ham":"BİBER ÇARLİSTON"},{"urun":"Biber Dolmalık – Tarsus","kategori":"Sebze","enAz":"21.00","enCok":"80.00","ort":"57.74","birim":"KG","sube":"Tarsus","ham":"BİBER DOLMALIK"},{"urun":"Biber Salçalık (Kapya) – Tarsus","kategori":"Sebze","enAz":"25.00","enCok":"100.00","ort":"54.00","birim":"KG","sube":"Tarsus","ham":"BİBER SALÇALIK (KAPYA)"},{"urun":"Biber Sivri (Köybiberi) – Tarsus","kategori":"Sebze","enAz":"22.00","enCok":"55.00","ort":"42.31","birim":"KG","sube":"Tarsus","ham":"BİBER SİVRİ"},{"urun":"Biber Sivri – Tarsus","kategori":"Sebze","enAz":"21.00","enCok":"80.00","ort":"50.87","birim":"KG","sube":"Tarsus","ham":"BİBER SİVRİ"},{"urun":"Biber Sivri (Kıl) – Tarsus","kategori":"Sebze","enAz":"50.00","enCok":"75.00","ort":"67.86","birim":"KG","sube":"Tarsus","ham":"BİBER SİVRİ"},{"urun":"Brokoli – Tarsus","kategori":"Sebze","enAz":"10.00","enCok":"45.00","ort":"36.92","birim":"KG","sube":"Tarsus","ham":"BROKOLİ"},{"urun":"Dereotu (Yaş-Taze) – Tarsus","kategori":"Sebze","enAz":"5.00","enCok":"5.00","ort":"5.00","birim":"BAĞ","sube":"Tarsus","ham":"DEREOTU (YAŞ-TAZE)"},{"urun":"Domates – Tarsus","kategori":"Sebze","enAz":"15.00","enCok":"70.00","ort":"26.21","birim":"KG","sube":"Tarsus","ham":"DOMATES"},{"urun":"Domates (Ayaş) – Tarsus","kategori":"Sebze","enAz":"15.00","enCok":"15.00","ort":"15.00","birim":"KG","sube":"Tarsus","ham":"DOMATES"},{"urun":"Fasulye Taze (Sarıkız) – Tarsus","kategori":"Sebze","enAz":"35.00","enCok":"35.00","ort":"35.00","birim":"KG","sube":"Tarsus","ham":"FASULYE TAZE"},{"urun":"Ispanak – Tarsus","kategori":"Sebze","enAz":"10.00","enCok":"25.00","ort":"23.06","birim":"KG","sube":"Tarsus","ham":"ISPANAK"},{"urun":"Kabak – Tarsus","kategori":"Sebze","enAz":"10.00","enCok":"50.00","ort":"42.54","birim":"KG","sube":"Tarsus","ham":"KABAK"},{"urun":"Karalahana – Tarsus","kategori":"Sebze","enAz":"6.00","enCok":"6.00","ort":"6.00","birim":"KG","sube":"Tarsus","ham":"KARALAHANA"},{"urun":"Karnabahar – Tarsus","kategori":"Sebze","enAz":"6.00","enCok":"40.00","ort":"22.81","birim":"KG","sube":"Tarsus","ham":"KARNABAHAR"},{"urun":"Kırmızı Lahana – Tarsus","kategori":"Sebze","enAz":"6.50","enCok":"35.00","ort":"13.35","birim":"KG","sube":"Tarsus","ham":"KIRMIZI LAHANA"},{"urun":"Kuzukulağı – Tarsus","kategori":"Sebze","enAz":"5.00","enCok":"5.00","ort":"5.00","birim":"KG","sube":"Tarsus","ham":"KUZUKULAĞI"},{"urun":"Marul Göbekli (Marul Göbekli (Yağlı-Kop Salat)) – Tarsus","kategori":"Sebze","enAz":"10.00","enCok":"60.00","ort":"19.60","birim":"ADET","sube":"Tarsus","ham":"MARUL GÖBEKLİ"},{"urun":"Marul Iceberg – Tarsus","kategori":"Sebze","enAz":"10.00","enCok":"100.00","ort":"16.03","birim":"ADET","sube":"Tarsus","ham":"MARUL ICEBERG"},{"urun":"Marul Kıvırcık – Tarsus","kategori":"Sebze","enAz":"8.00","enCok":"15.00","ort":"11.14","birim":"ADET","sube":"Tarsus","ham":"MARUL KIVIRCIK"},{"urun":"Maydanoz – Tarsus","kategori":"Sebze","enAz":"4.00","enCok":"15.00","ort":"4.73","birim":"BAĞ","sube":"Tarsus","ham":"MAYDANOZ"},{"urun":"Nane – Tarsus","kategori":"Sebze","enAz":"5.00","enCok":"5.00","ort":"5.00","birim":"BAĞ","sube":"Tarsus","ham":"NANE"},{"urun":"Patates (Taze) – Tarsus","kategori":"Sebze","enAz":"10.00","enCok":"10.00","ort":"10.00","birim":"KG","sube":"Tarsus","ham":"PATATES"},{"urun":"Patates – Tarsus","kategori":"Sebze","enAz":"15.00","enCok":"35.00","ort":"18.39","birim":"KG","sube":"Tarsus","ham":"PATATES"},{"urun":"Patlıcan – Tarsus","kategori":"Sebze","enAz":"6.00","enCok":"60.00","ort":"26.08","birim":"KG","sube":"Tarsus","ham":"PATLICAN"},{"urun":"Pazı – Tarsus","kategori":"Sebze","enAz":"7.00","enCok":"7.00","ort":"7.00","birim":"KG","sube":"Tarsus","ham":"PAZI"},{"urun":"Pırasa – Tarsus","kategori":"Sebze","enAz":"15.00","enCok":"35.00","ort":"24.99","birim":"KG","sube":"Tarsus","ham":"PIRASA"},{"urun":"Salatalık – Tarsus","kategori":"Sebze","enAz":"20.00","enCok":"80.00","ort":"52.14","birim":"KG","sube":"Tarsus","ham":"SALATALIK"},{"urun":"Sarımsak Kuru – Tarsus","kategori":"Sebze","enAz":"30.00","enCok":"100.00","ort":"32.26","birim":"KG","sube":"Tarsus","ham":"SARIMSAK KURU"},{"urun":"Sarımsak Taze – Tarsus","kategori":"Sebze","enAz":"25.00","enCok":"25.00","ort":"25.00","birim":"KG","sube":"Tarsus","ham":"SARIMSAK TAZE"},{"urun":"Semizotu – Tarsus","kategori":"Sebze","enAz":"25.00","enCok":"40.00","ort":"27.86","birim":"KG","sube":"Tarsus","ham":"SEMİZOTU"},{"urun":"Soğan Kuru – Tarsus","kategori":"Sebze","enAz":"10.00","enCok":"35.00","ort":"16.06","birim":"KG","sube":"Tarsus","ham":"SOĞAN KURU"},{"urun":"Turp (Japon) – Tarsus","kategori":"Sebze","enAz":"7.00","enCok":"15.00","ort":"7.21","birim":"KG","sube":"Tarsus","ham":"TURP"},{"urun":"Turp (Kırmızı) – Tarsus","kategori":"Sebze","enAz":"6.00","enCok":"7.50","ort":"7.01","birim":"KG","sube":"Tarsus","ham":"TURP"},{"urun":"Turp Beyaz – Tarsus","kategori":"Sebze","enAz":"15.00","enCok":"15.00","ort":"15.00","birim":"KG","sube":"Tarsus","ham":"TURP BEYAZ"},{"urun":"Salatalık – Bozyazı/Tekeli","kategori":"Sebze","enAz":"65.00","enCok":"65.00","ort":"65.00","birim":"KG","sube":"Bozyazı/Tekeli","ham":"SALATALIK"},{"urun":"Patlıcan – Bozyazı/Tekmen","kategori":"Sebze","enAz":"55.00","enCok":"55.00","ort":"55.00","birim":"KG","sube":"Bozyazı/Tekmen","ham":"PATLICAN"},{"urun":"Salatalık – Bozyazı/Tekmen","kategori":"Sebze","enAz":"55.00","enCok":"65.00","ort":"60.68","birim":"KG","sube":"Bozyazı/Tekmen","ham":"SALATALIK"},{"urun":"Ahududu (Frambuaz)","kategori":"Meyve","enAz":"3160.00","enCok":"3160.00","ort":"3160.00","birim":"KG","sube":"Merkez","ham":"AHUDUDU(FRAMBUAZ)"},{"urun":"Ananas","kategori":"Meyve","enAz":"60.00","enCok":"126.92","ort":"94.63","birim":"KG","sube":"Merkez","ham":"ANANAS"},{"urun":"Armut (Deveci)","kategori":"Meyve","enAz":"7.00","enCok":"65.00","ort":"32.11","birim":"KG","sube":"Merkez","ham":"ARMUT"},{"urun":"Armut (Santamari)","kategori":"Meyve","enAz":"10.00","enCok":"70.00","ort":"29.12","birim":"KG","sube":"Merkez","ham":"ARMUT"},{"urun":"Armut","kategori":"Meyve","enAz":"10.00","enCok":"70.00","ort":"23.22","birim":"KG","sube":"Merkez","ham":"ARMUT"},{"urun":"Armut (Ankara)","kategori":"Meyve","enAz":"15.00","enCok":"20.00","ort":"17.50","birim":"KG","sube":"Merkez","ham":"ARMUT"},{"urun":"Avokado","kategori":"Meyve","enAz":"18.70","enCok":"125.00","ort":"33.76","birim":"ADET","sube":"Merkez","ham":"AVOKADO"},{"urun":"Ayva","kategori":"Meyve","enAz":"5.00","enCok":"60.00","ort":"19.20","birim":"KG","sube":"Merkez","ham":"AYVA"},{"urun":"Balkabağı","kategori":"Meyve","enAz":"9.00","enCok":"13.00","ort":"11.67","birim":"KG","sube":"Merkez","ham":"BALKABAĞI"},{"urun":"Böğürtlen","kategori":"Meyve","enAz":"3160.00","enCok":"3160.00","ort":"3160.00","birim":"KG","sube":"Merkez","ham":"BÖĞÜRTLEN"},{"urun":"Çilek","kategori":"Meyve","enAz":"251.00","enCok":"350.00","ort":"296.51","birim":"KG","sube":"Merkez","ham":"ÇİLEK"},{"urun":"Çilek (iyi tarım)","kategori":"Meyve","enAz":"305.00","enCok":"450.00","ort":"320.41","birim":"KG","sube":"Merkez","ham":"ÇİLEK"},{"urun":"Elma (Gala) (iyi tarım)","kategori":"Meyve","enAz":"28.00","enCok":"28.00","ort":"28.00","birim":"KG","sube":"Merkez","ham":"ELMA"},{"urun":"Elma (iyi tarım)","kategori":"Meyve","enAz":"15.00","enCok":"60.00","ort":"31.80","birim":"KG","sube":"Merkez","ham":"ELMA"},{"urun":"Elma","kategori":"Meyve","enAz":"7.00","enCok":"55.00","ort":"20.86","birim":"KG","sube":"Merkez","ham":"ELMA"},{"urun":"Elma Golden (iyi tarım)","kategori":"Meyve","enAz":"50.00","enCok":"55.00","ort":"51.17","birim":"KG","sube":"Merkez","ham":"ELMA GOLDEN"},{"urun":"Elma Golden","kategori":"Meyve","enAz":"10.00","enCok":"35.00","ort":"19.34","birim":"KG","sube":"Merkez","ham":"ELMA GOLDEN"},{"urun":"Elma Granny Smıth (iyi tarım)","kategori":"Meyve","enAz":"53.00","enCok":"53.00","ort":"53.00","birim":"KG","sube":"Merkez","ham":"ELMA GRANNY SMITH"},{"urun":"Elma Granny Smıth","kategori":"Meyve","enAz":"30.00","enCok":"50.00","ort":"45.26","birim":"KG","sube":"Merkez","ham":"ELMA GRANNY SMITH"},{"urun":"Elma Starkıng (Elma, Starking)","kategori":"Meyve","enAz":"20.00","enCok":"50.00","ort":"31.14","birim":"KG","sube":"Merkez","ham":"ELMA STARKING"},{"urun":"Erik","kategori":"Meyve","enAz":"20.00","enCok":"25.00","ort":"22.16","birim":"KG","sube":"Merkez","ham":"ERİK"},{"urun":"Frenk Üzümü","kategori":"Meyve","enAz":"1480.00","enCok":"1600.00","ort":"1571.43","birim":"KG","sube":"Merkez","ham":"FRENK ÜZÜMÜ"},{"urun":"Greyfurt","kategori":"Meyve","enAz":"4.20","enCok":"27.00","ort":"13.65","birim":"KG","sube":"Merkez","ham":"GREYFURT"},{"urun":"Greyfurt (iyi tarım)","kategori":"Meyve","enAz":"8.00","enCok":"8.00","ort":"8.00","birim":"KG","sube":"Merkez","ham":"GREYFURT"},{"urun":"Havuç","kategori":"Meyve","enAz":"4.00","enCok":"48.57","ort":"12.12","birim":"KG","sube":"Merkez","ham":"HAVUÇ"},{"urun":"Havuç (İri (Takoz))","kategori":"Meyve","enAz":"4.00","enCok":"30.00","ort":"10.15","birim":"KG","sube":"Merkez","ham":"HAVUÇ"},{"urun":"Havuç (Kırmızı)","kategori":"Meyve","enAz":"14.00","enCok":"14.00","ort":"14.00","birim":"KG","sube":"Merkez","ham":"HAVUÇ"},{"urun":"Havuç (Siyah)","kategori":"Meyve","enAz":"10.00","enCok":"25.20","ort":"14.70","birim":"KG","sube":"Merkez","ham":"HAVUÇ"},{"urun":"Havuç (Beypazarı)","kategori":"Meyve","enAz":"10.00","enCok":"10.00","ort":"10.00","birim":"KG","sube":"Merkez","ham":"HAVUÇ"},{"urun":"Hindistan Cevizi","kategori":"Meyve","enAz":"57.00","enCok":"130.25","ort":"62.57","birim":"ADET","sube":"Merkez","ham":"HİNDİSTAN CEVİZİ"},{"urun":"Karambola","kategori":"Meyve","enAz":"2300.00","enCok":"2300.00","ort":"2300.00","birim":"KG","sube":"Merkez","ham":"KARAMBOLA"},{"urun":"Karpuz (Çekirdeksiz)","kategori":"Meyve","enAz":"7.00","enCok":"7.00","ort":"7.00","birim":"KG","sube":"Merkez","ham":"KARPUZ"},{"urun":"Karpuz","kategori":"Meyve","enAz":"22.00","enCok":"61.00","ort":"43.71","birim":"KG","sube":"Merkez","ham":"KARPUZ"},{"urun":"Kavun (Galya)","kategori":"Meyve","enAz":"165.25","enCok":"165.25","ort":"165.25","birim":"KG","sube":"Merkez","ham":"KAVUN"},{"urun":"Kavun","kategori":"Meyve","enAz":"21.00","enCok":"35.00","ort":"29.22","birim":"KG","sube":"Merkez","ham":"KAVUN"},{"urun":"Kavun (Kırkağaç)","kategori":"Meyve","enAz":"27.00","enCok":"40.00","ort":"32.02","birim":"KG","sube":"Merkez","ham":"KAVUN"},{"urun":"Kayısı","kategori":"Meyve","enAz":"20.00","enCok":"20.00","ort":"20.00","birim":"KG","sube":"Merkez","ham":"KAYISI"},{"urun":"Kestane","kategori":"Meyve","enAz":"90.00","enCok":"340.00","ort":"153.65","birim":"KG","sube":"Merkez","ham":"KESTANE"},{"urun":"Kivi","kategori":"Meyve","enAz":"15.00","enCok":"100.00","ort":"58.66","birim":"KG","sube":"Merkez","ham":"KİVİ"},{"urun":"Limon (Enter)","kategori":"Meyve","enAz":"8.00","enCok":"25.00","ort":"22.78","birim":"KG","sube":"Merkez","ham":"LİMON"},{"urun":"Limon","kategori":"Meyve","enAz":"3.00","enCok":"600.00","ort":"10.99","birim":"KG","sube":"Merkez","ham":"LİMON"},{"urun":"Limon (Mayer) (iyi tarım)","kategori":"Meyve","enAz":"12.00","enCok":"12.00","ort":"12.00","birim":"KG","sube":"Merkez","ham":"LİMON"},{"urun":"Limon (iyi tarım)","kategori":"Meyve","enAz":"5.00","enCok":"5.00","ort":"5.00","birim":"KG","sube":"Merkez","ham":"LİMON"},{"urun":"Limon (Mayer)","kategori":"Meyve","enAz":"3.00","enCok":"21.00","ort":"9.17","birim":"KG","sube":"Merkez","ham":"LİMON"},{"urun":"Limon (Enter) (iyi tarım)","kategori":"Meyve","enAz":"8.00","enCok":"8.00","ort":"8.00","birim":"KG","sube":"Merkez","ham":"LİMON"},{"urun":"Lychee","kategori":"Meyve","enAz":"1350.00","enCok":"1350.00","ort":"1350.00","birim":"KG","sube":"Merkez","ham":"LYCHEE"},{"urun":"Mandalina (Rize)","kategori":"Meyve","enAz":"2.00","enCok":"11.00","ort":"7.62","birim":"KG","sube":"Merkez","ham":"MANDALİNA"},{"urun":"Mandalina","kategori":"Meyve","enAz":"2.50","enCok":"35.00","ort":"11.21","birim":"KG","sube":"Merkez","ham":"MANDALİNA"},{"urun":"Mandalina (iyi tarım)","kategori":"Meyve","enAz":"5.00","enCok":"10.00","ort":"6.88","birim":"KG","sube":"Merkez","ham":"MANDALİNA"},{"urun":"Mandalina Satsuma (iyi tarım)","kategori":"Meyve","enAz":"30.00","enCok":"30.00","ort":"30.00","birim":"KG","sube":"Merkez","ham":"MANDALİNA SATSUMA"},{"urun":"Mango","kategori":"Meyve","enAz":"42.00","enCok":"150.00","ort":"63.94","birim":"ADET","sube":"Merkez","ham":"MANGO"},{"urun":"Mersin (Yaban Mersini)","kategori":"Meyve","enAz":"792.25","enCok":"1400.00","ort":"938.13","birim":"KG","sube":"Merkez","ham":"MERSİN(YABAN MERSİNİ)"},{"urun":"Mısır Taze","kategori":"Meyve","enAz":"1.50","enCok":"11.00","ort":"7.83","birim":"KG","sube":"Merkez","ham":"MISIR TAZE"},{"urun":"Muşmula","kategori":"Meyve","enAz":"15.00","enCok":"15.00","ort":"15.00","birim":"KG","sube":"Merkez","ham":"MUŞMULA"},{"urun":"Muz (Muz Yerli (Anamur))","kategori":"Meyve","enAz":"20.60","enCok":"80.00","ort":"46.28","birim":"KG","sube":"Merkez","ham":"MUZ"},{"urun":"Muz","kategori":"Meyve","enAz":"20.00","enCok":"121.05","ort":"89.13","birim":"KG","sube":"Merkez","ham":"MUZ"},{"urun":"Muz (iyi tarım)","kategori":"Meyve","enAz":"67.00","enCok":"67.00","ort":"67.00","birim":"KG","sube":"Merkez","ham":"MUZ"},{"urun":"Muz (Muz Yerli (Anamur)) (iyi tarım)","kategori":"Meyve","enAz":"52.10","enCok":"65.00","ort":"56.27","birim":"KG","sube":"Merkez","ham":"MUZ"},{"urun":"Nar (iyi tarım)","kategori":"Meyve","enAz":"8.00","enCok":"8.00","ort":"8.00","birim":"KG","sube":"Merkez","ham":"NAR"},{"urun":"Nar","kategori":"Meyve","enAz":"5.50","enCok":"50.00","ort":"14.20","birim":"KG","sube":"Merkez","ham":"NAR"},{"urun":"Nektarin","kategori":"Meyve","enAz":"15.00","enCok":"15.00","ort":"15.00","birim":"KG","sube":"Merkez","ham":"NEKTARİN"},{"urun":"Passıonfruıt","kategori":"Meyve","enAz":"1000.00","enCok":"1000.00","ort":"1000.00","birim":"KG","sube":"Merkez","ham":"PASSIONFRUIT"},{"urun":"Pitahaya","kategori":"Meyve","enAz":"15.00","enCok":"22.00","ort":"16.98","birim":"ADET","sube":"Merkez","ham":"PİTAHAYA"},{"urun":"Pomelo","kategori":"Meyve","enAz":"35.00","enCok":"128.75","ort":"57.53","birim":"KG","sube":"Merkez","ham":"POMELO"},{"urun":"Portakal","kategori":"Meyve","enAz":"3.00","enCok":"24.00","ort":"10.00","birim":"KG","sube":"Merkez","ham":"PORTAKAL"},{"urun":"Portakal (iyi tarım)","kategori":"Meyve","enAz":"10.00","enCok":"10.00","ort":"10.00","birim":"KG","sube":"Merkez","ham":"PORTAKAL"},{"urun":"Portakal Sıkmalık","kategori":"Meyve","enAz":"10.00","enCok":"11.00","ort":"10.95","birim":"KG","sube":"Merkez","ham":"PORTAKAL SIKMALIK"},{"urun":"Portakal Washington","kategori":"Meyve","enAz":"14.00","enCok":"14.00","ort":"14.00","birim":"KG","sube":"Merkez","ham":"PORTAKAL WASHİNGTON"},{"urun":"Pshalis (Güvey Feneri)","kategori":"Meyve","enAz":"1800.00","enCok":"1800.00","ort":"1800.00","birim":"KG","sube":"Merkez","ham":"PSHALİS(GÜVEY FENERİ)"},{"urun":"Şeftali","kategori":"Meyve","enAz":"10.00","enCok":"30.00","ort":"15.17","birim":"KG","sube":"Merkez","ham":"ŞEFTALİ"},{"urun":"Tamarind (Demirhindi)","kategori":"Meyve","enAz":"822.22","enCok":"822.22","ort":"822.22","birim":"KG","sube":"Merkez","ham":"TAMARİND(DEMİRHİNDİ)"},{"urun":"Trabzon Hurması (Cennet Elması)","kategori":"Meyve","enAz":"5.00","enCok":"63.00","ort":"24.36","birim":"KG","sube":"Merkez","ham":"TRABZON HURMASI(CENNET ELMASI)"},{"urun":"Trabzon Hurması (Cennet Elması) (iyi tarım)","kategori":"Meyve","enAz":"25.25","enCok":"31.00","ort":"27.35","birim":"KG","sube":"Merkez","ham":"TRABZON HURMASI(CENNET ELMASI)"},{"urun":"Üzüm Beyaz (Siyah)","kategori":"Meyve","enAz":"30.00","enCok":"85.00","ort":"34.92","birim":"KG","sube":"Merkez","ham":"ÜZÜM BEYAZ"},{"urun":"Üzüm Beyaz (Kırmızı)","kategori":"Meyve","enAz":"16.00","enCok":"50.00","ort":"33.30","birim":"KG","sube":"Merkez","ham":"ÜZÜM BEYAZ"},{"urun":"Üzüm Beyaz","kategori":"Meyve","enAz":"10.00","enCok":"30.00","ort":"20.73","birim":"KG","sube":"Merkez","ham":"ÜZÜM BEYAZ"},{"urun":"Üzüm Çekirdeksiz","kategori":"Meyve","enAz":"16.00","enCok":"45.00","ort":"27.84","birim":"KG","sube":"Merkez","ham":"ÜZÜM ÇEKİRDEKSİZ"},{"urun":"Yer Elması","kategori":"Meyve","enAz":"60.00","enCok":"60.00","ort":"60.00","birim":"KG","sube":"Merkez","ham":"YER ELMASI"},{"urun":"Çilek – Anamur","kategori":"Meyve","enAz":"160.00","enCok":"355.00","ort":"312.05","birim":"KG","sube":"Anamur","ham":"ÇİLEK"},{"urun":"Dut (Kara) – Anamur","kategori":"Meyve","enAz":"100.00","enCok":"100.00","ort":"100.00","birim":"KG","sube":"Anamur","ham":"DUT"},{"urun":"Kamkat – Anamur","kategori":"Meyve","enAz":"45.00","enCok":"60.00","ort":"53.83","birim":"KG","sube":"Anamur","ham":"KAMKAT"},{"urun":"Muz (Muz Yerli (Anamur)) – Anamur","kategori":"Meyve","enAz":"25.00","enCok":"69.00","ort":"48.58","birim":"KG","sube":"Anamur","ham":"MUZ"},{"urun":"Pitahaya – Anamur","kategori":"Meyve","enAz":"180.00","enCok":"280.00","ort":"251.96","birim":"ADET","sube":"Anamur","ham":"PİTAHAYA"},{"urun":"Muz (Muz Yerli (Anamur)) – Bozyazı","kategori":"Meyve","enAz":"35.50","enCok":"60.00","ort":"53.66","birim":"KG","sube":"Bozyazı","ham":"MUZ"},{"urun":"Muz – Bozyazı","kategori":"Meyve","enAz":"46.00","enCok":"46.00","ort":"46.00","birim":"KG","sube":"Bozyazı","ham":"MUZ"},{"urun":"Muz (Muz Yerli (Anamur)) – Erdemli","kategori":"Meyve","enAz":"21.00","enCok":"50.00","ort":"40.05","birim":"KG","sube":"Erdemli","ham":"MUZ"},{"urun":"Portakal Washington – Erdemli","kategori":"Meyve","enAz":"25.00","enCok":"65.00","ort":"54.59","birim":"KG","sube":"Erdemli","ham":"PORTAKAL WASHİNGTON"},{"urun":"Çilek – Mersin/Ören","kategori":"Meyve","enAz":"305.00","enCok":"305.00","ort":"305.00","birim":"KG","sube":"Mersin/Ören","ham":"ÇİLEK"},{"urun":"Muz (Muz Yerli (Anamur)) – Mersin/Ören","kategori":"Meyve","enAz":"42.00","enCok":"60.00","ort":"47.64","birim":"KG","sube":"Mersin/Ören","ham":"MUZ"},{"urun":"Elma – Tarsus","kategori":"Meyve","enAz":"65.00","enCok":"65.00","ort":"65.00","birim":"KG","sube":"Tarsus","ham":"ELMA"},{"urun":"Havuç – Tarsus","kategori":"Meyve","enAz":"7.00","enCok":"40.00","ort":"7.37","birim":"KG","sube":"Tarsus","ham":"HAVUÇ"},{"urun":"Havuç (Beypazarı) – Tarsus","kategori":"Meyve","enAz":"6.00","enCok":"6.00","ort":"6.00","birim":"KG","sube":"Tarsus","ham":"HAVUÇ"},{"urun":"Kivi – Tarsus","kategori":"Meyve","enAz":"50.00","enCok":"50.00","ort":"50.00","birim":"KG","sube":"Tarsus","ham":"KİVİ"},{"urun":"Limon – Tarsus","kategori":"Meyve","enAz":"4.00","enCok":"4.00","ort":"4.00","birim":"KG","sube":"Tarsus","ham":"LİMON"},{"urun":"Limon (Mayer) – Tarsus (iyi tarım)","kategori":"Meyve","enAz":"5.00","enCok":"5.00","ort":"5.00","birim":"KG","sube":"Tarsus","ham":"LİMON"},{"urun":"Mandalina (Rize) – Tarsus","kategori":"Meyve","enAz":"4.00","enCok":"8.00","ort":"6.87","birim":"KG","sube":"Tarsus","ham":"MANDALİNA"},{"urun":"Mandalina – Tarsus","kategori":"Meyve","enAz":"3.50","enCok":"9.00","ort":"5.42","birim":"KG","sube":"Tarsus","ham":"MANDALİNA"},{"urun":"Muz – Tarsus","kategori":"Meyve","enAz":"30.00","enCok":"30.00","ort":"30.00","birim":"KG","sube":"Tarsus","ham":"MUZ"},{"urun":"Muz (Muz Yerli (Anamur)) – Tarsus","kategori":"Meyve","enAz":"20.00","enCok":"20.00","ort":"20.00","birim":"KG","sube":"Tarsus","ham":"MUZ"},{"urun":"Nar – Tarsus","kategori":"Meyve","enAz":"20.00","enCok":"30.00","ort":"25.46","birim":"KG","sube":"Tarsus","ham":"NAR"},{"urun":"Portakal – Tarsus","kategori":"Meyve","enAz":"3.00","enCok":"12.00","ort":"5.16","birim":"KG","sube":"Tarsus","ham":"PORTAKAL"},{"urun":"Portakal Washington – Tarsus","kategori":"Meyve","enAz":"6.00","enCok":"6.00","ort":"6.00","birim":"KG","sube":"Tarsus","ham":"PORTAKAL WASHİNGTON"},{"urun":"Trabzon Hurması (Cennet Elması) – Tarsus","kategori":"Meyve","enAz":"10.00","enCok":"15.00","ort":"14.62","birim":"KG","sube":"Tarsus","ham":"TRABZON HURMASI(CENNET ELMASI)"}],"durum":"eski"},{"id":"adana","ad":"Adana","idler":"Adana Büyükşehir Belediyesi","tarih":"2026-12-06","tarihMetni":"6 Aralık 2026","kaynak":"https://www.adana.bel.tr/tr/hal-detay/2798","liste":"https://www.adana.bel.tr/tr/hal-fiyat-listesi","satirlar":[{"urun":"Biber (Sivri Sera)","kategori":"Sebze","enAz":"35.00","enCok":"45.00","ort":null,"birim":"KG"},{"urun":"Biber (Üç Burun Köy)","kategori":"Sebze","enAz":"35.00","enCok":"45.00","ort":null,"birim":"KG"},{"urun":"Biber (Çarliston)","kategori":"Sebze","enAz":"35.00","enCok":"45.00","ort":null,"birim":"KG"},{"urun":"Biber Kapya","kategori":"Sebze","enAz":"35.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Biber (Dolmalık)","kategori":"Sebze","enAz":"25.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Biber (Jalapeno)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Domates (Antalya)","kategori":"Sebze","enAz":"35.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Domates (Cherry)","kategori":"Sebze","enAz":"35.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Domates (Salkım)","kategori":"Sebze","enAz":"40.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Domates (Yayla)","kategori":"Sebze","enAz":"15.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Havuç (Sarı)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Havuç (Siyah)","kategori":"Sebze","enAz":"20.00","enCok":"30.00","ort":null,"birim":"KG"},{"urun":"Patlıcan (Topak)","kategori":"Sebze","enAz":"15.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Patlıcan (Kemer)","kategori":"Sebze","enAz":"15.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Sarımsak (Kuru)","kategori":"Sebze","enAz":"80.00","enCok":"150.00","ort":null,"birim":"KG"},{"urun":"Soğan (Beyaz)","kategori":"Sebze","enAz":"18.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Soğan (Kırmızı)","kategori":"Sebze","enAz":"20.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Patates","kategori":"Sebze","enAz":"15.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Lahana (Beyaz)","kategori":"Sebze","enAz":"5.00","enCok":"15.00","ort":null,"birim":"KG"},{"urun":"Lahana (Kırmızı)","kategori":"Sebze","enAz":"20.00","enCok":"30.00","ort":null,"birim":"KG"},{"urun":"Marul (Düz)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":null,"birim":"ADET"},{"urun":"Marul (Aysberg)","kategori":"Sebze","enAz":"20.00","enCok":"25.00","ort":null,"birim":"ADET"},{"urun":"Marul (Kıvırcık)","kategori":"Sebze","enAz":"15.00","enCok":"25.00","ort":null,"birim":"ADET"},{"urun":"Marul (Lolorosso)","kategori":"Sebze","enAz":"20.00","enCok":"30.00","ort":null,"birim":"ADET"},{"urun":"Turp (Fındık)","kategori":"Sebze","enAz":"10.00","enCok":"15.00","ort":null,"birim":"KG"},{"urun":"Turp (Kırmızı)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Turp (Beyaz)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Yeşil Soğan","kategori":"Sebze","enAz":"30.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Maydanoz","kategori":"Sebze","enAz":"4.00","enCok":"5.00","ort":null,"birim":"ADET"},{"urun":"Nane","kategori":"Sebze","enAz":"4.00","enCok":"5.00","ort":null,"birim":"BAĞ"},{"urun":"Roka","kategori":"Sebze","enAz":"4.00","enCok":"5.00","ort":null,"birim":"BAĞ"},{"urun":"Tere","kategori":"Sebze","enAz":"4.00","enCok":"5.00","ort":null,"birim":"BAĞ"},{"urun":"Dereotu","kategori":"Sebze","enAz":"4.00","enCok":"5.00","ort":null,"birim":"BAĞ"},{"urun":"Semizotu","kategori":"Sebze","enAz":"20.00","enCok":"25.00","ort":null,"birim":"BAĞ"},{"urun":"Ispanak","kategori":"Sebze","enAz":"12.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Salatalık","kategori":"Sebze","enAz":"60.00","enCok":"80.00","ort":null,"birim":"KG"},{"urun":"Kabak","kategori":"Sebze","enAz":"30.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Pancar","kategori":"Sebze","enAz":"15.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Mantar (Kültür)","kategori":"Sebze","enAz":"120.00","enCok":"145.00","ort":null,"birim":"KG"},{"urun":"Fasulye (Taze)","kategori":"Sebze","enAz":"45.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Brokoli","kategori":"Sebze","enAz":"20.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Pırasa","kategori":"Sebze","enAz":"15.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Süs Biberi (Kırmızı)","kategori":"Sebze","enAz":"30.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Kereviz","kategori":"Sebze","enAz":"25.00","enCok":"30.00","ort":null,"birim":"KG"},{"urun":"Karnabahar","kategori":"Sebze","enAz":"20.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Bal Kabağı","kategori":"Sebze","enAz":"10.00","enCok":"15.00","ort":null,"birim":"KG"},{"urun":"Elma (Golden)","kategori":"Meyve","enAz":"20.00","enCok":"45.00","ort":null,"birim":"KG"},{"urun":"Elma (Starking)","kategori":"Meyve","enAz":"20.00","enCok":"45.00","ort":null,"birim":"KG"},{"urun":"Elma (Grannysmıth)","kategori":"Meyve","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Armut (Deveci)","kategori":"Meyve","enAz":"15.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Armut (Santamaria)","kategori":"Meyve","enAz":"15.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Muz (Anamur)","kategori":"Meyve","enAz":"40.00","enCok":"65.00","ort":null,"birim":"KG"},{"urun":"Muz (İthal)","kategori":"Meyve","enAz":"75.00","enCok":"90.00","ort":null,"birim":"KG"},{"urun":"Üzüm (Siyah)","kategori":"Meyve","enAz":"30.00","enCok":"35.00","ort":null,"birim":"KG"},{"urun":"Üzüm (Beyaz)","kategori":"Meyve","enAz":"20.00","enCok":"35.00","ort":null,"birim":"KG"},{"urun":"Limon (Enter)","kategori":"Meyve","enAz":"3.00","enCok":"7.00","ort":null,"birim":"KG"},{"urun":"Limon (Mayer)","kategori":"Meyve","enAz":"3.00","enCok":"7.00","ort":null,"birim":"KG"},{"urun":"Limon (Dikenli)","kategori":"Meyve","enAz":"3.00","enCok":"7.00","ort":null,"birim":"KG"},{"urun":"Mandalina","kategori":"Meyve","enAz":"3.00","enCok":"7.00","ort":null,"birim":"KG"},{"urun":"Mandalina (Mandora)","kategori":"Meyve","enAz":"5.00","enCok":"10.00","ort":null,"birim":"KG"},{"urun":"Mandalina (King)","kategori":"Meyve","enAz":"3.00","enCok":"7.00","ort":null,"birim":"KG"},{"urun":"Portakal (Sıkmalık)","kategori":"Meyve","enAz":"3.00","enCok":"5.00","ort":null,"birim":"KG"},{"urun":"Portakal","kategori":"Meyve","enAz":"5.00","enCok":"8.00","ort":null,"birim":"KG"},{"urun":"Greyfurt","kategori":"Meyve","enAz":"5.00","enCok":"8.00","ort":null,"birim":"KG"},{"urun":"Çilek","kategori":"Meyve","enAz":"250.00","enCok":"350.00","ort":null,"birim":"KG"},{"urun":"Ananas","kategori":"Meyve","enAz":"80.00","enCok":"100.00","ort":null,"birim":"ADET"},{"urun":"Kivi","kategori":"Meyve","enAz":"50.00","enCok":"70.00","ort":null,"birim":"KG"},{"urun":"Avakado","kategori":"Meyve","enAz":"80.00","enCok":"120.00","ort":null,"birim":"KG"},{"urun":"Ayva","kategori":"Meyve","enAz":"15.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Kumkuat","kategori":"Meyve","enAz":"80.00","enCok":"100.00","ort":null,"birim":"KG"},{"urun":"Nar","kategori":"Meyve","enAz":"20.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Ejder Meyvesi (Pitaya)","kategori":"Meyve","enAz":"250.00","enCok":"280.00","ort":null,"birim":"KG"},{"urun":"Hurma Siyah","kategori":"Meyve","enAz":"20.00","enCok":"30.00","ort":null,"birim":"KG"},{"urun":"Hurma (Trabzon)","kategori":"Meyve","enAz":"15.00","enCok":"35.00","ort":null,"birim":"KG"},{"urun":"Kestane","kategori":"Meyve","enAz":"150.00","enCok":"350.00","ort":null,"birim":"KG"},{"urun":"Mandalina (Okitsu)","kategori":"Meyve","enAz":"4.00","enCok":"8.00","ort":null,"birim":"KG"}],"durum":"eski"},{"id":"antalya","ad":"Antalya","idler":"Antalya Büyükşehir Belediyesi","tarih":"2026-12-04","tarihMetni":"4 Aralık 2026","kaynak":"https://gezipanel.antalya.bel.tr/Hal/Uploads/GunlukFiyatlar/d521a342-ca65-4818-b378-805116159434_04.12.2026.pdf","liste":"https://www.antalya.bel.tr/tr/halden-gunluk-fiyatlar","satirlar":[{"urun":"Biber (Dolma)","kategori":"Sebze","enAz":"20.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Biber (Cin)","kategori":"Sebze","enAz":"80.00","enCok":"150.00","ort":null,"birim":"KG"},{"urun":"Biber (Çarli)","kategori":"Sebze","enAz":"15.00","enCok":"35.00","ort":null,"birim":"KG"},{"urun":"Biber (Kapya)","kategori":"Sebze","enAz":"45.00","enCok":"85.00","ort":null,"birim":"KG"},{"urun":"Biber (Şili)","kategori":"Sebze","enAz":"80.00","enCok":"110.00","ort":null,"birim":"KG"},{"urun":"Biber (Sivri)","kategori":"Sebze","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Biber (Üçburun)","kategori":"Sebze","enAz":"30.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Brokoli","kategori":"Sebze","enAz":"40.00","enCok":"80.00","ort":null,"birim":"KG"},{"urun":"Dereotu","kategori":"Sebze","enAz":"5.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Domates (Çeri)","kategori":"Sebze","enAz":"50.00","enCok":"150.00","ort":null,"birim":"KG"},{"urun":"Domates","kategori":"Sebze","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Domates (Pembe)","kategori":"Sebze","enAz":"45.00","enCok":"75.00","ort":null,"birim":"KG"},{"urun":"Domates (Kokteyl)","kategori":"Sebze","enAz":"40.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Fasulye","kategori":"Sebze","enAz":"50.00","enCok":"100.00","ort":null,"birim":"KG"},{"urun":"Fesleğen","kategori":"Sebze","enAz":"8.00","enCok":"15.00","ort":null,"birim":"KG"},{"urun":"Havuç (Beypazarı)","kategori":"Sebze","enAz":"15.00","enCok":"30.00","ort":null,"birim":"KG"},{"urun":"Hıyar","kategori":"Sebze","enAz":"60.00","enCok":"110.00","ort":null,"birim":"KG"},{"urun":"Hıyar (Silorpaket)","kategori":"Sebze","enAz":"60.00","enCok":"110.00","ort":null,"birim":"KG"},{"urun":"Ispanak","kategori":"Sebze","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Kabak (Bal)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Kabak (Sakız)","kategori":"Sebze","enAz":"40.00","enCok":"80.00","ort":null,"birim":"KG"},{"urun":"Karadenizyaprağı","kategori":"Sebze","enAz":"7.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Karnabahar","kategori":"Sebze","enAz":"20.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Kereviz","kategori":"Sebze","enAz":"25.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"KuzuKulağı","kategori":"Sebze","enAz":"5.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Lahana (Beyaz)","kategori":"Sebze","enAz":"10.00","enCok":"15.00","ort":null,"birim":"KG"},{"urun":"Lahana (Kırmızı)","kategori":"Sebze","enAz":"10.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Mısır","kategori":"Sebze","enAz":"12.00","enCok":"20.00","ort":null,"birim":"ADET"},{"urun":"Mantar","kategori":"Sebze","enAz":"80.00","enCok":"120.00","ort":null,"birim":"KG"},{"urun":"Marul (Aysberk)","kategori":"Sebze","enAz":"30.00","enCok":"60.00","ort":null,"birim":"ADET"},{"urun":"Marul (Düz)","kategori":"Sebze","enAz":"20.00","enCok":"45.00","ort":null,"birim":"ADET"},{"urun":"Marul (Kıvırcık)","kategori":"Sebze","enAz":"20.00","enCok":"45.00","ort":null,"birim":"ADET"},{"urun":"Maydanoz","kategori":"Sebze","enAz":"6.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Nane","kategori":"Sebze","enAz":"5.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Pancar","kategori":"Sebze","enAz":"15.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Patates (Baby)","kategori":"Sebze","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Patates","kategori":"Sebze","enAz":"15.00","enCok":"32.00","ort":null,"birim":"KG"},{"urun":"Patates (Kumpir)","kategori":"Sebze","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Patlıcan","kategori":"Sebze","enAz":"40.00","enCok":"85.00","ort":null,"birim":"KG"},{"urun":"Patlıcan (Topak)","kategori":"Sebze","enAz":"40.00","enCok":"85.00","ort":null,"birim":"KG"},{"urun":"Pazı","kategori":"Sebze","enAz":"6.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Pırasa","kategori":"Sebze","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Roka","kategori":"Sebze","enAz":"8.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Sarımsak (Yerli)","kategori":"Sebze","enAz":"70.00","enCok":"130.00","ort":null,"birim":"KG"},{"urun":"Semizotu","kategori":"Sebze","enAz":"8.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Soğan (Arpacık)","kategori":"Sebze","enAz":"30.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Soğan (Yeşil)","kategori":"Sebze","enAz":"40.00","enCok":"110.00","ort":null,"birim":"KG"},{"urun":"Soğan (Kuru)","kategori":"Sebze","enAz":"15.00","enCok":"32.00","ort":null,"birim":"KG"},{"urun":"Soğan (Kırmızı)","kategori":"Sebze","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Tere","kategori":"Sebze","enAz":"7.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Tere (Su)","kategori":"Sebze","enAz":"7.00","enCok":"15.00","ort":null,"birim":"BAĞ"},{"urun":"Turp (Fındık)","kategori":"Sebze","enAz":"10.00","enCok":"15.00","ort":null,"birim":"KG"},{"urun":"Turp (Kırmızı)","kategori":"Sebze","enAz":"15.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Ayva","kategori":"Meyve","enAz":"25.00","enCok":"50.00","ort":null,"birim":"KG"},{"urun":"Armut (Santamariya)","kategori":"Meyve","enAz":"30.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Elma (Golden)","kategori":"Meyve","enAz":"30.00","enCok":"55.00","ort":null,"birim":"KG"},{"urun":"Elma (Grannysmith)","kategori":"Meyve","enAz":"40.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Elma (Starking)","kategori":"Meyve","enAz":"30.00","enCok":"55.00","ort":null,"birim":"KG"},{"urun":"Çilek","kategori":"Meyve","enAz":"200.00","enCok":"400.00","ort":null,"birim":"KG"},{"urun":"Greyfurt","kategori":"Meyve","enAz":"15.00","enCok":"25.00","ort":null,"birim":"KG"},{"urun":"Amme (Trabzon Hurması)","kategori":"Meyve","enAz":"30.00","enCok":"70.00","ort":null,"birim":"KG"},{"urun":"Kivi (Yerli)","kategori":"Meyve","enAz":"60.00","enCok":"120.00","ort":null,"birim":"KG"},{"urun":"Limon","kategori":"Meyve","enAz":"5.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Mandalina","kategori":"Meyve","enAz":"18.00","enCok":"45.00","ort":null,"birim":"KG"},{"urun":"Nar","kategori":"Meyve","enAz":"60.00","enCok":"100.00","ort":null,"birim":"KG"},{"urun":"Muz (Yerli)","kategori":"Meyve","enAz":"40.00","enCok":"73.00","ort":null,"birim":"KG"},{"urun":"Portakal (Sıkmalık)","kategori":"Meyve","enAz":"15.00","enCok":"20.00","ort":null,"birim":"KG"},{"urun":"Üzüm (Siyah)","kategori":"Meyve","enAz":"25.00","enCok":"60.00","ort":null,"birim":"KG"},{"urun":"Üzüm (Beyaz)","kategori":"Meyve","enAz":"25.00","enCok":"40.00","ort":null,"birim":"KG"},{"urun":"Portakal (Meyvelik)","kategori":"Meyve","enAz":"15.00","enCok":"30.00","ort":null,"birim":"KG"},{"urun":"Altınçilek (Gooseberry)","kategori":"İthal ürün","enAz":"250.00","enCok":"600.00","ort":null,"birim":"KG"},{"urun":"Ahududu","kategori":"İthal ürün","enAz":"1200.00","enCok":"2180.00","ort":null,"birim":"KG"},{"urun":"Böğürtlen","kategori":"İthal ürün","enAz":"1000.00","enCok":"2250.00","ort":null,"birim":"KG"},{"urun":"Ananas","kategori":"İthal ürün","enAz":"60.00","enCok":"120.00","ort":null,"birim":"ADET"},{"urun":"Avakado","kategori":"İthal ürün","enAz":"30.00","enCok":"60.00","ort":null,"birim":"ADET"},{"urun":"BlueBerry","kategori":"İthal ürün","enAz":"500.00","enCok":"960.00","ort":null,"birim":"KG"},{"urun":"Frenk Üzümü","kategori":"İthal ürün","enAz":"1000.00","enCok":"1600.00","ort":null,"birim":"KG"},{"urun":"Lime Limon","kategori":"İthal ürün","enAz":"220.00","enCok":"420.00","ort":null,"birim":"KG"},{"urun":"Hindistan Cevizi","kategori":"İthal ürün","enAz":"60.00","enCok":"90.00","ort":null,"birim":"ADET"},{"urun":"Mango","kategori":"İthal ürün","enAz":"80.00","enCok":"150.00","ort":null,"birim":"ADET"},{"urun":"Muz (İthal)","kategori":"İthal ürün","enAz":"95.00","enCok":"145.00","ort":null,"birim":"KG"},{"urun":"Zencefil","kategori":"İthal ürün","enAz":"150.00","enCok":"245.00","ort":null,"birim":"KG"}],"durum":"eski"}],"alinamayan":[]},ts:{"gun":"2026-12-05","gunMetni":"5 Aralık 2026","saat":"08.54"}};
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
  const fiyatImza=ic=>JSON.stringify({
    b:(ic.borsa&&ic.borsa.borsalar||[]).map(b=>({ad:b.ad,tarih:b.tarih,satirlar:b.satirlar})),
    h:(ic.hal&&ic.hal.sehirler||[]).map(c=>({ad:c.ad,tarih:c.tarih,satirlar:c.satirlar}))
  });
  const tickerRe=/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/;
  const disBolge=(s, ids)=>{
    s=s.replace(/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/g,'§BANT§');
    s=s.replace(/<p class="hal-git">[\s\S]*?<\/p>/,'§GIT§');
    s=s.replace(/<span id="(?:guncel|borsa-guncel|hal-guncel)">[\s\S]*?<\/span>/g,'§G§');
    s=s.replace(/("dateModified":")[^"]+"/g,'$1X"');
    for(const id of ids){
      const re=new RegExp('<div\\b[^>]*id="'+id+'"[^>]*>');
      const m=s.match(re); if(!m) continue;
      let start=m.index+m[0].length, i=start, depth=1;
      while(i<s.length && depth>0){
        const open=s.indexOf('<div',i), close=s.indexOf('</div>',i);
        if(close<0) break;
        if(open>=0 && open<close && /<div[\s>]/.test(s.slice(open,open+5))){depth++; i=open+4;}
        else {depth--; if(depth===0){ s=s.slice(0,start)+'§IC§'+s.slice(close); break;} i=close+6;}
      }
    }
    return s;
  };

  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/content/v2`});
  if(typeof r!=='string') return {aborted:'icerik string degil', dep0:dep0.id};
  const bnd=r.slice(2,r.indexOf('\r\n'));
  const parts=r.split('\r\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length, dep0:dep0.id};
  const p0=parts[0];
  const src=p0.slice(p0.indexOf('\r\n\r\n')+4);
  const a=src.indexOf('var VARLIKLAR = ');
  const b=src.indexOf('\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi', dep0:dep0.id};
  const e=src.lastIndexOf('};',b)+1;
  const ham=src.slice(a+16,e);
  let V; try { V=JSON.parse(ham); } catch(err){ return {aborted:'parse', msg:String(err)}; }
  if(JSON.stringify(V)!==ham) return {aborted:'roundtrip esit degil'};
  const liveSha=await sha(src);
  const once={}; for(const k of Object.keys(V)) once[k]=JSON.stringify(V[k]);
  const icOnce=JSON.parse(V['/haber/icerik.json'].s);
  const info={dep0:dep0.id, versions:dep0.versions, created:dep0.created_on, message:dep0.annotations&&dep0.annotations['workers/message'], liveSha, srcLen:src.length, keysBefore:Object.keys(V).length};

  let res;
  try { res=apply(V, D); } catch(err) { return {aborted:'yama hatasi', msg:String(err&&err.message||err), ...info}; }
  const mid={}; for(const k of Object.keys(V)) mid[k]=JSON.stringify(V[k]);
  let res2;
  try { res2=apply(V, D); } catch(err) { return {aborted:'ikinci uygulama hatasi', msg:String(err&&err.message||err), ...info}; }
  const ikinci=Object.keys(V).filter(k=>mid[k]!==JSON.stringify(V[k]));
  if(ikinci.length || (res2.rapor.degisen&&res2.rapor.degisen.length) || (res2.rapor.yeni&&res2.rapor.yeni.length))
    return {aborted:'ikinci uygulama fark uretti (idempotent degil)', ikinci, degisen2:res2.rapor.degisen, yeni2:res2.rapor.yeni, ...info};

  const degisen=Object.keys(V).filter(k=>once[k]===undefined||once[k]!==JSON.stringify(V[k]));
  const yeni=res.rapor.yeni||[];
  const izinliOzel=['/borsa.html','/haller.html','/index.html','/haber/icerik.json','/sitemap.xml','/llms.txt','/haber/anasayfa.js'];
  const yapisal=[];
  for(const k of degisen){
    if(k==='/haber/icerik.json'){
      const onceIc=JSON.parse(JSON.parse(once[k]).s);
      const sonIc=JSON.parse(V[k].s);
      for(const key of Object.keys(onceIc)) if(key!=='borsa' && key!=='hal' && JSON.stringify(onceIc[key])!==JSON.stringify(sonIc[key])) yapisal.push('icerik anahtari degisti: '+key);
      continue;
    }
    if(k==='/sitemap.xml'){
      const norm=s=>s.replace(/<url><loc>https:\/\/www\.cukurovadefteri\.com\/(?:borsa|haller)\.html<\/loc><lastmod>[^<]*<\/lastmod><\/url>\n?/g,'§SM§');
      if(norm(JSON.parse(once[k]||'{"s":""}').s||'')!==norm(V[k].s) && once[k] && JSON.parse(once[k]).s.indexOf('/haller.html')>=0 && V[k].s.replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g,'')!==JSON.parse(once[k]).s.replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g,'')){
        // tighter check below
      }
      const stripLast=s=>s.replace(/(<url><loc>https:\/\/www\.cukurovadefteri\.com\/(?:borsa|haller)\.html<\/loc><lastmod>)[^<]*(<\/lastmod><\/url>)/g,'$1§$2');
      const o=JSON.parse(once[k]).s, n=V[k].s;
      if(stripLast(o)!==stripLast(n) && !(o.indexOf('/haller.html')<0 && n.indexOf('/haller.html')>=0 && stripLast(o.replace(/(<url><loc>https:\/\/www\.cukurovadefteri\.com\/borsa\.html<\/loc><lastmod>)[^<]*(<\/lastmod><\/url>)/,'$1§$2\n§HALLER§')) )){
        if(stripLast(o)!==stripLast(n)) yapisal.push('sitemap beklenmeyen fark');
      }
      continue;
    }
    if(k==='/llms.txt'){
      const strip=s=>s.replace(/^- \[Borsa fiyatları\]\(https:\/\/www\.cukurovadefteri\.com\/borsa\.html\):.*$/m,'§B§').replace(/^- \[Hal fiyatları\]\(https:\/\/www\.cukurovadefteri\.com\/haller\.html\):.*$/m,'§H§');
      if(strip(JSON.parse(once[k]).s)!==strip(V[k].s)) yapisal.push('llms.txt beklenmeyen fark');
      continue;
    }
    if(k==='/haber/anasayfa.js'){
      if((JSON.parse(once[k]).s||'').indexOf('hal-tablolar')>=0) yapisal.push('anasayfa.js tekrar yazildi');
      continue;
    }
    if(!/\.html$/.test(k)) { yapisal.push('izin verilmeyen anahtar: '+k); continue; }
    const o=JSON.parse(once[k]||'{"s":""}').s, n=V[k].s;
    if(k==='/borsa.html'||k==='/haller.html'||k==='/index.html'){
      if(disBolge(o,['kat-liste','borsa-tablolar','hal-tablolar'])!==disBolge(n,['kat-liste','borsa-tablolar','hal-tablolar']))
        yapisal.push(k+' fiyat disi degisti');
      continue;
    }
    if(o.replace(tickerRe,'§')!==n.replace(tickerRe,'§')) yapisal.push(k+' bant disi degisti');
  }
  if(yapisal.length) return {aborted:'fiyat disi fark', yapisal, degisen:degisen.filter(k=>izinliOzel.indexOf(k)>=0 || /\.html$/.test(k)).slice(0,30), ...info};

  const icSon=JSON.parse(V['/haber/icerik.json'].s);
  if(icSon.yazilar.length!==icOnce.yazilar.length) return {aborted:'yazi sayisi degisti', ...info};
  const fiyatSatirDegisti=fiyatImza(icOnce)!==fiyatImza(icSon);
  const kontrol={
    index_css:(V['/index.html'].s.match(/anasayfa\.css\?v=[a-z0-9]+/)||[])[0],
    index_js:(V['/index.html'].s.match(/anasayfa\.js\?v=[A-Za-z0-9._-]+/)||[])[0],
    cerez:(V['/index.html'].s.match(/cerez-bandi\.js\?v=[0-9]+/)||[])[0],
    yazi:icSon.yazilar.length,
    sitemapUrl:(V['/sitemap.xml'].s.match(/<loc>/g)||[]).length,
    hesap:Object.keys(V).length,
    hallerVar:!!V['/haller.html'],
    h2: /<div class="borsa-kart" id="adana"><h2>/.test(V['/borsa.html'].s),
    region: /role="region"/.test(V['/borsa.html'].s) && /role="region"/.test(V['/haller.html'].s)
  };
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+src.slice(b);
  if(out.slice(0,a)!==src.slice(0,a) || out.slice(out.length-(src.length-b))!==src.slice(b)) return {aborted:'kod kismi degisti'};
  const htmlDisi=degisen.filter(k=>!/\.html$/.test(k)).sort();
  info.outSha=await sha(out); info.outLen=out.length;
  info.rapor={sayac:res.rapor.sayac, degisenSayisi:degisen.length, yeni, htmlDisi, degisenAnahtarlar:degisen.filter(k=>izinliOzel.indexOf(k)>=0), bantSayisi:degisen.filter(k=>/\.html$/.test(k)&&izinliOzel.indexOf(k)<0).length, fiyatDegisti:!!res.rapor.fiyatDegisti, icerikFiyatDegisti:!!res.rapor.icerikFiyatDegisti, fiyatSatirDegisti, bantDegisti:!!res.rapor.bantDegisti};
  info.kontrol=kontrol;
  const noop=!degisen.length && !yeni.length;
  info.noop=noop;

  if(DRY) return {dry:true, ...info};
  if(noop || !true && !fiyatSatirDegisti && !res.rapor.bantDegisti && !yeni.length){
    return {ok:true, skipped:'fiyat verisi degismedi, dagitim yok', ...info};
  }

  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep1:dep1.id, ...info};
  const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',keep_bindings:['secret_text'],annotations:{'workers/message':'Fiyatlar: gunluk borsa ve hal guncellemesi (2026-12-05)'}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const geriAl=async (neden)=>{
    try{
      const rid=dep0.versions&&dep0.versions[0]&&dep0.versions[0].version_id;
      if(!rid) return {rollback:false, neden, msg:'eski surum id yok'};
      const rb=await cloudflare.request({method:'POST',path:`/accounts/${A}/workers/scripts/${W}/deployments`,body:{strategy:'percentage',versions:[{version_id:rid,percentage:100}]}});
      const d3=await getDep();
      return {rollback:!!rb.success, rollbackErrors:rb.errors, rollbackDeployment:d3.id, rollbackVersions:d3.versions, neden};
    }catch(err){ return {rollback:false, neden, msg:String(err&&err.message||err)}; }
  };
  if(!put.success){ const rb=await geriAl('put basarisiz'); return {ok:false, errors:put.errors, ...rb, ...info}; }
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  const bindings=(set.bindings||[]).map(x=>({type:x.type,name:x.name}));
  if(!bindings.some(x=>x.name==='BREVO_API_KEY' && x.type==='secret_text')){
    const rb=await geriAl('BREVO_API_KEY kayboldu');
    return {ok:false, aborted:'baglama kayboldu, geri alindi', bindings, ...rb, ...info};
  }
  if(set.compatibility_date!=='2026-11-01'){
    const rb=await geriAl('compatibility_date degisti');
    return {ok:false, aborted:'uyumluluk tarihi degisti, geri alindi', compatibility_date:set.compatibility_date, ...rb, ...info};
  }
  return {ok:true, errors:put.errors, bindings, compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, newCreated:d2.created_on, ...info};
}
