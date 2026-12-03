/* Çukurova Defteri: borsa ve hal fiyatları yaması. Saf işlev: apply(V, D) -> {V, rapor}. */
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

  /* ---------- Ortak parçalar ---------- */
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
  var URUN_ADI = { bugday: 'buğday', arpa: 'arpa', misir: 'mısır', cavdar: 'çavdar', yulaf: 'yulaf', soya: 'soya' };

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

  /* 1) Tüm HTML sayfalarda bant + menü + alt bilgi */
  var sayac = { bant: 0, menu: 0, alt: 0, html: 0 };
  var eskiBantOrnek = null;
  Object.keys(V).forEach(function (k) {
    var e = V[k]; if (!/\.html$/.test(k) && k !== '/') return;
    if (!e || typeof e.s !== 'string') return;
    sayac.html++;
    var s = e.s;
    var m = s.match(/<ul class="bant-liste" id="piyasa-bant">([\s\S]*?)<\/ul>/);
    if (m) { if (!eskiBantOrnek) eskiBantOrnek = m[1]; }
  });
  need(eskiBantOrnek, 'bant bulunamadı');
  var YENI_BANT = bantListesi(eskiBantOrnek);
  Object.keys(V).forEach(function (k) {
    var e = V[k]; if (!/\.html$/.test(k)) return;
    var s = e.s, o = s;
    s = s.replace(/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/, function () { sayac.bant++; return '<ul class="bant-liste" id="piyasa-bant">' + YENI_BANT + '</ul>'; });
    s = s.replace(/<a href="\/borsa\.html"( aria-current="page")?>Borsa<\/a><a href="\/konu\//, function (_, ac) { sayac.menu++; return '<a href="/borsa.html"' + (ac || '') + '>Borsa fiyatları</a><a href="/haller.html">Hal fiyatları</a><a href="/konu/'; });
    s = s.replace(/<li><a href="\/borsa\.html">Borsa<\/a><\/li>/, function () { sayac.alt++; return '<li><a href="/borsa.html">Borsa fiyatları</a></li>\n        <li><a href="/haller.html">Hal fiyatları</a></li>'; });
    if (s !== o) { e.s = s; rapor.degisen.push(k); }
  });
  rapor.sayac = sayac;
  need(sayac.bant >= 170 && sayac.menu === sayac.bant && sayac.alt === sayac.bant, 'bant/menü/alt sayıları tutarsız ' + JSON.stringify(sayac));

  /* 2) /borsa.html */
  var bors = D.borsa.borsalar;
  var BORSA_BASLIK = 'Borsa fiyatları bugün: Adana, Mersin, Konya, Gaziantep | Çukurova Defteri';
  var BORSA_ACIK = 'Adana, Mersin, Konya ve Gaziantep ticaret borsalarında buğday, arpa, mısır ve soya fiyatları: en düşük, en yüksek, ortalama TL/kg; bülten tarihi ve kaynağıyla.';
  var HAL_BASLIK = 'Hal fiyatları bugün: Mersin, Adana, Antalya | Çukurova Defteri';
  var HAL_ACIK = 'Mersin, Adana ve Antalya hallerinde sebze ve meyve toptan fiyatları: en düşük ve en yüksek TL/kg; listenin tarihi ve belediye kaynağıyla.';
  [BORSA_BASLIK, HAL_BASLIK].forEach(function (x) { need(x.length <= 75 && x.indexOf('—') < 0 && x.indexOf('–') < 0, 'başlık: ' + x); });
  [BORSA_ACIK, HAL_ACIK].forEach(function (x) { need(x.length <= 160 && x.indexOf('—') < 0, 'açıklama: ' + x); });

  var borsaSrc = V['/borsa.html'] && V['/borsa.html'].s; need(borsaSrc, '/borsa.html yok');
  var GUNCEL_RE = /<span id="guncel">[^<]*<\/span>/;
  need(GUNCEL_RE.test(borsaSrc), 'guncel span yok');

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
    bir(/(?:<style>[\s\S]*?<\/style><p class="hal-git">[\s\S]*?<\/p>)?<div class="borsa-izgara" id="kat-liste"[\s\S]*?(?=\n  <\/div>\n<\/main>)/, function () { return STIL + o.liste; }(), 'kat-liste');
    bir(GUNCEL_RE, '<span id="guncel">' + o.dip + '</span>', 'guncel');
    return s;
  }

  var borsaOzet = 'Adana, Mersin, Konya ve Gaziantep ticaret borsalarının son yayımlanan bültenlerinden buğday, arpa, mısır, çavdar, yulaf ve soya fiyatları. Fiyatlar TL/kg; her tablonun altında bültenin tarihi ve kaynağı var. Bir ürün bültende yer almıyorsa kartta yazar, rakam tahmin edilmez. Son güncelleme: ' + GUN_M + ', saat ' + SAAT + '.' +
    '<br>Sebze ve meyve için: <a href="/haller.html">Hal fiyatları</a><br>Ürüne göre: <a href="/borsa/misir.html">Mısır fiyatı</a> · <a href="/borsa/pamuk.html">Pamuk fiyatı</a> · <a href="/borsa/bugday.html">Buğday fiyatı</a> · <a href="/borsa/arpa.html">Arpa fiyatı</a>';
  var borsaGit = '<p class="hal-git">' + bors.map(function (b) { return '<a href="#' + b.id + '">' + esc(b.ad.replace(' Ticaret Borsası', '')) + '</a>'; }).join('') + '</p>';
  var borsaListe = '<div class="borsa-izgara" id="kat-liste" aria-live="polite">' + bors.map(borsaKartiTam).join('') + '</div>';
  // Ek bilgi kartları: Polatlı, ESK, USK (icerik.json'daki mevcut kartlar) ana sayfada kalır; bu sayfada eski içerik korunur
  var eskiListe = (borsaSrc.match(/<div class="borsa-izgara" id="kat-liste"[\s\S]*?(?=\n  <\/div>\n<\/main>)/) || [''])[0];
  need(eskiListe, 'eski kat-liste yok');
  var digerKartlar = [];
  eskiListe.replace(/<div class="borsa-kart">(?:(?!<div class="borsa-kart">)[\s\S])*/g, function (m) {
    var h3 = (m.match(/<h3>([^<]*)<\/h3>/) || [])[1] || '';
    if (/^(Polatlı Ticaret Borsası|Et ve Süt Kurumu|Ulusal Süt Konseyi)$/.test(h3)) digerKartlar.push(m.replace(/<\/div><\/div>\s*$/, '</div>').replace(/(<\/p>)\s*<\/div>\s*$/, '$1</div>'));
    return m;
  });
  need(digerKartlar.length === 3, 'diğer kartlar: ' + digerKartlar.length);
  borsaListe = '<div class="borsa-izgara" id="kat-liste" aria-live="polite">' + bors.map(borsaKartiTam).join('') + '<h2 style="grid-column:1/-1;margin:1rem 0 0;font:700 1.1rem var(--f-arayuz)">Diğer borsa ve kurum fiyatları</h2>' + digerKartlar.join('') + '</div>';
  var yeniBorsa = sayfaKur(borsaSrc, { baslik: BORSA_BASLIK, acik: BORSA_ACIK, url: ORIGIN + '/borsa.html', adYol: 'Borsa fiyatları', h1: 'Borsa fiyatları: Adana, Mersin, Konya, Gaziantep', ozet: borsaOzet, liste: borsaGit + borsaListe, dip: 'Borsa güncelleme: ' + GUN_M });
  setKey('/borsa.html', yeniBorsa);

  /* 3) /haller.html (borsa sayfasının yeni halinden türetilir) */
  var halOzet = 'Mersin, Adana ve Antalya büyükşehir belediyelerinin resmî günlük hal listelerinden sebze ve meyve toptan fiyatları. Bunlar haldeki toptan fiyatlardır, market fiyatı değildir. Fiyatlar TL/kg; adet ya da bağ olarak satılanlarda birim ürün adının yanında yazılıdır. Her şehrin kartında listenin tarihi ve kaynağı var. Son güncelleme: ' + GUN_M + ', saat ' + SAAT + '.' +
    '<br>Hububat ve soya için: <a href="/borsa.html">Borsa fiyatları</a>';
  var halGit = '<p class="hal-git">' + D.hal.haller.map(function (c) { return '<a href="#' + c.id + '">' + esc(c.ad) + '</a>'; }).join('') + '</p>';
  var halListe = '<div class="borsa-izgara hal-tek" id="kat-liste" aria-live="polite">' + D.hal.haller.map(halKartiTam).join('') + '</div>';
  var haller = sayfaKur(yeniBorsa, { baslik: HAL_BASLIK, acik: HAL_ACIK, url: ORIGIN + '/haller.html', adYol: 'Hal fiyatları', h1: 'Hal fiyatları: Mersin, Adana, Antalya', ozet: halOzet, liste: halGit + halListe, dip: 'Hal güncelleme: ' + GUN_M, rehberKaldir: true });
  // menüde aktif sayfa
  var n1 = 0; haller = haller.replace(/<a href="\/borsa\.html" aria-current="page">Borsa fiyatları<\/a><a href="\/haller\.html">/, function () { n1++; return '<a href="/borsa.html">Borsa fiyatları</a><a href="/haller.html" aria-current="page">'; });
  need(n1 === 1, 'menü aria-current');
  setKey('/haller.html', haller);

  /* 4) icerik.json */
  var ic = JSON.parse(V['/haber/icerik.json'].s);
  need(ic.borsa && ic.borsa.borsalar, 'icerik.borsa yok');
  var tut = ic.borsa.borsalar.filter(function (b) { return /^(Polatlı Ticaret Borsası|Et ve Süt Kurumu|Ulusal Süt Konseyi)$/.test(b.ad); });
  need(tut.length === 3, 'icerik tutulan kart: ' + tut.length);
  var ana = ['adana', 'mersin', 'konya', 'gaziantep'].map(function (id) { return anaKart(sembol(D.borsa, id)); });
  ic.borsa.guncelleme = GUN;
  ic.borsa.borsalar = ana.concat(tut);
  ic.hal = { guncelleme: GUN, sehirler: D.hal.haller.map(halAna) };
  V['/haber/icerik.json'].s = JSON.stringify(ic, null, 2) + '\n'; rapor.degisen.push('/haber/icerik.json');

  /* 5) Ana sayfa */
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
    return '<div class="borsa-kart"><h3>' + esc(c.ad) + ' hali</h3><p class="ara">' + esc(c.tarih || '') + '</p>' +
      ((c.satirlar || []).length ? '<table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th></tr></thead><tbody>' +
      c.satirlar.map(function (s) { return '<tr><td>' + esc(s.urun) + '</td><td class="sayi">' + tl(s.enAz) + '</td><td class="sayi">' + tl(s.enCok) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="yok-not"><b>Bu gün alınamadı.</b></p>') +
      '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.kaynakAd) + '</a>' + (c.not ? ' · ' + esc(c.not) : '') + ' · <a href="/haller.html#' + esc(c.ad === 'Mersin' ? 'mersin' : c.ad === 'Adana' ? 'adana' : 'antalya') + '">Tüm liste</a></p></div>';
  }
  var idx = V['/index.html'].s;
  var bas = idx.indexOf('<div class="borsa-izgara" id="borsa-tablolar">'); need(bas > 0, 'index borsa-tablolar');
  var son = idx.indexOf('\n    </div>\n  </section>', bas); need(son > bas, 'index borsa sonu');
  var kesit = idx.slice(bas, son); need(/borsa-kart/.test(kesit) && /^<div class="borsa-izgara" id="borsa-tablolar">[\s\S]*<\/div>$/.test(kesit), 'index kesit biçimi');
  var yeniBorsaIdx = '<div class="borsa-izgara" id="borsa-tablolar">' + ic.borsa.borsalar.map(anaKartHtml).join('') + '</div>';
  var yeniHalSec = '\n  <section class="bolum borsa" id="hal" aria-labelledby="hal-baslik">\n    <div class="kap">\n      <div class="bolum-bas">\n        <div>\n          <h2 id="hal-baslik">Hal fiyatları</h2>\n          <p>Mersin, Adana ve Antalya hallerinin günlük toptan sebze ve meyve fiyatları, her şehrin kendi liste tarihiyle. <span id="hal-guncel">Güncelleme: ' + esc(GUN_M) + ' · <a href="/haller.html">Tüm hal fiyatları</a></span></p>\n        </div>\n      </div>\n      <div class="borsa-izgara" id="hal-tablolar">' + ic.hal.sehirler.map(halKartHtml).join('') + '</div>\n    </div>\n  </section>';
  idx = idx.slice(0, bas) + yeniBorsaIdx + idx.slice(son);
  var sonSec = idx.indexOf('\n  </section>', idx.indexOf('id="borsa-tablolar"')); need(sonSec > 0, 'index section sonu');
  need(idx.indexOf('id="hal-tablolar"') < 0, 'index zaten hal bölümü içeriyor');
  idx = idx.slice(0, sonSec + '\n  </section>'.length) + '\n' + yeniHalSec + idx.slice(sonSec + '\n  </section>'.length);
  var n2 = 0;
  idx = idx.replace(/(<h2 id="borsa-baslik">Borsa fiyatları<\/h2>\s*<p>)[\s\S]*?(<span id="borsa-guncel">)[\s\S]*?(<\/span>)/, function (_, a, b) { n2++; return a + 'Adana, Mersin, Konya ve Gaziantep ticaret borsalarının hububat ve soya fiyatları; Polatlı, Et ve Süt Kurumu ve Ulusal Süt Konseyi kartları da kendi bülten tarihleriyle. ' + b + 'Güncelleme: ' + esc(GUN_M) + ' · <a href="/borsa.html">Tüm borsa fiyatları</a></span>'; });
  need(n2 === 1, 'index borsa başlık paragrafı');
  var n3 = 0;
  idx = idx.replace(/haber\/anasayfa\.js\?v=([A-Za-z0-9._-]+)/, function (_, v) { n3++; return 'haber/anasayfa.js?v=' + v.replace(/-fiyat\d+$/, '') + '-fiyat' + GUN.replace(/-/g, ''); });
  need(n3 === 1, 'anasayfa.js ?v');
  V['/index.html'].s = idx; rapor.degisen.push('/index.html');

  /* 6) anasayfa.js: hal bölümü */
  var js = V['/haber/anasayfa.js'].s;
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
  need(js.indexOf('hal-tablolar') < 0, 'anasayfa.js zaten hal içeriyor');
  V['/haber/anasayfa.js'].s = js.replace(kalip, function () { return ek + kalip; }); rapor.degisen.push('/haber/anasayfa.js');
  // Ana sayfadaki borsa-guncel metni JS'te "Güncelleme: tarih" olarak yeniden yazılıyor; bağlantıyı koruması için aşağıdaki satırı düzelt
  var jj = V['/haber/anasayfa.js'].s, nj = 0;
  jj = jj.replace("if ($('borsa-guncel')) $('borsa-guncel').textContent = 'Güncelleme: ' + tarih(bo.guncelleme);", function () { nj++; return "if ($('borsa-guncel')) $('borsa-guncel').innerHTML = 'Güncelleme: ' + tarih(bo.guncelleme) + ' · <a href=\"/borsa.html\">Tüm borsa fiyatları</a>';"; });
  need(nj === 1, 'borsa-guncel satırı');
  V['/haber/anasayfa.js'].s = jj;

  /* 7) sitemap, llms.txt */
  var sm = V['/sitemap.xml'].s, ns = 0;
  need(sm.indexOf('/haller.html') < 0, 'sitemap zaten haller içeriyor');
  sm = sm.replace(/(<url><loc>https:\/\/www\.cukurovadefteri\.com\/borsa\.html<\/loc><lastmod>)[^<]*(<\/lastmod><\/url>)/, function (_, a, b) { ns++; return a + GUN + b + '\n<url><loc>' + ORIGIN + '/haller.html</loc><lastmod>' + GUN + '</lastmod></url>'; });
  need(ns === 1, 'sitemap borsa girdisi');
  V['/sitemap.xml'].s = sm; rapor.degisen.push('/sitemap.xml');
  if (V['/llms.txt']) {
    var ll = V['/llms.txt'].s, nl = 0;
    ll = ll.replace(/^- \[Borsa fiyatları\]\(https:\/\/www\.cukurovadefteri\.com\/borsa\.html\):.*$/m, function () { nl++; return '- [Borsa fiyatları](' + ORIGIN + '/borsa.html): ' + BORSA_ACIK + '\n- [Hal fiyatları](' + ORIGIN + '/haller.html): ' + HAL_ACIK; });
    need(nl === 1, 'llms.txt borsa satırı');
    V['/llms.txt'].s = ll; rapor.degisen.push('/llms.txt');
  }
  rapor.ozet = { bant: YENI_BANT };
  return { V: V, rapor: rapor };
}
if (typeof module !== 'undefined') module.exports = { apply: apply };
