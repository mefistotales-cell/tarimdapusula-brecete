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
if (typeof module !== 'undefined') module.exports = { apply: apply };
