async () => {
  const DRY=false; const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP="1136c6a3-f7c4-4d51-ad6d-e54bf50f9bfd";
  const AGENDA="2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat";
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
  const applyCoklu=(function(){ function applyCoklu(V, kayitlar, TODAY) {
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
  var added = [];
  var setV = function (k, s) { if (V[k] === undefined) throw new Error('anahtar yok ' + k); if (V[k].s !== s) { V[k].s = s; changed[k] = 1; } };
  var addV = function (k, obj) { if (V[k]) throw new Error('anahtar var ' + k); V[k] = obj; added.push(k); changed[k] = 1; };
  var kisalt = function (o) { if (o.length <= 160) return o; var c = o.slice(0, 158); var i = c.lastIndexOf(' '); return c.slice(0, i) + '…'; };
  var ara = function (y) { var p = ['<span class="etiket"><a href="/kategori/' + y.kategori + '.html">' + esc(katAd(y)) + '</a></span>', esc(tarih(y.tarih))]; if (y.yer) p.push(esc(y.yer)); return '<p class="ara">' + p.join(' · ') + '</p>'; };
  var link = function (y) { return '/yazi/' + y.id + '.html'; };
  var splitRec = function (Y0) { var Y = {}, O = {}; Object.keys(Y0).forEach(function (k) { if (k.charAt(0) === '_') O[k] = Y0[k]; else Y[k] = Y0[k]; }); return {Y: Y, O: O}; };

  var recs = kayitlar.map(splitRec);
  var icKey = '/haber/icerik.json';
  var icS = V[icKey].s; var ic = JSON.parse(icS);
  if (JSON.stringify(ic, null, 2) + '\n' !== icS) throw new Error('icerik.json biçimi beklenenden farklı');
  var agendaId = '2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat';
  if (!ic.yazilar.length || ic.yazilar[0].id !== agendaId) throw new Error('gundem yazisi basta degil');
  var eskiAdet = ic.yazilar.length;
  recs.forEach(function (r) {
    if (V['/yazi/' + r.Y.id + '.html']) throw new Error('sayfa zaten var ' + r.Y.id);
    if (ic.yazilar.some(function (y) { return y.id === r.Y.id; })) throw new Error('kayit zaten var ' + r.Y.id);
    if (r.Y.tarih !== TODAY) throw new Error('tarih ' + r.Y.id);
  });

  /* eski ana sayfa adaylari (icerik henuz degismeden) */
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
  var eskiAday = home(ic);

  /* 1. icerik: gundem basta kalsin, yeni yazilar hemen altina */
  var yeniYazilar = recs.map(function (r) { return r.Y; });
  ic.yazilar = [ic.yazilar[0]].concat(yeniYazilar).concat(ic.yazilar.slice(1));
  setV(icKey, JSON.stringify(ic, null, 2) + '\n');
  var byId = {}; ic.yazilar.forEach(function (y) { byId[y.id] = y; });

  /* 2. statik.js */
  var stS = V['/haber/statik.js'].s;
  recs.slice().reverse().forEach(function (r) {
    stS = once(stS, '"yazi":{', '"yazi":{"' + r.Y.id + '":1,', 'statik ' + r.Y.id);
  });
  setV('/haber/statik.js', stS);
  var statikSurum = function (h) { return h.replace(/statik\.js\?v=statik-\d{8}/g, 'statik.js?v=statik-' + TODAY.replace(/-/g, '')); };

  /* 3. yazı sayfaları */
  recs.forEach(function (r) {
    var Y = r.Y, O = r.O;
    var tplId = O._tpl;
    var tpl = V['/yazi/' + tplId + '.html'].s;
    var ldA = tpl.indexOf('<script type="application/ld+json">'); var ldB = tpl.indexOf('</script>', ldA) + 9;
    var mA = tpl.indexOf('<main id="icerik">'); var mB = tpl.indexOf('</main>') + 7;
    if (ldA < 0 || mA < ldB || mB < mA) throw new Error('şablon yapısı ' + Y.id);
    var url = SITE + '/yazi/' + Y.id + '.html';
    var kisa = O._kisa || kisalt(Y.ozet);
    var head = tpl.slice(0, ldA);
    head = rx1(head, /<title>.*?<\/title>/s, '<title>' + escT(Y.seoBaslik) + '</title>', 'title');
    head = rx1(head, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(kisa) + '">', 'desc');
    head = rx1(head, /<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + escT(Y.seoBaslik) + '">', 'ogt');
    head = rx1(head, /<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(kisa) + '">', 'ogd');
    head = head.split(tplId).join(Y.id);
    head = rx1(head, /<meta property="article:published_time" content="[^"]*">/, '<meta property="article:published_time" content="' + Y.tarih + '">', 'pub');
    head = rx1(head, /<meta property="article:section" content="[^"]*">/, '<meta property="article:section" content="' + esc(katAd(Y)) + '">', 'sec');
    head = statikSurum(head);
    var ld = JSON.parse(tpl.slice(ldA, ldB).replace(/^<script type="application\/ld\+json">/, '').replace(/<\/script>$/, ''));
    var na = ld['@graph'][0], bc = ld['@graph'][1];
    if (na['@type'] !== 'NewsArticle' || bc['@type'] !== 'BreadcrumbList') throw new Error('ld yapısı ' + Y.id);
    var kelime = Y.govde.join(' ').split(/\s+/).length;
    na['@id'] = url + '#yazi'; na.mainEntityOfPage = url; na.url = url; na.headline = Y.seoBaslik; na.description = kisa;
    na.datePublished = Y.tarih; na.dateModified = Y.tarih; na.articleSection = katAd(Y); na.wordCount = kelime;
    na.contentLocation = { '@type': 'Place', name: Y.yer };
    na.citation = Y.kaynaklar.map(function (k) { return { '@type': 'CreativeWork', name: k.ad, url: k.url }; });
    bc.itemListElement = [
      { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: katAd(Y), item: SITE + '/kategori/' + Y.kategori + '.html' },
      { '@type': 'ListItem', position: 3, name: Y.seoBaslik, item: url }
    ];
    var ldNew = '<script type="application/ld+json">' + JSON.stringify(ld) + '</script>';
    var mid = tpl.slice(ldB, mA); var post = tpl.slice(mB);
    if (mid.indexOf(tplId) >= 0 || post.indexOf(tplId) >= 0) throw new Error('şablonda eski kimlik kaldı ' + Y.id);
    var dk = Math.max(1, Math.round(kelime / 200));
    var gv = Y.govde.map(function (p) { return '<p>' + esc(p) + '</p>'; });
    var gvH = gv.slice(0, 3).join('') + '<div role="region" class="reklam-alani reklam-yazi-ici" aria-label="Reklam"></div>' + gv.slice(3).join('');
    var enc = encodeURIComponent;
    var kaynak = Y.kaynaklar.map(function (k) { return '<li><a href="' + k.url + '" target="_blank" rel="noopener nofollow">' + esc(k.ad) + '</a></li>'; }).join('');
    var rel = O._ilgili.map(function (i) { var y = byId[i]; if (!y) throw new Error('ilgili yok ' + i); return '<article class="haber"><h3><a href="' + link(y) + '">' + escT(y.baslik) + '</a></h3><p class="ara"><span class="etiket">' + esc(y.etiket) + '</span> · ' + tarih(y.tarih) + '</p></article>'; }).join('');
    var dig = O._diger.map(function (i) { var y = byId[i]; if (!y) throw new Error('diger yok ' + i); return '<article class="haber"><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p><p class="ara"><span class="etiket">' + esc(katAd(y)) + '</span> · ' + tarih(y.tarih) + '</p></article>'; }).join('');
    var main = '<main id="icerik">\n  <div class="kap yazi-kap-kenarli">\n    <article class="yazi" id="yazi"><p class="kırıntı"><a href="/">Ana sayfa</a> · <a href="/kategori/' + Y.kategori + '.html">' + esc(katAd(Y)) + '</a></p>' +
      '<p class="ara"><span class="etiket"><a href="/kategori/' + Y.kategori + '.html">' + esc(katAd(Y)) + '</a></span> · <time datetime="' + Y.tarih + '">' + tarih(Y.tarih) + '</time> · ' + esc(Y.yer) + ' · Yazan: <a href="/hakkimizda.html" rel="author">Çukurova Defteri</a> · ' + dk + ' dk okuma</p>' +
      '<h1>' + esc(Y.baslik) + '</h1><p class="yazi-ozet">' + esc(Y.ozet) + '</p><div class="govde">' + gvH + '</div>' +
      '<p class="konu-bag">' + O._konuBag + '</p><div role="region" class="reklam-alani reklam-yazi-sonu" aria-label="Reklam"></div>' +
      '<aside class="kaynaklar" aria-labelledby="kaynak-baslik"><h2 id="kaynak-baslik">Kaynaklar</h2><ol>' + kaynak + '</ol></aside>' +
      '<div class="paylas"><span>Paylaş</span><a href="https://wa.me/?text=' + enc(Y.baslik) + '%20' + enc(url) + '" target="_blank" rel="noopener">WhatsApp</a><a href="https://x.com/intent/post?text=' + enc(Y.baslik) + '&amp;url=' + enc(url) + '" target="_blank" rel="noopener">X</a><button type="button" id="kopyala">Bağlantıyı kopyala</button></div></article>\n' +
      '    <div role="region" class="reklam-alani reklam-kenar" aria-label="Reklam"></div>\n    <aside class="yazi-cagri" aria-label="Bize ulaşın">\n      <p>Bu konuda yaşadığınız bir şey mi var? Yazın, haberini yapalım.</p>\n      <div>\n        <a class="cagri-dugme" href="/#sorun">Sorununu anlat</a>\n      </div>\n    </aside>\n  </div>\n' +
      '  <!-- seo-ilgili -->\n  <section class="bolum" aria-labelledby="ilgili-baslik">\n    <div class="kap">\n      <div class="bolum-bas"><h2 id="ilgili-baslik">İlgili konular ve yazılar</h2></div>\n      <p class="ilgili-konu">' + O._ilgiliKonu + '</p>\n      <div class="haber-izgara diger">' + rel + '</div>\n    </div>\n  </section>\n  <!-- /seo-ilgili -->\n' +
      '  <section class="bolum" aria-labelledby="diger-baslik">\n    <div class="kap">\n      <div class="bolum-bas"><h2 id="diger-baslik">Diğer yazılar</h2></div>\n      <div class="haber-izgara diger" id="diger">' + dig + '</div>\n    </div>\n  </section>\n</main>';
    var page = head + ldNew + mid + main + post;
    addV('/yazi/' + Y.id + '.html', { t: 'text/html; charset=utf-8', s: page });
  });

  /* 3b. gündem yazısının ilgili kutusuna dört yeni yazıyı ekle */
  var agKey = '/yazi/' + agendaId + '.html';
  var ag = V[agKey].s;
  var relMark = '<div class="haber-izgara diger">';
  var iAg = ag.indexOf('id="ilgili-baslik"');
  if (iAg < 0) throw new Error('gundem ilgili baslik');
  var iGrid = ag.indexOf(relMark, iAg);
  if (iGrid < 0) throw new Error('gundem ilgili ızgara');
  var relCards = recs.map(function (r) {
    var y = r.Y;
    return '<article class="haber"><h3><a href="' + link(y) + '">' + escT(y.baslik) + '</a></h3><p class="ara"><span class="etiket">' + esc(y.etiket) + '</span> · ' + tarih(y.tarih) + '</p></article>';
  }).join('');
  ag = ag.slice(0, iGrid + relMark.length) + relCards + ag.slice(iGrid + relMark.length);
  ag = statikSurum(ag);
  setV(agKey, ag);

  /* 4. ana sayfa: manşet gündemde kalır, yan haber meclis+tim olur, düşenler akışa girer */
  var idx = V['/index.html'].s;
  var reM = /(<div class="manset" id="manset" aria-live="polite">)(.*?)(<\/div>\n      <div class="manset-yan" id="manset-yan">)((?:<article class="yan-haber">.*?<\/article>)+)(<\/div>\n)/s;
  var mm = idx.match(reM); if (!mm) throw new Error('index manşet');
  var mansetOf = function (a) { return ara(a[0]) + '<h2><a href="' + link(a[0]) + '">' + esc(a[0].baslik) + '</a></h2><p class="ozet">' + esc(a[0].ozet) + '</p><a class="devam" href="' + link(a[0]) + '">Yazının tamamı ' + OK + '</a>'; };
  var yanOf = function (a) { return a.slice(1, 3).map(function (y) { return '<article class="yan-haber">' + ara(y) + '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p></article>'; }).join(''); };
  if (mm[2] !== mansetOf(eskiAday) || mm[4] !== yanOf(eskiAday)) throw new Error('index manşeti beklenen eski çıktıyla uyuşmuyor');
  var yeniAday = home(ic);
  if (yeniAday[0].id !== agendaId) throw new Error('gundem manşetten düştü: ' + yeniAday[0].id);
  if (yeniAday[1].id !== recs[0].Y.id || yeniAday[2].id !== recs[1].Y.id) throw new Error('yan haber beklenen yazılar değil: ' + yeniAday[1].id + ' ' + yeniAday[2].id);
  idx = idx.replace(reM, function () { return mm[1] + mansetOf(yeniAday) + mm[3] + yanOf(yeniAday) + mm[5]; });
  var kart = function (y) { return '<article class="haber"><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p>' + ara(y) + '</article>'; };
  var sonraki = eskiAday[3];
  var ref = '<article class="haber"><h3><a href="' + link(sonraki) + '">';
  var iL = idx.indexOf('id="haber-listesi"'); var iR = idx.indexOf(ref, iL);
  if (iL < 0 || iR < 0 || idx.indexOf(ref, iR + 1) >= 0) throw new Error('index akış referansı');
  /* eski 2. ve 3. sıra (eski yan haberler) akışa, yeni önce gelecek şekilde */
  idx = idx.slice(0, iR) + kart(eskiAday[1]) + kart(eskiAday[2]) + idx.slice(iR);
  idx = statikSurum(idx);
  setV('/index.html', idx);

  /* 5. kategori ve konu */
  var kartKonu = function (y, etiketli) { return '<article class="haber"><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p>' + (etiketli ? ara(y) : '<p class="ara">' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p>') + '</article>'; };
  recs.forEach(function (r) {
    var Y = r.Y;
    var katKey = '/kategori/' + Y.kategori + '.html';
    var kh = V[katKey].s;
    var kRef = '<div class="haber-izgara" id="kat-liste" aria-live="polite">';
    var kA = kh.indexOf(kRef); if (kA < 0 || kh.indexOf(kRef, kA + 1) >= 0) throw new Error('kategori sayfası ' + Y.kategori);
    var etk = kh.slice(kA + kRef.length).indexOf('<span class="etiket">') >= 0 && kh.slice(kA + kRef.length).indexOf('<span class="etiket">') < 700;
    kh = kh.slice(0, kA + kRef.length) + kartKonu(Y, etk) + kh.slice(kA + kRef.length);
    kh = statikSurum(kh);
    setV(katKey, kh);
  });
  var sonGel = function (y) { return '<h2>Son gelişme (' + esc(tarih(y.tarih)) + ')</h2><p><a href="' + link(y) + '"><b>' + esc(y.baslik) + '</b></a></p><p>' + esc(y.ozet) + '</p>'; };
  recs.forEach(function (r) {
    var Y = r.Y, O = r.O;
    (O._konular || []).forEach(function (kn) {
      var key = '/konu/' + kn + '.html'; var h = V[key].s;
      var re = /<h2>Son gelişme \([^)]*\)<\/h2><p><a href="\/yazi\/[^"]+"><b>[^<]*<\/b><\/a><\/p><p>[^<]*<\/p>/;
      var m = h.match(re); if (!m || m[0].length > 2500) throw new Error('konu son gelişme ' + kn);
      h = h.replace(re, sonGel(Y));
      var re2 = /<h2>Bu konudaki bütün yazılar \((\d+)\)<\/h2><div class="haber-izgara diger">/;
      var m2 = h.match(re2); if (!m2) throw new Error('konu liste ' + kn);
      var etk2 = h.indexOf('<span class="etiket">', h.indexOf(m2[0])) >= 0;
      h = h.replace(re2, function () { return '<h2>Bu konudaki bütün yazılar (' + (+m2[1] + 1) + ')</h2><div class="haber-izgara diger">' + kartKonu(Y, etk2); });
      h = statikSurum(h);
      setV(key, h);
    });
  });

  /* 6. rss: dört madde gündem maddesinin hemen ardına */
  var Y0 = recs[0].Y;
  var gunEn = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d(Y0.tarih).getDay()];
  var ayEn = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+Y0.tarih.split('-')[1] - 1];
  var rfc = gunEn + ', ' + Y0.tarih.split('-')[2] + ' ' + ayEn + ' ' + Y0.tarih.split('-')[0] + ' 00:00:00 +0300';
  var xe = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&apos;').replace(/"/g, '&quot;'); };
  var rss = V['/haber/rss.xml'].s;
  rss = rx1(rss, /<lastBuildDate>[^<]*<\/lastBuildDate>/, '<lastBuildDate>' + rfc + '</lastBuildDate>', 'rss lbd');
  var items = recs.map(function (r) {
    var Y = r.Y; var url = SITE + '/yazi/' + Y.id + '.html';
    return '<item><title>' + xe(Y.baslik) + '</title><link>' + url + '</link><guid isPermaLink="true">' + url + '</guid><pubDate>' + rfc + '</pubDate><category>' + xe(katAd(Y)) + '</category><dc:creator>Çukurova Defteri</dc:creator><description>' + xe(Y.ozet) + '</description></item>\n';
  }).join('');
  var agendaUrl = SITE + '/yazi/' + agendaId + '.html';
  var iAgItem = rss.indexOf('<item>');
  if (iAgItem < 0) throw new Error('rss item');
  var iAgEnd = rss.indexOf('</item>', iAgItem);
  if (iAgEnd < 0 || rss.indexOf(agendaUrl, iAgItem) < 0 || rss.indexOf(agendaUrl, iAgItem) > iAgEnd) throw new Error('rss ilk madde gundem degil');
  rss = rss.slice(0, iAgEnd + 7) + '\n' + items + rss.slice(iAgEnd + 7);
  setV('/haber/rss.xml', rss);

  /* 7. llms.txt */
  var ll = V['/llms.txt'].s;
  var mL = ll.match(/Son güncelleme: [0-9-]+\. Toplam (\d+) yazı\./); if (!mL) throw new Error('llms sayaç');
  ll = ll.replace(mL[0], function () { return 'Son güncelleme: ' + TODAY + '. Toplam ' + (eskiAdet + recs.length) + ' yazı.'; });
  var llLines = recs.map(function (r) { return '- [' + r.Y.baslik + '](' + SITE + '/yazi/' + r.Y.id + '.html): ' + r.Y.ozet + '\n'; }).join('');
  /* gündem satırının altına ekle (ilk son yazı gündem olmalı) */
  var llHead = '## Son yazılar\n\n';
  var iLL = ll.indexOf(llHead); if (iLL < 0) throw new Error('llms son');
  var rest = ll.slice(iLL + llHead.length);
  var iN = rest.indexOf('\n');
  if (iN < 0 || rest.indexOf(agendaId) < 0 || rest.indexOf(agendaId) > iN + 400) throw new Error('llms ilk satir gundem degil');
  ll = ll.slice(0, iLL + llHead.length) + rest.slice(0, iN + 1) + llLines + rest.slice(iN + 1);
  setV('/llms.txt', ll);

  /* 8. sitemap.xml ve yazilar-sitemap.txt: dört URL gündemin hemen altına */
  var sm = V['/sitemap.xml'].s;
  var yt = V['/haber/yazilar-sitemap.txt'].s;
  var agendaLoc = SITE + '/yazi/' + agendaId + '.html';
  var anchorSm = '<url><loc>' + agendaLoc + '</loc><lastmod>2026-12-04</lastmod></url>';
  if (sm.split(anchorSm).length !== 2) throw new Error('sitemap gundem cipa');
  var newSm = recs.map(function (r) { return '<url><loc>' + SITE + '/yazi/' + r.Y.id + '.html</loc><lastmod>2026-12-04</lastmod></url>'; }).join('\n');
  sm = sm.replace(anchorSm, anchorSm + '\n' + newSm);
  recs.forEach(function (r) { if (sm.split(SITE + '/yazi/' + r.Y.id + '.html').length !== 2) throw new Error('sitemap url ' + r.Y.id); });
  setV('/sitemap.xml', sm);
  if (yt.split(agendaLoc).length !== 2) throw new Error('yazilar-sitemap gundem cipa');
  var newYt = recs.map(function (r) { return SITE + '/yazi/' + r.Y.id + '.html'; }).join('\n');
  yt = yt.replace(agendaLoc, agendaLoc + '\n' + newYt);
  setV('/haber/yazilar-sitemap.txt', yt);

  var kelimeToplam = recs.reduce(function (n, r) { return n + r.Y.govde.join(' ').split(/\s+/).length; }, 0);
  return {
    changed: Object.keys(changed).filter(function (k) { return added.indexOf(k) < 0; }).sort(),
    added: added.slice().sort(),
    adet: eskiAdet + recs.length,
    kelime: kelimeToplam,
    ids: recs.map(function (r) { return r.Y.id; })
  };
}

    return applyCoklu; })();
  const kayitlar=[{"id":"2026-12-04-narenciye-meclis-arastirma-onerisi","tur":"haber","tarih":"2026-12-04","yer":"Ankara","etiket":"Destekler ve Mevzuat","kategori":"destekler-ve-mevzuat","baslik":"Narenciye üreticileri Meclis'te destek ve pazar istedi, araştırma önerisi reddedildi","seoBaslik":"Narenciye üreticileri için Meclis araştırma önerisi reddedildi","ozet":"TBMM Genel Kurulu 3 Aralık'ta YENİ Parti'nin narenciye üreticilerinin sorunlarının araştırılması önerisini reddetti. Bilici DFİF desteğinin yüzde 10'a çıkarılmasını ve yeni pazarların açılmasını, Kılıç kilogram başına en az 5 lira fark desteğini ve borç ertelemesini istedi. Bu rakamların bir kısmı milletvekillerinin konuşmasından alındı, resmi istatistikle karşılaştırmadığımız yerleri belirttik.","govde":["TBMM Genel Kurulu 3 Aralık'ta, Adana başta olmak üzere narenciye üreticilerinin ekonomik sorunlarının, maliyetlerin ve ihracat-pazarlama sıkıntılarının araştırılmasını isteyen YENİ Parti grup önerisini görüştü ve reddetti. BirGün'ün ANKA'ya dayandırdığı habere göre öneri AK Parti ve MHP oylarıyla düştü. Önerinin kendisi bir soruşturma ya da destek kararı değil, Meclis'in konuyu araştırmasını isteyen bir usul adımıydı. Bu adım da kabul görmedi.","Öneriyi anlatan YENİ Parti Adana Milletvekili Bilal Bilici'nin Genel Kurul konuşmasının tam metni TBMM kaydında duruyor. Bilici, Adana'nın Türkiye narenciye üretiminin yüzde 40'ını karşıladığını, limon ve mandalinanın dalında 1-2 liraya bile alıcı bulamadığını söyledi. Üreticinin talebini dört başlıkta topladı: Destekleme ve Fiyat İstikrar Fonu (DFİF) desteği yüzde 5'ten yüzde 10'a çıksın, portakal ile greyfurt da kapsama girsin, destek altı-sekiz ay yerine bir-iki ay içinde mahsup edilsin veya nakit ödensin, Güney Kore, Tayvan, ABD ile Çin pazarlarının önündeki engeller kalksın. Karantina ve devletler arası protokoller de yapılsın. Bir de Japonya'nın portakala uyguladığını söylediği yüzde 32'lik verginin düşürülmesini istedi. Bu paylar, fiyatlar ve vergi oranı milletvekilinin konuşmasından alındı, resmi bir üretim veya tarife tablosuyla burada karşılaştırmadık.","Bilici konuşmasında başka rakamlar da verdi. Adana özelinde son bir yılda buğday üretiminin yüzde 33, limonun yüzde 44, soya ve ayçiçeğinin yüzde 21 azaldığını, Çin'in ekimde Rusya'ya 18-20 milyon dolarlık mandalina sattığını ve bir ayda satışı dört katına çıkardığını, Mısır'ın Güney Kore'ye narenciye ihracatına başladığını söyledi. Pamuk, soya, mısır ve buğday için sıraladığı uzun dönem üretim ve ithalat rakamlarını da aynı şekilde vekilin iddiası olarak kaydediyoruz. Konuşmanın politikaya yönelttiği eleştiri, plansız üretim ve geciken destek-pazar açılımı üzerinde.","CHP Tekirdağ Milletvekili İlhami Özcan Aygun öneriyi destekledi. Haberler.com'un aktardığına göre Aygun, geçen yıl donun ardından Ticaret Bakanlığı'nın ihracata engel koyduğunu söyledi, Adana, Hatay ve Mersin'le birlikte Ege'de de narenciyenin ağaçta kaldığını belirtti. Kilo başına destek istedi. Maliyet örneği olarak da şunu kullandı: \"1 litre mazot tam 100 kilo limon alıyor.\"","Yeni Yol Antalya Milletvekili Şerafettin Kılıç aynı gün ayrı bir konuşma yaptı, metin TBMM kaydında duruyor. Kılıç, bakanlık verisine dayanarak 12,5 milyon kişinin doğrudan veya dolaylı narenciyeden geçindiğini, TÜİK'e göre bu yıl portakal üretiminin yüzde 76, limon üretiminin yüzde 65 arttığını söyledi. Adana'da kilosu 8-10 liraya mal olan limona 1 lira veren alıcı bulunamadığını, Antalya'da limona dalında 3-4, portakala 5-10 lira fiyat biçildiğini, işçi yevmiyelerinin 2 bin lirayı aştığını ifade etti. Bu üretim, maliyet ve yevmiye rakamları da vekilin konuşmasından alındı, resmi istatistikle burada doğrulamadık.","Konuşmadaki iki girdi rakamı ise eldeki TZOB verisiyle örtüşüyor. Kılıç mazotun bir yılda yüzde 47,5 zamlandığını söyledi. TZOB'un 1 Aralık'ta yayımladığı kasım raporunda mazotun yıllık artışı yüzde 47,5. Gübrede \"yüzde 56'ya varan\" zamdan bahsetti. Aynı raporda amonyum nitratın yıllık artışı yüzde 55,9, DAP'ın yüzde 40, ürenin yüzde 17. Kılıç'ın aktardığı kasım tablosu da yakın: üreticide 6,80 lira olan limon markette 42 lira. TZOB 27 Kasım fiyatlarıyla üreticide 6,80, markette 41,99 lira yazmış, fark yüzde 517,5. Yani tarla-market makası vekilin sözüne değil, birliğin derlemesine dayanarak da okunabiliyor.","Kılıç'ın talepleri kilogram başına en az 5 lira fark desteği, borçların faizsiz ertelenmesi, şoförlerde D tipi vize sorununun çözülmesi, ihracatçıya navlun ve sigorta desteği. DFİF de devreye alınsın istiyor. Gerekçesini de ihracat tarafına bağladı: Karadeniz'deki savaş riski, yüksek navlun ve sigorta. Avrupa'ya giden tırların vize ve kalış süresi yüzünden sınırda beklediğini söyledi. Bulgaristan'ın tanıdığı geçici kolaylığın kasım sonunda bittiğini söyledi. Kumluca'da nar bahçelerinin söküldüğünü, narenciyede aynı tehlikenin göründüğünü de ekledi.","Hükümetin kamuoyuna yansıyan yöntemi kamu alımı. Ticaret Bakanı Ömer Bolat kasım başında Plan ve Bütçe Komisyonu'nda, üreticinin elindeki fazla ürünün Milli Savunma, İçişleri, Milli Eğitim gibi bakanlıkların kurumlarına aldırıldığını, geçen dönemde elma, narenciye, portakal, patates ve soğanda bunu yaptıklarını söylemişti. Bu sezon narenciyede kamu kurumlarının ne kadar ürün aldığına dair açıklanmış bir rakam bulamadık. Limon ve mandalinaya ton başına 2 bin 500 lira ihracat desteği 24 Kasım'da duyurulmuş, uygulama esasları o gün henüz yoktu. Rusya geçiş belgesi kotası ve Karadeniz'deki gemi krizini de ayrı yazılarda işlemiştik. Kasım ihracatındaki düşüşü yaş meyve sebze yazısında, bugünkü özeti tarım gündemi yazısında topladık."],"kaynaklar":[{"ad":"TBMM, YENİ Parti Grubu adına Bilal Bilici Genel Kurul konuşması, 5. Yasama Yılı 25. Birleşim (3 Aralık 2026)","url":"https://www.tbmm.gov.tr/milletvekili/UyeGenelKurulKonusmalariDetay?eid=150731"},{"ad":"TBMM, Şerafettin Kılıç Genel Kurul konuşması (3 Aralık 2026)","url":"https://www.tbmm.gov.tr/milletvekili/UyeGenelKurulKonusmalariDetay?eid=150732"},{"ad":"Haberler.com (TBMM), Narenciye üreticilerinin sorunlarını araştıran YENİ Parti önerisi TBMM'de reddedildi (3 Aralık 2026)","url":"https://www.haberler.com/guncel/narenciye-ureticilerinin-sorunlarini-arastiran-20489044-haberi/"},{"ad":"BirGün (ANKA), YENİ Partili Bilici'nin önerisi AKP ve MHP oylarıyla reddedildi (3 Aralık 2026)","url":"https://www.birgun.net/haber/yeni-partili-bilici-narenciye-ureticisi-icin-destek-yuzde-10a-cikarilsin-dedi-akp-ve-mhp-oylariyla-reddedildi-750016"},{"ad":"Vekilpedia, Kılıç: Narenciye üreticilerine en az 5 lira fark desteği verilmeli ve borçları ertelenmeli (3 Aralık 2026)","url":"https://vekilpedia.com/haber/kilic-narenciye-ureticilerine-en-az-5-lira-fark-destegi-verilmeli-ve-borclari-ertelenmeli"},{"ad":"Sabah, Üreticinin elindeki ürünü kamu alacak (6 Kasım 2026)","url":"https://www.sabah.com.tr/ekonomi/ureticinin-elindeki-urunu-kamu-alacak-7695832"},{"ad":"Çukurova Defteri, TZOB kasım raporu: limon tarlada 6,80, markette 41,99 lira (1 Aralık 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-12-01-tzob-kasim-limon-fiyat-farki-mazot.html"},{"ad":"Çukurova Defteri, Limon ve mandalina ihracatına ton başına 2 bin 500 lira destek (24 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-24-narenciye-ihracat-destegi-2500.html"},{"ad":"Çukurova Defteri, Rusya geçiş belgesi kotası doldu (29 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-29-rusya-gecis-belgesi-kotasi-narenciye-sinirda.html"},{"ad":"Çukurova Defteri, Karadeniz'de gemi krizi: Adana'da mandalina dalda 1-2 liraya düştü (19 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-19-narenciye-karadeniz-ihracat-dalda.html"}],"_tpl":"2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","_ilgili":["2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","2026-12-01-tzob-kasim-limon-fiyat-farki-mazot","2026-11-27-narenciye-dalda-kaldi"],"_diger":["2026-12-04-tim-yas-meyve-sebze-ihracat-kasim","2026-11-24-narenciye-ihracat-destegi-2500","2026-11-29-rusya-gecis-belgesi-kotasi-narenciye-sinirda"],"_konuBag":"<a href=\"/konu/narenciye.html\">Narenciye: bu konudaki bütün yazılar</a><br><a href=\"/konu/tarimsal-destek-odemeleri.html\">Tarımsal destek ödemeleri: bu konudaki bütün yazılar</a>","_ilgiliKonu":"<a href=\"/konu/narenciye.html\">Narenciye fiyatı, ihracat ve üreticinin son durumu</a> · <a href=\"/konu/tarimsal-destek-odemeleri.html\">Tarımsal destek ödemeleri 2026</a> · <a href=\"/kategori/destekler-ve-mevzuat.html\">Bölüm: Destekler ve Mevzuat</a>","_kisa":"Meclis narenciye üreticileri için araştırma önerisini reddetti. Bilici DFİF ve yeni pazar, Kılıç kilo başına en az 5 lira fark desteği istedi.","_konular":["narenciye","tarimsal-destek-odemeleri"]},{"id":"2026-12-04-tim-yas-meyve-sebze-ihracat-kasim","tur":"haber","tarih":"2026-12-04","yer":"Türkiye","etiket":"Sorunlar","kategori":"sorunlar","baslik":"Yaş meyve sebze ihracatı kasımda yüzde 30,7 düştü, son 12 ayda yüzde 29,1 arttı","seoBaslik":"Yaş meyve sebze ihracatı kasımda yüzde 30,7 düştü","ozet":"TİM verisine göre yaş meyve ve sebze ihracatı kasımda 358,7 milyon dolara inerek yüzde 30,7 geriledi. Aynı sektörün son 12 aylık ihracatı ise yüzde 29,1 artışla 4,43 milyar dolar. Antalya Ticaret Borsası, Türkiye genelindeki düşüşe karşılık kentte kasım ihracatının yüzde 3,1 arttığını duyurdu. TİM tablosunda narenciye ayrı bir satır değil.","govde":["Türkiye İhracatçılar Meclisi'nin 3 Aralık'ta açıkladığı kasım verilerine göre yaş meyve ve sebze ihracatı geçen yılın aynı ayındaki 517,955 milyon dolardan 358,708 milyon dolara indi. Düşüş yüzde 30,7. Anadolu Ajansı'nın yayımladığı TİM sektör tablosunda bu, kasımda ihracatı en çok gerileyen beş sektörden ikincisi. Listenin başında yüzde 35,2 ile mücevher var. Sektörün kasım ihracatı genel toplamın yüzde 1,5'i.","Aynı tablonun öbür sütunu ise farklı bir resim çiziyor. Son 12 aylık yaş meyve ve sebze ihracatı 3,431 milyar dolardan 4,429 milyar dolara, yani yüzde 29,1 artmış. Pay yine yüzde 1,5. Kasım tek başına sert düşmüş, yıllık çevrim henüz eksiye dönmemiş. TİM tablosunda narenciye ayrı bir satır olmadığı için bu düşüşün ne kadarının narenciyeden, ne kadarının başka yaş meyve ve sebzeden geldiğini söyleyemiyoruz.","Tarım grubunun bütünü kasımda yüzde 1,9 artışla 3,327 milyar dolar. Bitkisel ürünler yüzde 1,8 artışla 2,274 milyar dolar. Aynı ay meyve sebze mamulleri yüzde 12,3 artışla 237,803 milyon dolara, kuru meyve yüzde 12,9 artışla 181,102 milyon dolara, fındık yüzde 50,5 artışla 291,459 milyon dolara çıktı. Yani işlenmiş ve kuru üründe kasım yükselişte, taze üründe değil. Hububat, bakliyat ve yağlı tohumlar yüzde 3 artışla 1,062 milyar dolar oldu.","Türkiye'nin mal ihracatı kasımda yüzde 9,1 artarak 24,562 milyar dolara çıktı ve kasım ayı rekoru kırıldı. 11 aylık ihracat 261,4 milyar, son 12 ay 287,7 milyar dolar. TİM Başkanı Mustafa Gültepe, kasımda 18 sektörün ihracatının arttığını, sekizinin düştüğünü, oran olarak en çok düşen sektörlerin mücevher ile yaş meyve ve sebze olduğunu, ardından hazır giyim, süs bitkileri ve otomotivin geldiğini söyledi. Gültepe ayrıca 12 aylık çevrimde miktarın yüzde 0,9 ekside, 150,8 milyon tonda kaldığını, kasımda parite yüzünden 495 milyon dolarlık kayıp yaşandığını, birim ihracat değerinin 1,62 dolar olduğunu belirtti.","Ticaret Bakanı Ömer Bolat rekoru açıklarken Karadeniz'de gemilerin batırıldığını ve deniz yoluyla ticaretin neredeyse dört beş aydır durduğunu hatırlattı. Bu cümle, yaş meyve ve sebzenin kasım düşüşünü tek başına açıklamıyor, ama Çukurova narenciyesinin Rusya ve Karadeniz hattındaki sıkışmasıyla aynı döneme denk düşüyor. Geçiş belgesi kotası ve gemi krizini daha önce yazmıştık.","Antalya tablosu Türkiye ortalamasından ayrılıyor. Antalya Ticaret Borsası ve Antalya Tarım Konseyi Başkanı Ali Çandır, TİM verisine dayanarak kasımda Türkiye'de yüzde 30,7 gerileyen yaş meyve ve sebze ihracatının Antalya'da yüzde 3,1 artarak 68 milyon dolara çıktığını duyurdu. Çandır, Türkiye'nin bu sektördeki kasım ihracatının yüzde 19'unun Antalya'dan geldiğini, 11 ayda kentin yaş meyve ve sebze ihracatının yüzde 21,6 artışla 732,1 milyon dolara yükseldiğini, 11 aylık payın yüzde 19,2 olduğunu söyledi. Bu rakamlar Çandır'ın TİM verisinden yaptığı kesite dayanıyor.","Meclis'te 3 Aralık'ta konuşan milletvekilleri düşen ihracat ve dalda kalan ürün için DFİF, kilo başına fark desteği ve yeni pazar istedi. Araştırma önerisi reddedildi. Limon ve mandalinaya ton başına 2 bin 500 lira ihracat desteği 24 Kasım'da açıklanmış, uygulama esasları o gün henüz yoktu. Kasımın tek aylık düşüşü yıllık çevrimin hala artıda olmasını değiştirmiyor. Antalya genelden ayrışıyor, narenciye ise TİM tablosunda görünmüyor. Destek tartışması bu yüzden ürüne, aya ve pazara göre ayrı okunmalı. Bugünkü tarım gündemi yazısında bu rakamların kısa özetini de verdik."],"kaynaklar":[{"ad":"Türkiye İhracatçılar Meclisi, Türkiye'nin Kasım Ayı İhracatı 24,6 Milyar Dolar Oldu (3 Aralık 2026)","url":"https://tim.org.tr/tr/turkiyenin-kasim-ayi-ihracati-24-6-milyar-dolar-oldu"},{"ad":"Anadolu Ajansı, TİM kasım sektör tablosu: Otomotiv endüstrisi kasımda 3,4 milyar dolarlık ihracatla ilk sırada yer aldı (3 Aralık 2026)","url":"https://www.aa.com.tr/tr/ekonomi/otomotiv-endustrisi-kasimda-3-4-milyar-dolarlik-ihracatla-ilk-sirada-yer-aldi/4146607"},{"ad":"ANKA (Haberler.com), Ticaret Bakanı Bolat, kasım ihracat rekorunun 24,6 milyar dolar olduğunu açıkladı (3 Aralık 2026)","url":"https://www.haberler.com/ekonomi/ticaret-bakani-bolat-kasim-ihracat-rekorunun-24-6-20487378-haberi/"},{"ad":"DHA, Antalya'nın ihracatı 2 milyar doları aştı, yüzde 57'si tarımdan (Ali Çandır, TİM verisi, 3 Aralık 2026 civarı)","url":"https://www.dha.com.tr/yerel-haberler/antalya/antalyanin-ihracati-2-milyar-dolari-asti-yuzd-2993585"},{"ad":"Çukurova Defteri, 4 Aralık tarım gündemi (3 Aralık Meclis ve TİM özeti)","url":"https://www.cukurovadefteri.com/yazi/2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat.html"},{"ad":"Çukurova Defteri, Rusya geçiş belgesi kotası doldu (29 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-29-rusya-gecis-belgesi-kotasi-narenciye-sinirda.html"},{"ad":"Çukurova Defteri, Limon ve mandalina ihracatına ton başına 2 bin 500 lira destek (24 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-24-narenciye-ihracat-destegi-2500.html"}],"_tpl":"2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","_ilgili":["2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","2026-11-29-rusya-gecis-belgesi-kotasi-narenciye-sinirda","2026-11-24-narenciye-ihracat-destegi-2500"],"_diger":["2026-12-04-narenciye-meclis-arastirma-onerisi","2026-11-19-narenciye-karadeniz-ihracat-dalda","2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi"],"_konuBag":"<a href=\"/konu/narenciye.html\">Narenciye: bu konudaki bütün yazılar</a>","_ilgiliKonu":"<a href=\"/konu/narenciye.html\">Narenciye fiyatı, ihracat ve üreticinin son durumu</a> · <a href=\"/kategori/sorunlar.html\">Bölüm: Sorunlar</a>","_kisa":"TİM verisine göre yaş meyve ve sebze ihracatı kasımda yüzde 30,7 düştü, son 12 ayda yüzde 29,1 arttı. Antalya'da kasım ihracatı yüzde 3,1 yükseldi.","_konular":["narenciye"]},{"id":"2026-12-04-rusya-bugday-ihracat-turkiye-ithalat","tur":"haber","tarih":"2026-12-04","yer":"Türkiye ve Rusya","etiket":"Dünyadan","kategori":"dunyadan","baslik":"Rusya'nın buğday ihracatı tahmini 34,4 milyon tona indi, Türkiye'nin buğday ithalatı da keskin düştü","seoBaslik":"Rusya buğday ihracatı 34,4 milyon ton, Türkiye ithalatı düştü","ozet":"SovEcon, Rusya'nın 2026/27 buğday ihracatı tahminini 34,4 milyon tona indirdi. AgraMarket'in TÜİK ve USDA'ya dayandırdığı nota göre Türkiye'nin ağustos-ekim buğday ithalatı 1,3 milyon tondan 325 bin tona geriledi. TMO ithal ekmeklik buğdayı tonu 18.500 liradan satışa çıkardı.","govde":["Rus tarım piyasası danışmanlık kuruluşu SovEcon, 2 Aralık'ta Rusya'nın 2026/27 sezonu (temmuz-haziran) buğday ihracatı tahminini 1,6 milyon ton daha keserek 34,4 milyon tona indirdi. Kuruluş buna 2021/22'den beri en düşük düzey diyor. Toplam tahıl ihracatı tahmini de bir önceki aya göre 43,6 milyon tondan 42 milyon tona çekildi. Biz 25 Kasım'da SovEcon'un 12 Kasım tarihli 36 milyon tonluk tahminini yazmıştık. Üç haftada bir 1,6 milyon ton daha indi.","Gerekçe Karadeniz ve Azak'taki taşımanın sezon sonuna kadar düzelmeyeceği varsayımı. SovEcon'a göre bu bölgedeki Rus limanlarından son dönemde ayda yalnızca 0,2-0,4 milyon ton tahıl çıkıyor, normalde yoğun dönemde bu rakam 5-6 milyon tona kadar çıkıyordu. Sevkiyat kuzeybatı ve Hazar limanlarına kaydırıldı ama kış bunu da kısacak: kuruluş aralıkta Ust-Luga ve Vysotsk civarında, Hazar'ın kuzeyinde buz bekliyor ve kuzeybatı limanlarından tahıl sevkiyatının kış boyunca yüzde 20-25, Hazar'dan yüzde 40-50 azalabileceğini öngörüyor. Reuters'in aktardığına göre Rusya ihracatını Baltık'a kaydırmış, ekimde Baltık ve Arktik terminallerinden sevkiyat yüzde 800 artışla 1,72 milyon tona çıkmış, Karadeniz'den yüzde 94 düşüşle 339 bin tona inmişti.","SovEcon'un Rusya-Ukrayna toplam buğday ihracatı tahmini de 2,9 milyon ton kesilerek 47,5 milyon tona indi. Kuruluş, temmuz-ekim döneminde Rusya'nın 10 milyon ton (geçen yıl 16,7 milyon), Ukrayna'nın 3,7 milyon ton (geçen yıl 6,2 milyon) buğday ihraç ettiğini belirtiyor. SovEcon Başkanı Andrey Sizov, ithalatçıların Karadeniz'de taşımanın toparlanacağı beklentisiyle daha ucuz buğday beklediğini, bu sezon deniz yoluyla ticaretin düzelme şansının zayıf olduğunu, alıcıların piyasaya toplu dönüşünün fiyatı sert yükseltebileceğini söyledi. Bu rakamlar ve sözler SovEcon'un 2 Aralık açıklamasından, Interfax, Agroinvestor ve Agroexpert aktarımından alındı.","Türkiye tarafında tablo farklı görünüyor. AgraMarket'in 3 Aralık tarihli, GrainBoard, TÜİK ve USDA verilerine dayandırdığı notuna göre Türkiye ağustos-ekim döneminde bütün kaynaklardan 325 bin ton buğday ithal etti, geçen yıl aynı üç ayda bu rakam 1,3 milyon tondu. Rusya'dan gelen miktar geçen yılın 1,24 milyon tonundan 114 bin tona indi: ağustosta 4 bin, eylülde 42 bin, ekimde 68 bin ton. Not, Rusya'nın o üç ayda toplam ihracatının 16,2 milyon tondan 7,5 milyon tona düştüğünü, kalanın Baltık veya kara yoluyla, Türkiye'ye uzun bir yoldan gittiğini yazıyor. Diğer menşelerden gelen buğday 75 bin tondan 211 bin tona çıkmış, yani kaybın ancak bir kısmı başka ülkelerden karşılanmış.","AgraMarket bunu rekor hasada ve TMO'nun stok satışına bağlıyor. Notun aktardığı USDA tahminine göre Türkiye'nin 2026/27 buğday üretimi 23,5 milyon ton (geçen yıl 16,8 milyon), tüketimi 18,75 milyon ton. USDA bu rakamlara rağmen sezon boyunca 3,5 milyon ton ithalat bekliyor. Ekim sonuna kadar yaklaşık 1 milyon ton gelmiş. Aynı not, 2024'te hasadı korumak için getirilen ithalat yasağı döneminde bile temmuz-ekim arasında 1,13 milyon ton buğday girdiğini, bu yıl aynı aralığın 512 bin ton olduğunu belirtiyor.","ABD Tarım Bakanlığı Ankara ofisinin 23 Ekim tarihli tahıl ve yem güncellemesi raporundaki tablo biraz daha erken ve biraz farklı. Ofis üretimi rekor 23 milyon ton, 2026/27 ithalatını 2,8 milyon ton olarak yazmıştı (haziran raporundaki 4,5 milyon tonluk tahmin aşağı çekilmişti). 2025/26 ithalatı 6,32 milyon tondu. Rapora göre TMO stokları rekor hasadın ardından 10 milyon tonu aştı, eylülde Dahilde İşleme Rejimi'ndeki un ve makarna ihracatçılarına stoktan satış başladı, ekimde TÜRİB üzerinden bütün alıcılara 5,5 milyon tonluk açık satış duyuruldu. Ağustos 2026'dan itibaren ithal buğdayda bazı fungal hastalıklara sıfır tolerans da devreye girdi. Bu iki USDA kaynağı farklı tarihlerde yayımlanmış tahminler, aradaki farkı burada kapatmaya çalışmıyoruz.","TMO'nun güncel satışı da bu tabloya uyuyor. İzmir Ticaret Borsası'nın 1 Aralık tarihli duyurusuna göre kurum, stoklarındaki ithal ekmeklik buğdayı tonu 18.500 liradan (KDV ve manipülasyon ücreti hariç) satışa çıkardı. Satış 1 Aralık'tan itibaren peşin veya peşin fiyatına kredi kartına tek çekim, hinterlant uygulaması yok. Talep 1-7 Aralık saat 17.00'ye kadar TMO'nun ELASP platformundan toplanıyor, para yatırma 9-23 Aralık'ta, son teslim 31 Aralık'ta. Başvuruda 15 Kasım 2026 ve sonrası tarihli onaylı faaliyet belgesi, 2025 yılı fiili tüketim belgesi, aynı yıla ait elektrik sarfiyatı ve kurulu kapasite raporu isteniyor. Satış fiili tüketim esasına göre yapılacak. TMO'nun aralıkta yaklaşık 4 milyon tonluk genel hububat satışını 30 Kasım'daki haberimizde yazmıştık. Bugünkü tarım gündemi yazısında da bu başlıkların özetini verdik."],"kaynaklar":[{"ad":"Agroexpert (SovEcon açıklaması), SovEcon cuts forecast for Russian wheat exports by 1.6 million tonnes in the 2026/27 season (2 Aralık 2026)","url":"https://agroexpert.press/en/news-en/sovecon-lowered-its-forecast-for-wheat-exports-from-the-russian-federation-by-1-6-million-tonnes-in-the-2026-27-season/"},{"ad":"Interfax, SovEcon Rusya'nın buğday ihracatı tahminini 1,6 milyon ton keserek 34,4 milyon tona indirdi (2 Aralık 2026)","url":"https://www.interfax.ru/business/1132873"},{"ad":"Agroinvestor, SovEcon buğday ihracatı tahminini düşürdü (2 Aralık 2026)","url":"https://www.agroinvestor.ru/analytics/news/46918-sovekon-ponizil-prognoz-eksporta-pshenitsy/"},{"ad":"Maritime Professional (Reuters), Winter weather may cut Russian grain exports via Baltic ports by a quarter, Sovecon says (2 Aralık 2026)","url":"https://logistics.maritimeprofessional.com/transport-infrastructure/2026/12/02/winter-weather-may-cut-russian-grain-exports-via-baltic-ports-by-a-quarter-sovecon-says"},{"ad":"AgraMarket, Turkey does without the Russian wheat the war took away (3 Aralık 2026)","url":"https://www.agramarket.fr/notes/turkey-does-without-russian-wheat"},{"ad":"ABD Tarım Bakanlığı Ankara Ofisi, Grain and Feed Update, TU2026-0026 (23 Ekim 2026)","url":"https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Grain+and+Feed+Update_Ankara_Turkiye_TU2026-0026.pdf"},{"ad":"World Grain, Turkey’s wheat imports forecast to drop sharply (FAS Ankara raporu)","url":"https://www.world-grain.com/articles/23389-turkeys-wheat-imports-forecast-to-drop-sharply"},{"ad":"İzmir Ticaret Borsası, İthal Ekmeklik Buğday Satışı - TMO (1 Aralık 2026)","url":"https://itb.org.tr/duyuru-arsivi/ithal-ekmeklik-bugday-satisi-tmo"},{"ad":"Çukurova Defteri, TMO aralıkta yaklaşık 4 milyon ton hububat satacak (30 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-30-tmo-aralik-4-milyon-ton-hububat-satisi.html"},{"ad":"Çukurova Defteri, Rusya'nın buğday ihracatı tahmini aşağı çekildi (25 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-25-dunya-rusya-bugday-ihracat-tahminleri.html"}],"_tpl":"2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","_ilgili":["2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","2026-11-30-tmo-aralik-4-milyon-ton-hububat-satisi","2026-11-25-dunya-rusya-bugday-ihracat-tahminleri"],"_diger":["2026-12-04-fao-gubre-fiyatlari-fosfat-azot","2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi","2026-11-14-bugday-mazot-alim-gucu"],"_konuBag":"<a href=\"/kategori/dunyadan.html\">Dünyadan: bu bölümdeki yazılar</a>","_ilgiliKonu":"<a href=\"/kategori/dunyadan.html\">Bölüm: Dünyadan</a> · <a href=\"/kategori/destekler-ve-mevzuat.html\">Destekler ve Mevzuat</a>","_kisa":"SovEcon Rusya'nın buğday ihracatı tahminini 34,4 milyon tona indirdi. Türkiye'nin ağustos-ekim ithalatı 325 bin tona geriledi.","_konular":[]},{"id":"2026-12-04-fao-gubre-fiyatlari-fosfat-azot","tur":"haber","tarih":"2026-12-04","yer":"Dünya","etiket":"Dünyadan","kategori":"dunyadan","baslik":"FAO: gübre fiyatları nisan 2027'ye kadar gerileyecek ama fosfat yüksek kalacak","seoBaslik":"FAO gübre fiyatları: fosfat yüksek, azot geriledi","ozet":"FAO'nun 19 Kasım tarihli Food Outlook raporuna göre gübre fiyatları nisan 2027'ye kadar yavaş yavaş gerileyecek, kriz öncesine dönmeyecek. Azotlu gübre nisandaki zirvesinden inmiş durumda, fosfat 830-850 dolarda ve yüksek kalması bekleniyor. TZOB'un kasım raporunda Türkiye'de yıllık artış amonyum nitratta yüzde 55,9, DAP'ta yüzde 40.","govde":["Birleşmiş Milletler Gıda ve Tarım Örgütü (FAO), 19 Kasım'da yayımladığı Food Outlook raporunda gübre fiyatlarının nisan 2027'ye kadar kademeli gerilemesini, fakat krizden önceki seviyeye dönmemesini bekliyor. Ecofin Agency ve Fertilizer Daily'nin rapordan aktardığına göre küresel gübre sepetinin ortalama fiyatı şubat sonrasında yükselişe geçmiş, mayısta ton başına 595 dolara çıkmış, ağustos-eylülde 520-530 dolara inmiş. Bu hala 2023 ve 2024'teki 320-360 dolarlık aralığın üzerinde.","Türlere göre tablo birbirine benzemiyor. Azotlu gübre nisan zirvesinde 699 dolara çıktıktan sonra ağustos-eylülde 380-400 dolara, yani çatışma öncesine yakın bir düzeye indi. Fosfat mayısta 833 dolara yükselmiş, ağustos-eylülde hala 830-850 dolar bandında ve 2022'den beri görülen en yüksek düzeye yakın. Potas (MOP, potasyum klorür) mayısta 355 dolardaydı, ağustos-eylülde 355-360 dolar civarında kaldı. FAO fosfatın nisana kadar yüksek seyredeceğini, potasın yatay ya da hafif yukarı gideceğini öngörüyor.","Bu ayrışmanın gerekçesi tedarik. FAO, Hürmüz Boğazı'nın 28 Şubat civarında kapanmasının azotlu gübre ihracatında merkezi bir bölgeyi vurduğunu, deniz trafiğinin haziran ortasında yeniden başlamasına rağmen lojistik kısıt ve ek taşıma maliyetinin sürdüğünü yazıyor. Haber bültenine göre 2026'da azotlu gübre üretiminin, enerji, üretim ve ticaret aksamaları yüzünden gerilemesi bekleniyor. Fosfatta hem mamul hem hammadde arzı dar, Körfez'deki lojistik zorluk da duruyor. Ürenin kış boyunca göreli olarak düşük kalması, Körfez sevkiyatının toparlanmasına bağlı. Nijerya ile Rusya'daki ek kapasite ve Çin'in ihracat kotalarıyla piyasaya sürülecek ürün de bu beklentiyi tutuyor. 2027'nin ilk çeyreğinde Avrupa ile ABD'de sezon öncesi alım bekleniyor, Brezilya ve Hindistan'da stok yenileme talebi de devreye girecek.","Riskler de raporda açık. Rusya'da azotlu gübre tesislerine veya lojistiğe yeni bir zarar, ek ihracat kısıtı ya da Körfez'de yeniden bir aksama, düşüş eğilimini bozabilir. FAO'ya göre uluslararası ticarete konu gübrenin yüzde 30'a yakını boğazdan geçiyor. Hindistan'ın fosfat stoklarının düşük, yerli üretimin ihtiyacı karşılamaya yetmemesi talebi ayakta tutabilir. Brezilya'da sıkı kredi ve ürüne göre pahalı kalan gübre, 2027-28 sezonu alımlarını erteletirse yukarı baskıyı bir ölçüde sınırlar.","FAO aynı raporda gübrenin ürüne göre alım gücünün bozulduğunu da ölçüyor. Brezilya mısırında, Avrupa Birliği buğdayında, Güneydoğu Asya pirincinde ve ABD soyasunda bakılan göstergeler 2026 ortasında uzun dönem çizgisinin altına inmiş. En zayıf düzey nisan-haziran arasında görülmüş. Kuruluş, yüksek gübre maliyetinin çiftçinin alım ve kullanım iştahını zayıflatabileceğini yazıyor. Daha sonra Brezilya mısırında ve temmuzdaki haliyle AB buğdayında bu göstergenin toparlandığı da not ediliyor.","Türkiye'de elimizdeki en yakın resmi kesit TZOB'un 1 Aralık'ta yayımladığı kasım girdi fiyatları. Rapora göre ekime göre üre yüzde 1,3, 20.20.0 kompoze yüzde 0,8, amonyum sülfat ve DAP yüzde 0,5 artmış, amonyum nitrat yüzde 1,9 ucuzlamış. Bir yıllık artış amonyum nitratta yüzde 55,9, amonyum sülfatta yüzde 51,2, kompoze gübrede yüzde 40,4, DAP'ta yüzde 40, ürede yüzde 17. DAP fosfatlı bir gübre, yani uluslararası fosfatın yüksek kalacağı tahmini, ekim öncesi DAP hesabını doğrudan ilgilendiriyor. Üre tarafındaki yumuşama ise azotlu gübredeki gerilemeyle aynı yöne bakıyor, ama bu, çiftçinin bir yılda ödediği faturanın küçüldüğü anlamına gelmiyor.","Avrupa'daki karbon sınır vergisi tartışmasını 2 Aralık'ta, AB'nin gübre değer zinciri ortaklığını 24 Kasım'da yazmıştık. FAO'nun tablosu o haberlere bir fiyat katmanı ekliyor: azotta bir miktar nefes var, fosfatta henüz yok, kriz öncesi fiyata dönüş de beklenmiyor. Bugünkü tarım gündemi yazısında bu başlığın özetini de verdik."],"kaynaklar":[{"ad":"FAO, Food Outlook: Global food commodity supplies remain generally ample, but risks are mounting (19 Kasım 2026)","url":"https://www.fao.org/newsroom/detail/fao-food-outlook--global-food-commodity-supplies-remain-generally-ample--but-risks-are-mounting/en"},{"ad":"Ecofin Agency, FAO Expects Fertilizer Prices to Ease Through April 2027 but Remain Above Pre-Crisis Levels (26 Kasım 2026)","url":"https://www.ecofinagency.com/news/2611-61185-fao-expects-fertilizer-prices-to-ease-through-april-2027-but-remain-above-pre-crisis-levels"},{"ad":"Fertilizer Daily, FAO sees fertilizer prices easing through April 2027 as phosphate stays high (1 Aralık 2026)","url":"https://www.fertilizerdaily.com/20261201-fao-fertilizer-prices-outlook-april-2027/"},{"ad":"Çukurova Defteri, Limon tarlada 6,80, markette 41,99 lira: TZOB kasım raporu (1 Aralık 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-12-01-tzob-kasim-limon-fiyat-farki-mazot.html"},{"ad":"Çukurova Defteri, Avrupa: karbon sınır vergisi genişledi, Copa-Cogeca gübre maliyetine dikkat çekti (2 Aralık 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-12-02-dunyadan-ab-cbam-gubre-copa-cogeca.html"},{"ad":"Çukurova Defteri, Avrupa Birliği gübre için çiftçiyi ve üreticiyi aynı masaya oturttu (24 Kasım 2026)","url":"https://www.cukurovadefteri.com/yazi/2026-11-24-dunya-ab-gubre-ortakligi.html"}],"_tpl":"2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","_ilgili":["2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","2026-12-01-tzob-kasim-limon-fiyat-farki-mazot","2026-12-02-dunyadan-ab-cbam-gubre-copa-cogeca"],"_diger":["2026-12-04-rusya-bugday-ihracat-turkiye-ithalat","2026-11-24-dunya-ab-gubre-ortakligi","2026-11-24-girdi-fiyati-yuzde-32-turuncgil-yuzde-58-dustu"],"_konuBag":"<a href=\"/kategori/dunyadan.html\">Dünyadan: bu bölümdeki yazılar</a>","_ilgiliKonu":"<a href=\"/kategori/dunyadan.html\">Bölüm: Dünyadan</a>","_kisa":"FAO gübre fiyatlarının nisan 2027'ye kadar gerilemesini, fosfatın yüksek kalmasını bekliyor. TZOB'da DAP yıllık yüzde 40 arttı.","_konular":[]}];
  const KORUNAN=["/robots.txt","/haber/haber-haritasi.xml","/404.html","/borsa.html","/haller.html","/haber/sablon.js","/haber/anasayfa.js","/haber/anasayfa.css","/haber/reklam.js","/cerez-bandi.js","/arsiv.html"];
  const dep0=await getDep();
  if(dep0.id!==EXPECTED_DEP) return {aborted:'canli dagitim beklenen degil', dep0:dep0.id, EXPECTED_DEP};
  const r=await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/content/v2`});
  if(typeof r!=='string') return {aborted:'icerik string degil'};
  const bnd=r.slice(2,r.indexOf('\r\n')); const parts=r.split('\r\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length};
  const p0=parts[0]; const src=p0.slice(p0.indexOf('\r\n\r\n')+4);
  const a=src.indexOf('var VARLIKLAR = '); const b=src.indexOf('\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi'};
  let e=src.lastIndexOf('};',b)+1; let V;
  try { V=JSON.parse(src.slice(a+16,e)); }
  catch (err) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err)}; }
  const tail=src.slice(b);
  if(tail.indexOf('export {')<0 || tail.indexOf('Posta')<0 || tail.indexOf('worker_default as default')<0) return {aborted:'Posta export kayboldu (kaynak kuyruk)'};
  const beforeKeys=Object.keys(V); const before={}; for(const k of beforeKeys) before[k]=JSON.stringify(V[k]);
  const korunan0={}; for(const k of KORUNAN) korunan0[k]=V[k] && V[k].s;
  const ic0=JSON.parse(V['/haber/icerik.json'].s);
  const liveSha=await sha(src);
  let res;
  try { res=applyCoklu(V,kayitlar,'2026-12-04'); }
  catch (err) { return {aborted:'uygulama hatasi', msg:String(err && err.stack || err)}; }
  const afterKeys=Object.keys(V);
  const added=afterKeys.filter(k=>!(k in before)).sort();
  const expectedAdded=res.added.slice().sort();
  if(JSON.stringify(added)!==JSON.stringify(expectedAdded) || added.length!==4) return {aborted:'eklenen anahtarlar beklenmedik', added, expectedAdded};
  const diff=afterKeys.filter(k=>k in before && before[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(diff)!==JSON.stringify(res.changed)) return {aborted:'degisen anahtarlar beklenenden farkli',diff, expected:res.changed};
  for(const k of KORUNAN) if((V[k] && V[k].s)!==korunan0[k]) return {aborted:k+' degisti'};
  const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()].join('|');
  for(const k of diff){ if(!k.endsWith('.html')) continue; if(k==='/index.html') continue; if(!(k in before)) continue; if(sig(JSON.parse(before[k]).s)!==sig(V[k].s)) return {aborted:'canonical/robots degisti '+k}; }
  const ic=JSON.parse(V['/haber/icerik.json'].s);
  if(ic.yazilar.length!==ic0.yazilar.length+4) return {aborted:'yazi adedi'};
  if(ic.yazilar[0].id!==AGENDA) return {aborted:'gundem basta degil'};
  if(JSON.stringify(ic.yazilar.slice(5))!==JSON.stringify(ic0.yazilar.slice(1))) return {aborted:'eski kayitlar degisti'};
  for(const k of Object.keys(ic0)) if(k!=='yazilar' && JSON.stringify(ic[k])!==JSON.stringify(ic0[k])) return {aborted:'icerik anahtari degisti '+k};
  const sm=V['/sitemap.xml'].s;
  if((sm.match(/<url>/g)||[]).length!==((JSON.parse(before['/sitemap.xml']).s.match(/<url>/g)||[]).length+4)) return {aborted:'sitemap url sayisi'};
  if(!sm.includes('2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi')) return {aborted:'3 Aralik sitemap kayboldu'};
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+tail;
  if(out.indexOf("fetch('/api/sorun'")<0 || out.indexOf('functions/api/sorun.js')<0 || out.indexOf('export {')<0 || out.indexOf('Posta')<0) return {aborted:'worker govdesi eksik'};
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, liveMessage:dep0.annotations&&dep0.annotations['workers/message'], created:dep0.created_on, liveSha, outSha, changed:diff, added, adet:res.adet, kelime:res.kelime, ids:res.ids, srcLen:src.length, outLen:out.length, keys:beforeKeys.length};
  if(DRY) return {dry:true,...info};
  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id};
  const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',keep_bindings:['secret_text'],annotations:{'workers/message':"Haber 4 Aralik: dort derin yazi (Meclis narenciye, TIM yas meyve, Rusya bugday, FAO gubre) ve sitemap"}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  return {ok:put.success, errors:put.errors, bindings:(set.bindings||[]).map(x=>({type:x.type,name:x.name})), compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, newMessage:d2.annotations&&d2.annotations['workers/message'], created:d2.created_on, ...info};
}