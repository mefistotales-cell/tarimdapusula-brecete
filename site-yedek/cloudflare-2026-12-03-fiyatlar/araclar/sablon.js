/* Çukurova Defteri fiyat görünümü (HTML ve CSS).
   Hal sayfası ve ana sayfa hal alanı düzenini burada değiştirin.
   Veri çekimi, yerinde yazma ve dağıtım: cek.py, patch.js, deploy/build-deploy.js — onlara görünüm kodu eklemeyin. */
function fiyatSablon(C) {
  var esc = C.esc, fmt = C.fmt, ad = C.ad, birimEk = C.birimEk, GUN_M = C.GUN_M;
  var halKaynakNot = C.halKaynakNot;

  var STIL = '<style>.borsa-kart table{width:100%}.tablo-kay{overflow-x:auto;-webkit-overflow-scrolling:touch}.borsa-kart tr.grup th{text-align:left;font:700 .75rem var(--f-arayuz);letter-spacing:.08em;text-transform:uppercase;color:var(--kiremit);padding-top:.9rem}.borsa-kart details{margin:.6rem 0}.borsa-kart summary{cursor:pointer;font:700 .9rem var(--f-arayuz);padding-block:13px}.hal-tek{grid-template-columns:1fr!important}.hal-git{margin:0 0 1rem;font:600 .9rem var(--f-arayuz)}.hal-git a{margin-right:1rem}.yok-not{margin:.5rem 0 0;font-size:.9rem}</style>';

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

  function halKartiTam(c) {
    var h = '<div class="borsa-kart" id="' + esc(c.id) + '"><h2>' + esc(c.ad) + ' hali</h2>';
    if (c.durum === 'alinamadi' || !c.satirlar || !c.satirlar.length) {
      return h + '<p class="yok-not"><b>' + esc(GUN_M) + ' fiyatları alınamadı.</b> Belediyenin hal listesine ulaşılamadı.</p><p class="borsa-kaynak">Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.idler) + '</a></p></div>';
    }
    var ortVar = c.satirlar.some(function (s) { return s.ort; });
    h += '<p class="ara">' + esc(c.idler) + ', günlük hal listesi, ' + esc(c.tarihMetni) + ' · ' + c.satirlar.length + ' ürün</p>';
    var n = halKaynakNot(c); if (n) h += '<p class="yok-not"><b>' + esc(n) + '</b></p>';
    ['Sebze', 'Meyve', 'İthal ürün'].forEach(function (kat) {
      var rows = c.satirlar.filter(function (s) { return s.kategori === kat; });
      if (!rows.length) return;
      h += '<details open><summary>' + esc(kat) + ' (' + rows.length + ')</summary>' + tabloHtml(rows, ortVar, [{ rows: rows }], c.ad + ' hali, ' + kat) + '</details>';
    });
    h += '<p class="borsa-kaynak">TL/kg; adet ve bağ olarak satılan ürünlerde birim ürün adının yanında yazılıdır · Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.idler) + ' hal listesi</a>';
    if (c.liste && c.liste !== c.kaynak) h += ' · <a href="' + esc(c.liste) + '" target="_blank" rel="noopener nofollow">Tüm listeler</a>';
    h += '</p>';
    if (c.id === 'mersin') h += '<p class="yok-not">Merkez dışındaki ilçe hallerinin fiyatları ürün adının sonunda ilçe adıyla yazılıdır. En düşük ve en yüksek fiyat bültendeki gibi yazıldı, tekil işlemlerin uç değerleri olabilir; ortalama sütunu belediyenin yayımladığı değerdir.</p>';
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
    var tl = function (v) { return v == null || v === '' ? '–' : esc(v); };
    var hid = c.ad === 'Mersin' ? 'mersin' : c.ad === 'Adana' ? 'adana' : 'antalya';
    return '<div class="borsa-kart"><h3>' + esc(c.ad) + ' hali</h3><p class="ara">' + esc(c.tarih || '') + '</p>' +
      ((c.satirlar || []).length ? '<table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th></tr></thead><tbody>' +
      c.satirlar.map(function (s) { return '<tr><td>' + esc(s.urun) + '</td><td class="sayi">' + tl(s.enAz) + '</td><td class="sayi">' + tl(s.enCok) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="yok-not"><b>Bu gün alınamadı.</b></p>') +
      '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.kaynakAd) + '</a>' + (c.not ? ' · ' + esc(c.not) : '') + ' · <a href="/haller.html#' + hid + '">Tüm liste</a></p></div>';
  }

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
