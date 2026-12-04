function applyHaber(V, Y0, TODAY) {
  var Y = {}, O = {}; Object.keys(Y0).forEach(function (k) { if (k.charAt(0) === '_') O[k] = Y0[k]; else Y[k] = Y0[k]; });
  var AYLAR = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var GUN = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
  var KATAD = {'sorunlar':'Sorunlar','yapilmasi-gerekenler':'Yapılması Gerekenler','destekler-ve-mevzuat':'Destekler ve Mevzuat','muhasebe-ve-vergi':'Muhasebe ve Vergi','b-recete':'B-Reçete','hava-ve-iklim':'Hava ve iklim','dunyadan':'Dünyadan','arastirma':'Araştırma','teknoloji':'Akıllı Tarla'};
  var SITE = 'https://www.cukurovadefteri.com';
  var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var escT = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }[c]; }); };
  var tarih = function (t) { var p = t.split('-'); return (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0]; };
  var katAd = function (y) { return KATAD[y.kategori] || y.etiket || 'Yazı'; };
  var once = function (s, a, b, what) { var i = s.indexOf(a); if (i < 0 || s.indexOf(a, i + 1) >= 0) throw new Error('once:' + what + ':' + (i < 0 ? 'yok' : 'birden fazla')); return s.slice(0, i) + b + s.slice(i + a.length); };
  var rx1 = function (s, re, rep, what) { var m = s.match(re); if (!m) throw new Error('rx:' + what); return s.replace(re, function () { return rep; }); };
  var changed = {};
  var setV = function (k, s) { if (V[k] === undefined) throw new Error('anahtar yok ' + k); if (V[k].s !== s) { V[k].s = s; changed[k] = 1; } };
  var kisalt = function (o) { if (o.length <= 160) return o; var c = o.slice(0, 158); var i = c.lastIndexOf(' '); return c.slice(0, i) + '…'; };
  var ara = function (y) { var p = ['<span class="etiket"><a href="/kategori/' + y.kategori + '.html">' + esc(katAd(y)) + '</a></span>', esc(tarih(y.tarih))]; if (y.yer) p.push(esc(y.yer)); return '<p class="ara">' + p.join(' · ') + '</p>'; };
  var link = function (y) { return '/yazi/' + y.id + '.html'; };

  /* ---------- 0. ön kontroller ---------- */
  var icKey = '/haber/icerik.json';
  var icS = V[icKey].s; var ic = JSON.parse(icS);
  if (JSON.stringify(ic, null, 2) + '\n' !== icS) throw new Error('icerik.json biçimi beklenenden farklı');
  var id = Y.id; var pageKey = '/yazi/' + id + '.html';
  if (V[pageKey]) throw new Error('sayfa zaten var');
  if (ic.yazilar.some(function (y) { return y.id === id; })) throw new Error('kayıt zaten var');
  var bugunYazi = ic.yazilar.filter(function (y) { return y.tarih === TODAY; });
  if (bugunYazi.length) throw new Error('bugün tarihli başka yazı var (günde 1 yeni sayfa kuralı): ' + bugunYazi.map(function (y) { return y.id; }).join(','));
  var bugunSayfa = Object.keys(V).filter(function (k) { return k.indexOf('/yazi/' + TODAY + '-') === 0; });
  if (bugunSayfa.length) throw new Error('bugün tarihli sayfa var ' + bugunSayfa.join(','));
  var eskiAdet = ic.yazilar.length;
  var byId = {}; ic.yazilar.forEach(function (y) { byId[y.id] = y; });

  /* ---------- 1. icerik.json ---------- */
  ic.yazilar.unshift(Y);
  var icYeni = JSON.stringify(ic, null, 2) + '\n';
  setV(icKey, icYeni);

  /* ---------- 2. statik.js ---------- */
  var stS = V['/haber/statik.js'].s;
  stS = once(stS, '"yazi":{', '"yazi":{"' + id + '":1,', 'statik');
  setV('/haber/statik.js', stS);
  var statikSurum = function (h) { return h.replace(/statik\.js\?v=statik-\d{8}/g, 'statik.js?v=statik-' + TODAY.replace(/-/g, '')); };

  /* ---------- 3. yazı sayfası (şablon: bugüne en yakın statik yazı) ---------- */
  var tplId = O._tpl || '2026-12-02-adana-kuvvetli-saganak-uretici-tedbir';
  var tpl = V['/yazi/' + tplId + '.html'].s;
  var ldA = tpl.indexOf('<script type="application/ld+json">'); var ldB = tpl.indexOf('</script>', ldA) + 9;
  var mA = tpl.indexOf('<main id="icerik">'); var mB = tpl.indexOf('</main>') + 7;
  if (ldA < 0 || mA < ldB || mB < mA) throw new Error('şablon yapısı');
  var url = SITE + '/yazi/' + id + '.html';
  var kisa = O._kisa || kisalt(Y.ozet);
  var head = tpl.slice(0, ldA);
  head = rx1(head, /<title>.*?<\/title>/s, '<title>' + escT(Y.seoBaslik) + '</title>', 'title');
  head = rx1(head, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(kisa) + '">', 'desc');
  head = rx1(head, /<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + escT(Y.seoBaslik) + '">', 'ogt');
  head = rx1(head, /<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(kisa) + '">', 'ogd');
  head = head.split(tplId).join(id);
  /* gerçek yayın zamanı (+03:00): Y.yayinZamani verilmezse şimdi */
  var yayin = Y.yayinZamani || (new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 19) + '+03:00');
  head = rx1(head, /<meta property="article:published_time" content="[^"]*">/, '<meta property="article:published_time" content="' + yayin + '"><meta property="article:modified_time" content="' + yayin + '">', 'pub');
  /* yazıya özel og:image: O._og = 1200x630 JPEG base64 (og_kart.py); yoksa şablondaki ortak görsel kalır */
  var ogUrl = SITE + '/assets/og.jpg';
  if (O._og) {
    ogUrl = SITE + '/assets/og/' + id + '.jpg';
    if (V['/assets/og/' + id + '.jpg']) throw new Error('og varlığı zaten var');
    V['/assets/og/' + id + '.jpg'] = { t: 'image/jpeg', b: O._og }; changed['/assets/og/' + id + '.jpg'] = 1;
    head = rx1(head, /<meta property="og:image" content="[^"]*">/, '<meta property="og:image" content="' + ogUrl + '">', 'ogimg');
    head = rx1(head, /<meta name="twitter:image" content="[^"]*">/, '<meta name="twitter:image" content="' + ogUrl + '">', 'twimg');
  }
  head = rx1(head, /<meta property="og:image:height" content="630">/, '<meta property="og:image:height" content="630"><meta property="og:image:alt" content="' + esc('Çukurova Defteri haber kartı: ' + Y.seoBaslik) + '">', 'ogalt');
  head = rx1(head, /<meta property="article:section" content="[^"]*">/, '<meta property="article:section" content="' + esc(katAd(Y)) + '">', 'sec');
  head = statikSurum(head);
  var ld = JSON.parse(tpl.slice(ldA, ldB).replace(/^<script type="application\/ld\+json">/, '').replace(/<\/script>$/, ''));
  var na = ld['@graph'][0], bc = ld['@graph'][1];
  if (na['@type'] !== 'NewsArticle' || bc['@type'] !== 'BreadcrumbList') throw new Error('ld yapısı');
  var kelime = Y.govde.filter(function (p) { return p.indexOf('## ') !== 0; }).join(' ').split(/\s+/).length;
  na['@id'] = url + '#yazi'; na.mainEntityOfPage = url; na.url = url; na.headline = Y.seoBaslik; na.description = kisa;
  na.datePublished = yayin; na.dateModified = yayin; na.image = [ogUrl]; na.articleSection = katAd(Y); na.wordCount = kelime;
  na.contentLocation = { '@type': 'Place', name: Y.yer };
  na.citation = Y.kaynaklar.map(function (k) { return { '@type': 'CreativeWork', name: k.ad, url: k.url }; });
  bc.itemListElement = [
    { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: katAd(Y), item: SITE + '/kategori/' + Y.kategori + '.html' },
    { '@type': 'ListItem', position: 3, name: Y.seoBaslik, item: url }
  ];
  var ldNew = '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>';
  var mid = tpl.slice(ldB, mA); var post = tpl.slice(mB);
  if (mid.indexOf(tplId) >= 0 || post.indexOf(tplId) >= 0) throw new Error('şablonda eski kimlik kaldı');
  var dk = Math.max(1, Math.round(kelime / 200));
  var h2Say = 0;
  /* '## Başlık' ile başlayan paragraf konu H2'sidir (inline stil: site CSS'i immutable önbellekli) */
  var gv = Y.govde.map(function (p) {
    if (p.indexOf('## ') === 0) { var ilk = h2Say++ === 0; return '<h2 style="font-size:1.55rem;margin:' + (ilk ? '0' : '1.9em') + ' 0 .55em;max-width:30rem">' + esc(p.slice(3)) + '</h2>'; }
    return '<p>' + esc(p) + '</p>'; });
  var gvH = gv.slice(0, 3).join('') + '<div role="region" class="reklam-alani reklam-yazi-ici" aria-label="Reklam"></div>' + gv.slice(3).join('');
  var enc = encodeURIComponent;
  var konuBag = O._konuBag;
  var kaynak = Y.kaynaklar.map(function (k) { return '<li><a href="' + k.url + '" target="_blank" rel="noopener nofollow">' + esc(k.ad) + '</a></li>'; }).join('');
  var rel = O._ilgili.map(function (i) { var y = byId[i]; if (!y) throw new Error('ilgili yok ' + i); return '<article class="haber"><h3><a href="' + link(y) + '">' + escT(y.baslik) + '</a></h3><p class="ara"><span class="etiket">' + esc(y.etiket) + '</span> · ' + tarih(y.tarih) + '</p></article>'; }).join('');
  var dig = O._diger.map(function (i) { var y = byId[i]; if (!y) throw new Error('diger yok ' + i); return '<article class="haber"><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p><p class="ara"><span class="etiket">' + esc(katAd(y)) + '</span> · ' + tarih(y.tarih) + '</p></article>'; }).join('');
  var main = '<main id="icerik">\n  <div class="kap yazi-kap-kenarli">\n    <article class="yazi" id="yazi"><p class="kırıntı"><a href="/">Ana sayfa</a> · <a href="/kategori/' + Y.kategori + '.html">' + esc(katAd(Y)) + '</a></p>' +
    '<p class="ara"><span class="etiket"><a href="/kategori/' + Y.kategori + '.html">' + esc(katAd(Y)) + '</a></span> · <time datetime="' + Y.tarih + '">' + tarih(Y.tarih) + '</time> · ' + esc(Y.yer) + ' · Yazan: <a href="/hakkimizda.html" rel="author">Çukurova Defteri</a> · ' + dk + ' dk okuma</p>' +
    '<h1>' + esc(Y.baslik) + '</h1><p class="yazi-ozet">' + esc(Y.ozet) + '</p><div class="govde">' + gvH + '</div>' +
    '<p class="konu-bag">' + konuBag + '</p><div role="region" class="reklam-alani reklam-yazi-sonu" aria-label="Reklam"></div>' +
    '<aside class="kaynaklar" aria-labelledby="kaynak-baslik"><h2 id="kaynak-baslik">Kaynaklar</h2><ol>' + kaynak + '</ol></aside>' +
    '<div class="paylas"><span>Paylaş</span><a href="https://wa.me/?text=' + enc(Y.baslik) + '%20' + enc(url) + '" target="_blank" rel="noopener">WhatsApp</a><a href="https://x.com/intent/post?text=' + enc(Y.baslik) + '&amp;url=' + enc(url) + '" target="_blank" rel="noopener">X</a><button type="button" id="kopyala">Bağlantıyı kopyala</button></div></article>\n' +
    '    <div role="region" class="reklam-alani reklam-kenar" aria-label="Reklam"></div>\n    <aside class="yazi-cagri" aria-label="Bize ulaşın">\n      <p>Bu konuda yaşadığınız bir şey mi var? Yazın, haberini yapalım.</p>\n      <div>\n        <a class="cagri-dugme" href="/#sorun">Sorununu anlat</a>\n      </div>\n    </aside>\n  </div>\n' +
    '  <!-- seo-ilgili -->\n  <section class="bolum" aria-labelledby="ilgili-baslik">\n    <div class="kap">\n      <div class="bolum-bas"><h2 id="ilgili-baslik">İlgili konular ve yazılar</h2></div>\n      <p class="ilgili-konu">' + O._ilgiliKonu + '</p>\n      <div class="haber-izgara diger">' + rel + '</div>\n    </div>\n  </section>\n  <!-- /seo-ilgili -->\n' +
    '  <section class="bolum" aria-labelledby="diger-baslik">\n    <div class="kap">\n      <div class="bolum-bas"><h2 id="diger-baslik">Diğer yazılar</h2></div>\n      <div class="haber-izgara diger" id="diger">' + dig + '</div>\n    </div>\n  </section>\n</main>';
  var page = head + ldNew + mid + main + post;
  V[pageKey] = { t: 'text/html; charset=utf-8', s: page }; changed[pageKey] = 1;
  var pageOnly = page;
  if (O._sadece === 'sayfa') return { page: page };

  /* ---------- 4. ana sayfa (manşet + yan + akış) ---------- */
  var d = function (t) { var p = t.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var sirala = function (l) { return l.slice().sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0; }); };
  var home = function (icx) {
    var hepsi = sirala(icx.yazilar);
    var yurt = hepsi.filter(function (y) { return ['dunyadan', 'arastirma', 'teknoloji'].indexOf(y.kategori) < 0; });
    var bugun = d(TODAY); var kesim = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() - 6);
    var arsivde = function (y) { var t = d(y.tarih); return t < d('2026-11-24') || t < kesim; };
    var taze = yurt.filter(function (y) { return !arsivde(y); });
    var ana = (taze.length >= 6 || taze.length === yurt.length) ? taze : yurt.slice(0, 6);
    var haber = ana.filter(function (y) { return y.tur === 'haber'; });
    var aday = haber.filter(function (y) { return !y.sonYazilar; });
    return aday;
  };
  var idx = V['/index.html'].s;
  var reM = /(<div class="manset" id="manset" aria-live="polite">)(.*?)(<\/div>\n      <div class="manset-yan" id="manset-yan">)((?:<article class="yan-haber">.*?<\/article>)+)(<\/div>\n)/s;
  var mm = idx.match(reM); if (!mm) throw new Error('index manşet');
  var eskiAday = (function () { var o = JSON.parse(JSON.stringify(ic)); o.yazilar.shift(); return home(o); })();
  var mansetOf = function (a) { return ara(a[0]) + '<h2><a href="' + link(a[0]) + '">' + esc(a[0].baslik) + '</a></h2><p class="ozet">' + esc(a[0].ozet) + '</p><a class="devam" href="' + link(a[0]) + '">Yazının tamamı ' + OK + '</a>'; };
  var yanOf = function (a) { return a.slice(1, 3).map(function (y) { return '<article class="yan-haber">' + ara(y) + '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p></article>'; }).join(''); };
  if (mm[2] !== mansetOf(eskiAday) || mm[4] !== yanOf(eskiAday)) throw new Error('index manşeti beklenen eski çıktıyla uyuşmuyor');
  var yeniAday = home(ic);
  if (yeniAday[0].id !== id) throw new Error('yeni yazı manşet olmadı');
  idx = idx.replace(reM, function () { return mm[1] + mansetOf(yeniAday) + mm[3] + yanOf(yeniAday) + mm[5]; });
  var eskiManset = eskiAday[0]; var eskiYan = eskiAday.slice(1, 3);
  /* manşetten düşen (eski 3. sıra) yazı akışa girer: turuncu etiket kartının önüne (JS ile aynı sıra) */
  var dusen = eskiAday[2]; var sonraki = eskiAday[3];
  var kart = function (y) { return '<article class="haber"><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p>' + ara(y) + '</article>'; };
  var ref = '<article class="haber"><h3><a href="' + link(sonraki) + '">';
  var iL = idx.indexOf('id="haber-listesi"'); var iR = idx.indexOf(ref, iL);
  if (iL < 0 || iR < 0 || idx.indexOf(ref, iR + 1) >= 0) throw new Error('index akış referansı');
  idx = idx.slice(0, iR) + kart(dusen) + idx.slice(iR);
  idx = statikSurum(idx);
  setV('/index.html', idx);

  /* ---------- 5. kategori ve konu sayfaları ---------- */
  var kartKonu = function (y, etiketli) { return '<article class="haber"><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p>' + (etiketli ? ara(y) : '<p class="ara">' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p>') + '</article>'; };
  var katKey = '/kategori/' + Y.kategori + '.html';
  var kh = V[katKey].s;
  var kRef = '<div class="haber-izgara" id="kat-liste" aria-live="polite">';
  var kA = kh.indexOf(kRef); if (kA < 0 || kh.indexOf(kRef, kA + 1) >= 0) throw new Error('kategori sayfası');
  var etk = kh.slice(kA + kRef.length).indexOf('<span class="etiket">') >= 0 && kh.slice(kA + kRef.length).indexOf('<span class="etiket">') < 700;
  kh = kh.slice(0, kA + kRef.length) + kartKonu(Y, etk) + kh.slice(kA + kRef.length);
  kh = statikSurum(kh);
  setV(katKey, kh);
  var sonGel = function (y) { return '<h2>Son gelişme (' + esc(tarih(y.tarih)) + ')</h2><p><a href="' + link(y) + '"><b>' + esc(y.baslik) + '</b></a></p><p>' + esc(y.ozet) + '</p>'; };
  O._konular.forEach(function (kn) {
    var key = '/konu/' + kn + '.html'; var h = V[key].s;
    var re = /<h2>Son gelişme \([^)]*\)<\/h2><p><a href="[^"]*"><b>.*?<\/b><\/a><\/p><p>.*?<\/p>/s;
    var m = h.match(re); if (!m || m[0].length > 2500) throw new Error('konu son gelişme ' + kn);
    h = h.replace(re, function () { return sonGel(Y); });
    var re2 = /<h2>Bu konudaki bütün yazılar \((\d+)\)<\/h2><div class="haber-izgara diger">/;
    var m2 = h.match(re2); if (!m2) throw new Error('konu liste ' + kn);
    var first = h.slice(h.indexOf(m2[0]) + m2[0].length, h.indexOf(m2[0]) + m2[0].length + 900);
    var etk2 = /^<article class="haber"><h3>.*?<p class="ara"><span class="etiket">/s.test(first);
    h = h.replace(re2, function () { return '<h2>Bu konudaki bütün yazılar (' + (+m2[1] + 1) + ')</h2><div class="haber-izgara diger">' + kartKonu(Y, etk2); });
    h = statikSurum(h);
    setV(key, h);
  });

  /* ---------- 6. rss.xml ---------- */
  var gunAd = GUN[d(Y.tarih).getDay()].slice(0, 3); var ayK = AYLAR[+Y.tarih.split('-')[1] - 1];
  var gunEn = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d(Y.tarih).getDay()];
  var ayEn = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+Y.tarih.split('-')[1] - 1];
  var rfc = gunEn + ', ' + Y.tarih.split('-')[2] + ' ' + ayEn + ' ' + Y.tarih.split('-')[0] + ' 00:00:00 +0300';
  var xe = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&apos;').replace(/"/g, '&quot;'); };
  var rss = V['/haber/rss.xml'].s;
  var item = '<item><title>' + xe(Y.baslik) + '</title><link>' + url + '</link><guid isPermaLink="true">' + url + '</guid><pubDate>' + rfc + '</pubDate><category>' + xe(katAd(Y)) + '</category><dc:creator>Çukurova Defteri</dc:creator><description>' + xe(Y.ozet) + '</description></item>\n';
  rss = rx1(rss, /<lastBuildDate>[^<]*<\/lastBuildDate>/, '<lastBuildDate>' + rfc + '</lastBuildDate>', 'rss lbd');
  var iR1 = rss.indexOf('<item>'); if (iR1 < 0) throw new Error('rss item'); rss = rss.slice(0, iR1) + item + rss.slice(iR1);
  setV('/haber/rss.xml', rss);

  /* ---------- 7. llms.txt ---------- */
  var ll = V['/llms.txt'].s;
  var mL = ll.match(/Son güncelleme: [0-9-]+\. Toplam (\d+) yazı\./); if (!mL) throw new Error('llms sayaç');
  ll = ll.replace(mL[0], function () { return 'Son güncelleme: ' + Y.tarih + '. Toplam ' + (eskiAdet + 1) + ' yazı.'; });
  ll = once(ll, '## Son yazılar\n\n', '## Son yazılar\n\n- [' + Y.baslik + '](' + url + '): ' + Y.ozet + '\n', 'llms son');
  setV('/llms.txt', ll);

  return { changed: Object.keys(changed).sort(), newKey: pageKey, page: pageOnly, adet: eskiAdet + 1, dk: dk, kelime: kelime, kisa: kisa };
}
