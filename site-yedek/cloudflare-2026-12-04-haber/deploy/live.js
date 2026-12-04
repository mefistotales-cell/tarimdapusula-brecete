async () => {
  const DRY=false; const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP="1338bf0a-6434-407b-8e0f-18ac82f7b80a";
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
  const applyHaber=(function(){ function applyHaber(V, Y0, TODAY) {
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
  head = rx1(head, /<meta property="article:published_time" content="[^"]*">/, '<meta property="article:published_time" content="' + Y.tarih + '">', 'pub');
  head = rx1(head, /<meta property="article:section" content="[^"]*">/, '<meta property="article:section" content="' + esc(katAd(Y)) + '">', 'sec');
  head = statikSurum(head);
  var ld = JSON.parse(tpl.slice(ldA, ldB).replace(/^<script type="application\/ld\+json">/, '').replace(/<\/script>$/, ''));
  var na = ld['@graph'][0], bc = ld['@graph'][1];
  if (na['@type'] !== 'NewsArticle' || bc['@type'] !== 'BreadcrumbList') throw new Error('ld yapısı');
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
  if (mid.indexOf(tplId) >= 0 || post.indexOf(tplId) >= 0) throw new Error('şablonda eski kimlik kaldı');
  var dk = Math.max(1, Math.round(kelime / 200));
  var gv = Y.govde.map(function (p) { return '<p>' + esc(p) + '</p>'; });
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

    return applyHaber; })();
  const Y0={"id":"2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","tur":"haber","tarih":"2026-12-04","yer":"Türkiye ve dünya","etiket":"Günün gündemi","kategori":"destekler-ve-mevzuat","baslik":"Meclis narenciye için araştırma önerisini reddetti, yaş meyve sebze ihracatı kasımda yüzde 30,7 düştü: 4 Aralık tarım gündemi","ozet":"TBMM Genel Kurulu narenciye üreticileri için verilen araştırma önerisini reddetti. TİM verisine göre kasımda yaş meyve ve sebze ihracatı yüzde 30,7 düştü. Dünyada SovEcon Rusya'nın buğday ihracat tahminini 34,4 milyon tona indirdi, FAO gübrede fosfatın yüksek kalacağını öngörüyor, TÜİK kasımda gıdada yıllık enflasyonu yüzde 31,50 buldu.","govde":["TBMM Genel Kurulu 3 Aralık'ta YENİ Parti'nin narenciye üreticilerinin sorunlarının araştırılmasını isteyen grup önerisini reddetti. Gerekçeyi anlatan Adana Milletvekili Bilal Bilici, Adana'nın Türkiye narenciye üretiminin yüzde 40'ını karşıladığını, limon ve mandalinanın dalında 1-2 liraya bile alıcı bulamadığını söyledi. Bilici'nin dört talebi var: Destekleme ve Fiyat İstikrar Fonu (DFİF) desteği yüzde 5'ten yüzde 10'a çıkarılsın, portakal ile greyfurt da kapsama girsin, destek altı sekiz ay yerine bir iki ay içinde ödensin, Güney Kore, Tayvan, ABD ve Çin pazarlarının önündeki engeller kalksın. Bu rakamlar milletvekilinin Genel Kurul konuşmasından alındı, resmî bir kaynakla karşılaştırmadık.","CHP Tekirdağ Milletvekili İlhami Özcan Aygun öneriye destek verip ihracatın desteklenmesini ve kilo başına destek ödenmesini istedi, maliyet hesabını da şöyle özetledi: \"1 litre mazot tam 100 kilo limon alıyor.\" Yeni Yol Antalya Milletvekili Şerafettin Kılıç aynı gün Genel Kurul'da kilogram başına en az 5 lira fark desteği, borç ertelemesi ve DFİF'in devreye alınmasını istedi. Kılıç'a göre Adana'da kilosu 8-10 liraya mal olan limona 1 lira veren çıkmıyor, kasımda üreticide 6,80 lira olan limon markette 42 liraya satıldı. Kılıç'ın konuşmasında geçen bu rakamları da bağımsız bir kaynakla doğrulayamadık.","Hükümetin narenciye için dile getirdiği yöntem kamu alımı. Ticaret Bakanı Ömer Bolat kasım başında TBMM Plan ve Bütçe Komisyonu'nda, üreticinin elindeki fazla ürünün Milli Savunma, İçişleri, Milli Eğitim gibi bakanlıkların kurumlarına aldırıldığını, geçen dönemde elma, narenciye, portakal, patates ve soğanda bunu yaptıklarını söyledi. Bu sezon narenciyede kamu kurumlarının ne kadar ürün aldığına dair açıklanmış bir rakam bulamadık.","Dış ticaret verisi de aynı yönü gösteriyor. TİM'in kasım rakamlarına göre Türkiye'nin mal ihracatı yüzde 9,1 artarak 24,6 milyar dolara çıktı ve kasım ayı için rekor kırıldı. İhracatı en çok düşen beş sektörden biri yüzde 30,7'yle yaş meyve ve sebze oldu ve sektörün kasım ihracatı 358,7 milyon dolara indi. Hububat, bakliyat ve yağlı tohumlar yüzde 3,05 artışla 1,06 milyar dolara, fındık yüzde 50,5 artışla 291 milyon dolara çıktı. TİM'in sektör tablosunda narenciye ayrı bir satır değil, bu yüzden düşüşün ne kadarının narenciyeden geldiğini söyleyemiyoruz. Bolat rekoru açıklarken Karadeniz'de gemilerin batırıldığını ve deniz yoluyla ticaretin neredeyse dört beş aydır durduğunu hatırlattı.","Buğdayda TMO'nun ithal ekmeklik buğday satışı 1-7 Aralık arasında talep topluyor. Fiyat ton başına 18.500 lira (KDV ve manipülasyon ücreti hariç) ve alıcılar un ve bulgur fabrikaları. Para yatırma 9-23 Aralık'ta, teslim en geç 31 Aralık'ta. TMO'nun aralık hububat satış programını 30 Kasım'daki haberimizde yazmıştık. AgraMarket'in 3 Aralık tarihli notuna göre Türkiye'nin Rusya'dan buğday alımı ağustos-ekim döneminde geçen yılın 1,24 milyon tonundan 114 bin tona indi. Tüm kaynaklardan toplam buğday ithalatı ise 325 bin ton, geçen yıl aynı dönemde 1,3 milyon tondu. Not bunu rekor hasada ve TMO stok satışlarına bağlıyor: USDA Türkiye'nin 2026/27 buğday üretimini 23,5 milyon ton (geçen yıl 16,8 milyon) olarak tahmin ediyor, ülkenin tüketimi 18,75 milyon ton. USDA yine de sezon boyunca 3,5 milyon ton ithalat bekliyor, ekim sonuna kadar yaklaşık 1 milyon ton gelmiş durumda. Veriler GrainBoard'a, TÜİK ve USDA'ya dayanıyor.","Çukurova'nın yerel piyasasında 3 Aralık'ta Adana Ticaret Borsası'nda buğdayın üç sınıfında da serbest piyasa işlemi gerçekleşmedi. Birinci sınıf mısır kilogramı 14,60 liradan, kütlü pamuk (40 randıman, makine toplama) 38,00-39,50 liradan, 40 randıman ayçiçeği 32,50-33,50 liradan işlem gördü.","Dünya buğday piyasasında gündemi Rusya belirliyor. SovEcon, Rusya'nın 2026/27 buğday ihracat tahminini 34,4 milyon tona indirdi, bu 2021/22'den beri en düşük düzey. Firmaya göre Baltık'taki Ust-Luga ve Vysotsk limanlarında aralıkta buz bekleniyor, kuzeybatı limanlarından tahıl sevkiyatı kış boyunca yüzde 20-25 azalabilir. Rusya Karadeniz'deki saldırılar yüzünden ihracatını Baltık'a kaydırmıştı. Reuters'in aktardığına göre ekimde Baltık ve Arktik terminallerinden sevkiyat yüzde 800 artışla 1,72 milyon tona çıktı, Karadeniz'den yüzde 94 düşüşle 339 bin tona indi. Chicago'da mart vadeli buğday 3 Aralık'ı bushel başına yaklaşık 5,90 dolardan kapattı. Barchart'ın aktardığı USDA verisine göre ABD'nin 26 Kasım haftasındaki 2026/27 buğday satışı 836 bin tonla beş haftanın en yükseği oldu. Buenos Aires Tahıl Borsası da Arjantin'in buğday üretim tahminini 2,6 milyon ton artırıp 25 milyon tona çıkardı.","Pamukta ICE aralık vadeli kontrat 3 Aralık'ı libre başına 86,51 sentten kapattı, günlük artış 0,17 sent. Cotlook A endeksi 2 Aralık'ta 350 puan artışla 96,80'e çıktı. USDA'nın verisine göre 26 Kasım haftasında 234.381 balya 2026/27 pamuğu satıldı; en büyük alıcı 59.400 balyayla Pakistan.","Girdi tarafında FAO'nun 19 Kasım tarihli Food Outlook raporu gübre fiyatlarının nisan 2027'ye kadar yavaş yavaş gerilemesini, ama krizden önceki seviyeye dönmemesini bekliyor. Fertilizer Daily'nin 1 Aralık özetine göre azotlu gübre nisanda ton başına 699 dolardan ağustos-eylülde 380-400 dolara indi. Fosfat ise 830-850 dolarda ve 2022'den beri görülen en yüksek düzeye yakın. FAO, Körfez sevkiyatı normale dönerse ürenin kış boyunca düşük kalacağını, fosfatın nisana kadar yüksek seyredeceğini öngörüyor. Körfez'de yeni bir aksama ya da Rusya'da üretim sorunu bu tabloyu bozabilir. DAP fosfatlı bir gübre, yani fosfattaki bu tablo ekim öncesi DAP hesabını doğrudan ilgilendiriyor.","TÜİK kasım enflasyonunu açıkladı: aylık yüzde 1,11, yıllık yüzde 30,08. Gıda ve alkolsüz içecekler aylık yüzde 2,24, yıllık yüzde 31,50 arttı ve yıllık enflasyona 7,62 puanlık katkıyla en büyük payı aldı. Tarım-ÜFE'nin son açıklanan ekim verisi ise yıllık yüzde 9,69'da, kasım verisi henüz yayımlanmadı. İki endeksin sepeti ve ayı aynı değil, yine de çiftçinin sattığı fiyatla tüketicinin ödediği fiyat arasındaki fark bu haftaki Meclis konuşmalarında da başlık oldu.","Resmî Gazete'nin 4 Aralık tarihli sayısında Tarım ve Orman Bakanlığı, Hayvanların Nakilleri Sırasında Refahı ve Korunması Yönetmeliği'nde değişiklik yaptı. Yönetmeliğin geçici 1. maddesinin birinci fıkrasındaki ve 62. maddesinin birinci fıkrasının (a) bendindeki 31 Aralık 2026 tarihi 31 Aralık 2028 oldu, değişiklik yayımı tarihinde yürürlüğe girdi. Değişiklik metni bu iki hükmün neyi düzenlediğini açıklamıyor, ayrıntı için yönetmeliğin kendi maddelerine bakmak gerekiyor.","Takvimde yakın tarihler şunlar: TMO'nun ithal buğday ve yem fabrikalarına arpa satışında talep toplama 7 Aralık'ta, besici ve hayvan yetiştiricilerinin arpa talepleri 10 Aralık'ta bitiyor."],"kaynaklar":[{"ad":"Haberler.com (TBMM), Narenciye üreticilerinin sorunlarını araştıran YENİ Parti önerisi TBMM'de reddedildi (3 Aralık 2026)","url":"https://www.haberler.com/guncel/narenciye-ureticilerinin-sorunlarini-arastiran-20489044-haberi/"},{"ad":"Vekilpedia, Kılıç: Narenciye üreticilerine en az 5 lira fark desteği verilmeli ve borçları ertelenmeli (3 Aralık 2026)","url":"https://vekilpedia.com/haber/kilic-narenciye-ureticilerine-en-az-5-lira-fark-destegi-verilmeli-ve-borclari-ertelenmeli"},{"ad":"Sabah, Üreticinin elindeki ürünü kamu alacak (6 Kasım 2026)","url":"https://www.sabah.com.tr/ekonomi/ureticinin-elindeki-urunu-kamu-alacak-7695832"},{"ad":"Türkiye İhracatçılar Meclisi, Türkiye'nin Kasım Ayı İhracatı 24,6 Milyar Dolar Oldu (3 Aralık 2026)","url":"https://tim.org.tr/tr/turkiyenin-kasim-ayi-ihracati-24-6-milyar-dolar-oldu"},{"ad":"Merceknet Haber, Türkiye ihracatta rekor kırdı: sektörlerin, şehirlerin ve ülkelerin ihracat karnesi (TİM sektör tablosu, 3 Aralık 2026)","url":"https://www.merceknet.com/tr/2026/12/03/turkiye-ihracatta-rekor-kirdi-konya-3-milyar-324-milyon-dolara-ulasti-iste-sektorlerin-sehirlerin-ve-ulkelerin-ihracat-karnesi/"},{"ad":"ANKA (Haberler.com), Ticaret Bakanı Bolat, kasım ihracat rekorunun 24,6 milyar dolar olduğunu açıkladı (3 Aralık 2026)","url":"https://www.haberler.com/ekonomi/ticaret-bakani-bolat-kasim-ihracat-rekorunun-24-6-20487378-haberi/"},{"ad":"İzmir Ticaret Borsası, İthal Ekmeklik Buğday Satışı - TMO (1 Aralık 2026)","url":"https://itb.org.tr/duyuru-arsivi/ithal-ekmeklik-bugday-satisi-tmo"},{"ad":"Turkinform, TMO 4 milyon ton hububatı satışa çıkardı (2 Aralık 2026)","url":"https://turkinform.com.tr/tmo-4-milyon-ton-hububati-satisa-cikardi-fiyat-karari-belli-oldu"},{"ad":"AgraMarket, Turkey does without the Russian wheat the war took away (3 Aralık 2026)","url":"https://www.agramarket.fr/notes/turkey-does-without-russian-wheat"},{"ad":"Adana Ticaret Borsası, 3 Aralık 2026 günlük işlem fiyatları","url":"https://adanatb.org.tr/wp-content/uploads/2026/12/03122026.pdf"},{"ad":"Maritime Professional (Reuters), Winter weather may cut Russian grain exports via Baltic ports by a quarter, Sovecon says (2 Aralık 2026)","url":"https://logistics.maritimeprofessional.com/transport-infrastructure/2026/12/02/winter-weather-may-cut-russian-grain-exports-via-baltic-ports-by-a-quarter-sovecon-says"},{"ad":"Business Recorder (Reuters), Wheat climbs as winter ice threatens Russian exports (4 Aralık 2026)","url":"https://www.brecorder.com/news/40452029"},{"ad":"Barchart, Wheat Closes Mixed Despite Increased Export Business (3 Aralık 2026)","url":"https://www.barchart.com/story/news/9131754/wheat-closes-mixed-despite-increased-export-business"},{"ad":"Barchart, Cotton Comes Back to Close Steady on Thursday (3 Aralık 2026)","url":"https://www.barchart.com/story/news/9131792/cotton-comes-back-to-close-steady-on-thursday"},{"ad":"Fertilizer Daily (Ecofin Agency, FAO Food Outlook 19 Kasım), FAO sees fertilizer prices easing through April 2027 as phosphate stays high (1 Aralık 2026)","url":"https://www.fertilizerdaily.com/20261201-fao-fertilizer-prices-outlook-april-2027/"},{"ad":"Banka Medya (TÜİK verisi), TÜİK: Kasımda enflasyon aylık yüzde 1,11, yıllık yüzde 30,08 oldu (3 Aralık 2026)","url":"https://bankamedya.com/haber/tuik-kasim-2026-enflasyon-aylik-yuzde-1-11-yillik-yuzde-30-08"},{"ad":"CNBC-e (TÜİK verisi), TÜİK açıkladı: Tarım-ÜFE ekimde yıllık yüzde 9,69 arttı (17 Kasım 2026)","url":"https://www.cnbce.com/veriler/tuik-acikladi-tarim-ufe-ekimde-yillik-yuzde-969-artti-h41984"},{"ad":"Resmî Gazete, Hayvanların Nakilleri Sırasında Refahı ve Korunması Yönetmeliğinde Değişiklik Yapılmasına Dair Yönetmelik (4 Aralık 2026, sayı 33450)","url":"https://www.resmigazete.gov.tr/eskiler/2026/12/20261204-4.htm"}],"seoBaslik":"4 Aralık tarım gündemi: yaş meyve sebze ihracatı yüzde 30,7 düştü","_tpl":"2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi","_ilgili":["2026-11-27-narenciye-dalda-kaldi","2026-11-29-rusya-gecis-belgesi-kotasi-narenciye-sinirda","2026-11-30-tmo-aralik-4-milyon-ton-hububat-satisi"],"_diger":["2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi","2026-11-29-tzob-ciftci-borclari-yapilandirma-talebi","2026-11-25-adana-ciftciler-birligi-10-madde"],"_konuBag":"<a href=\"/konu/narenciye.html\">Narenciye: bu konudaki bütün yazılar</a><br><a href=\"/konu/tarimsal-destek-odemeleri.html\">Tarımsal destek ödemeleri: bu konudaki bütün yazılar</a>","_ilgiliKonu":"<a href=\"/konu/narenciye.html\">Narenciye fiyatı, ihracat ve üreticinin son durumu</a> · <a href=\"/konu/tarimsal-destek-odemeleri.html\">Tarımsal destek ödemeleri 2026</a> · <a href=\"/kategori/destekler-ve-mevzuat.html\">Bölüm: Destekler ve Mevzuat</a>","_kisa":"Meclis narenciye için araştırma önerisini reddetti. TİM verisine göre yaş meyve ve sebze ihracatı kasımda yüzde 30,7 düştü. TMO, SovEcon, FAO, TÜİK.","_konular":["narenciye","tarimsal-destek-odemeleri"]};
  const KORUNAN=["/sitemap.xml","/robots.txt","/haber/haber-haritasi.xml","/haber/yazilar-sitemap.txt","/404.html","/borsa.html","/haller.html","/haber/sablon.js","/haber/anasayfa.js","/haber/anasayfa.css","/haber/reklam.js","/cerez-bandi.js","/arsiv.html"];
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
  catch (err) { try { V=new Function(src.slice(a,b)+'; return VARLIKLAR;')(); } catch (err2) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err), msg2:String(err2)}; } }
  const tail=src.slice(b);
  if(tail.indexOf('export {')<0 || tail.indexOf('Posta')<0 || tail.indexOf('worker_default as default')<0) return {aborted:'Posta export kayboldu (kaynak kuyruk)'};
  const beforeKeys=Object.keys(V); const before={}; for(const k of beforeKeys) before[k]=JSON.stringify(V[k]);
  const korunan0={}; for(const k of KORUNAN) korunan0[k]=V[k] && V[k].s;
  const liveSha=await sha(src);
  const res=applyHaber(V,Y0,'2026-12-04');
  const afterKeys=Object.keys(V);
  const added=afterKeys.filter(k=>!(k in before));
  if(afterKeys.length!==beforeKeys.length+1 || added.length!==1 || added[0]!==res.newKey) return {aborted:'anahtar sayisi beklenmedik', added};
  const diff=afterKeys.filter(k=>k in before && before[k]!==JSON.stringify(V[k])).sort();
  const expected=res.changed.filter(k=>k!==res.newKey).sort();
  if(JSON.stringify(diff)!==JSON.stringify(expected)) return {aborted:'degisen anahtarlar beklenenden farkli',diff,expected};
  for(const k of KORUNAN) if((V[k] && V[k].s)!==korunan0[k]) return {aborted:k+' degisti'};
  const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()].join('|');
  for(const k of diff){ if(!k.endsWith('.html')) continue; if(sig(JSON.parse(before[k]).s)!==sig(V[k].s)) return {aborted:'canonical/robots degisti '+k}; }
  const ic=JSON.parse(V['/haber/icerik.json'].s);
  const ic0=JSON.parse(JSON.parse(before['/haber/icerik.json']).s);
  if(ic.yazilar.length!==ic0.yazilar.length+1) return {aborted:'yazi adedi'};
  if(JSON.stringify(ic.yazilar.slice(1))!==JSON.stringify(ic0.yazilar)) return {aborted:'eski kayitlar degisti'};
  for(const k of Object.keys(ic0)) if(k!=='yazilar' && JSON.stringify(ic[k])!==JSON.stringify(ic0[k])) return {aborted:'icerik anahtari degisti '+k};
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+tail;
  if(out.indexOf("fetch('/api/sorun'")<0 || out.indexOf('functions/api/sorun.js')<0 || out.indexOf('export {')<0 || out.indexOf('Posta')<0) return {aborted:'worker govdesi eksik'};
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, liveMessage:dep0.annotations&&dep0.annotations['workers/message'], created:dep0.created_on, liveSha, outSha, changed:diff, added, adet:res.adet, dk:res.dk, kelime:res.kelime, srcLen:src.length, outLen:out.length, keys:beforeKeys.length};
  if(DRY) return {dry:true,...info};
  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id};
  const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',keep_bindings:['secret_text'],annotations:{'workers/message':"Haber 4 Aralik: tarim gundemi (narenciye onerisi, ihracat, TMO, dunya) yazisi, ana sayfa, kategori, konu, rss, llms"}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  return {ok:put.success, errors:put.errors, bindings:(set.bindings||[]).map(x=>({type:x.type,name:x.name})), compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, newMessage:d2.annotations&&d2.annotations['workers/message'], created:d2.created_on, ...info};
}