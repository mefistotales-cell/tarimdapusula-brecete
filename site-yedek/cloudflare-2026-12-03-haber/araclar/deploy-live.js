async () => {
  const DRY=false; const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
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
  var statikSurum = function (h) { return h.split('statik.js?v=statik-20261202').join('statik.js?v=statik-' + TODAY.replace(/-/g, '')); };

  /* ---------- 3. yazı sayfası (şablon: bugüne en yakın statik yazı) ---------- */
  var tplId = O._tpl || '2026-12-02-adana-kuvvetli-saganak-uretici-tedbir';
  var tpl = V['/yazi/' + tplId + '.html'].s;
  var ldA = tpl.indexOf('<script type="application/ld+json">'); var ldB = tpl.indexOf('</script>', ldA) + 9;
  var mA = tpl.indexOf('<main>'); var mB = tpl.indexOf('</main>') + 7;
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
  var gvH = gv.slice(0, 3).join('') + '<div class="reklam-alani reklam-yazi-ici" aria-label="Reklam"></div>' + gv.slice(3).join('');
  var enc = encodeURIComponent;
  var konuBag = O._konuBag;
  var kaynak = Y.kaynaklar.map(function (k) { return '<li><a href="' + k.url + '" target="_blank" rel="noopener nofollow">' + esc(k.ad) + '</a></li>'; }).join('');
  var rel = O._ilgili.map(function (i) { var y = byId[i]; if (!y) throw new Error('ilgili yok ' + i); return '<article class="haber"><h3><a href="' + link(y) + '">' + escT(y.baslik) + '</a></h3><p class="ara"><span class="etiket">' + esc(y.etiket) + '</span> · ' + tarih(y.tarih) + '</p></article>'; }).join('');
  var dig = O._diger.map(function (i) { var y = byId[i]; if (!y) throw new Error('diger yok ' + i); return '<article class="haber"><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p><p class="ara"><span class="etiket">' + esc(katAd(y)) + '</span> · ' + tarih(y.tarih) + '</p></article>'; }).join('');
  var main = '<main>\n  <div class="kap yazi-kap-kenarli">\n    <article class="yazi" id="yazi"><p class="kırıntı"><a href="/">Ana sayfa</a> · <a href="/kategori/' + Y.kategori + '.html">' + esc(katAd(Y)) + '</a></p>' +
    '<p class="ara"><span class="etiket"><a href="/kategori/' + Y.kategori + '.html">' + esc(katAd(Y)) + '</a></span> · <time datetime="' + Y.tarih + '">' + tarih(Y.tarih) + '</time> · ' + esc(Y.yer) + ' · Yazan: <a href="/hakkimizda.html" rel="author">Çukurova Defteri</a> · ' + dk + ' dk okuma</p>' +
    '<h1>' + esc(Y.baslik) + '</h1><p class="yazi-ozet">' + esc(Y.ozet) + '</p><div class="govde">' + gvH + '</div>' +
    '<p class="konu-bag">' + konuBag + '</p><div class="reklam-alani reklam-yazi-sonu" aria-label="Reklam"></div>' +
    '<aside class="kaynaklar" aria-labelledby="kaynak-baslik"><h2 id="kaynak-baslik">Kaynaklar</h2><ol>' + kaynak + '</ol></aside>' +
    '<div class="paylas"><span>Paylaş</span><a href="https://wa.me/?text=' + enc(Y.baslik) + '%20' + enc(url) + '" target="_blank" rel="noopener">WhatsApp</a><a href="https://x.com/intent/post?text=' + enc(Y.baslik) + '&amp;url=' + enc(url) + '" target="_blank" rel="noopener">X</a><button type="button" id="kopyala">Bağlantıyı kopyala</button></div></article>\n' +
    '    <div class="reklam-alani reklam-kenar" aria-label="Reklam"></div>\n    <aside class="yazi-cagri" aria-label="Bize ulaşın">\n      <p>Bu konuda yaşadığınız bir şey mi var? Yazın, haberini yapalım.</p>\n      <div>\n        <a class="cagri-dugme" href="/#sorun">Sorununu anlat</a>\n      </div>\n    </aside>\n  </div>\n' +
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
  var reM = /(<div class="manset" id="manset" aria-live="polite">)(.*?)(<\/div>\n      <div class="manset-yan" id="manset-yan">)(.*?)(<\/div>\n    <\/div>)/s;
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
  const Y0={"id":"2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi","tur":"haber","tarih":"2026-12-03","yer":"Türkiye ve dünya","etiket":"Günün gündemi","kategori":"destekler-ve-mevzuat","baslik":"Çiftçiye 2027'de 325 milyar lira finansman sübvansiyonu, narenciyede Uzak Doğu çağrısı: 3 Aralık tarım gündemi","ozet":"Erdoğan 2027'de çiftçiye verilecek finansman sübvansiyonunu 325 milyar liraya çıkardı. Bakan Yumaklı süt ve hayvan varlığındaki artışı açıkladı, Adana'da narenciye üreticisi Uzak Doğu'ya ihracat ve kilogram başına 5 lira destek istiyor. Dünyada Chicago'da buğday yükseldi, FAO potas ve tarım ilacı piyasasındaki yoğunlaşmaya dikkat çekti, WOAH kuş gribi uyarısı yaptı.","govde":["Cumhurbaşkanı Erdoğan 2 Aralık'ta AK Parti grup toplantısında, 2027'de çiftçiye verilecek finansman sübvansiyonunu 325 milyar liraya yükselttiklerini söyledi. Konuşmaya göre ekim ayı itibarıyla yıllıklandırılmış olarak 966 bin çiftçi toplam 849 milyar lira kredi kullandı ve bu kredilerin maliyetinin 251 milyar lirasını Hazine üstlendi. Erdoğan, savaşın mazot ve gübre maliyetine getirdiği yükü azaltmak için destek tutarlarını artırdıklarını, 30 milyar lira da ek kaynak ayırdıklarını anlattı. T24'ün yayımladığı konuşma metninde kredi limiti, faiz oranı ve vade gibi ayrıntı yok.","Çiftçi tarafının istekleri ise kredinin koşullarında toplanıyor. Tarım Pusulası'nın 2 Aralık tarihli haberine göre Adana Çiftçiler Birliği Başkanı Mutlu Doğru, 10 maddelik talep listesinde 2025 ve 2026'da kullanılan 12 aylık sübvansiyonlu kredilerin vadesinin bu yıla mahsus 24 aya çıkarılmasını, dört yıldır artırılmadığını söylediği kredi üst limitlerinin güncellenmesini ve sübvansiyonlu krediden yararlanmak için aranan SGK ve vergi borcu olmama şartının kaldırılmasını istedi. Erdoğan'ın konuşma metninde bu başlıklara değinen bir bölüm yok.","Hayvancılıkta Tarım ve Orman Bakanı İbrahim Yumaklı, 3 Aralık'ta TÜSEDAD'ın İstanbul'daki 5. Çiftlik Zirvesi'ne gönderdiği video mesajda sanayiye aktarılan sütün 2026'nın ilk dokuz ayında geçen yılın aynı dönemine göre yüzde 3,3 artarak 8,8 milyon tona çıktığını açıkladı. Bakan, 2024'te açıklanan Hayvancılık Yol Haritası'nın üç yılı dolmak üzereyken büyükbaş hayvan varlığının yüzde 7,4, küçükbaş varlığının yüzde 16,1 arttığını, besilik materyal üretim bölgelerinde buzağı sayısının yüzde 30 artışla 1,5 milyona çıktığını söyledi.","Süt fiyatında ise yeni bir karar görünmüyor. Ulusal Süt Konseyi'nin yüzde 3,6 yağ ve yüzde 3,2 protein içeren çiğ inek sütü için litre başına 24,30 lira olan tavsiye fiyatı 1 Mayıs'tan beri geçerli. Konsey 30 Ekim'deki toplantısında nihai karar almadı ve internet sitesinde o tarihten sonra yeni bir fiyat duyurusu yok. Erzincan İli Damızlık Sığır Yetiştiricileri Birliği ise 1 Aralık'tan itibaren aynı nitelikteki sütün alım fiyatını 27,30 liraya çıkardı.","Çukurova'da gündem yine narenciye. Milliyet'in 3 Aralık tarihli haberine göre Adana ve Mersin'de tarlada alış fiyatı 3 liraya kadar düştü, alıcı bulamayan çiftçi ürünü dalda bıraktı. Mutlu Doğru, Rusya'ya bağımlılığı azaltmak için ABD, Güney Kore ve Tayvan gibi ülkelere yaş meyve sebze ihracatının önünün açılmasını istedi. Doğru'ya göre Ticaret Bakanlığı anlaşma girişimi yapmalı, Tarım Bakanlığı da gerekli teknik şartları belirlemeli.","Milliyet, Rus ekonomi sitesi RBC'ye dayanarak şunu da aktardı: Rusya'ya Gürcistan üzerinden yapılan ihracatta karayolu geçiş izin kotası kasımın son haftasında tükendi ve Türkiye-Gürcistan sınırında en az 600, bazı kaynaklara göre yaklaşık bin Türk TIR'ı bekliyor. Bekleyen araçların önemli bölümünde narenciye olduğu belirtiliyor. Yüreğir Ziraat Odası Başkanı Mehmet Akın Doğan da 2 Aralık'ta narenciye için kilogram başına en az 5 lira destek verilmesini istedi.","Dünya piyasasında gözler Rusya ve Hindistan'daki buğday beklentisinde. Reuters'in 2 Aralık haberine göre Chicago'daki en çok işlem gören buğday kontratı sabah işlemlerinde yüzde 1,7 artıp bushel başına yaklaşık 5,99 dolara çıktı. Karadeniz'den sevkiyat savaş yüzünden hâlâ aksıyor. Hindistan'ın meteoroloji idaresi aralık-şubat döneminde ülkenin büyük bölümünde normalin üzerinde minimum sıcaklık bekliyor, Argus ise Rusya'da 2027/28 sezonunda buğday üretiminin düşeceğini öngörüyor. Avustralya'nın bu yılki buğday tahmini yaklaşık 2 milyon ton artışla 32 milyon tona çıktı. Çin ABD'den son bir haftada yaklaşık 1 milyon ton soya aldı; toplam alımı yaklaşık 22 milyon ton ve bu, ABD'nin açıkladığı 25 milyon tonluk taahhüdün yüzde 88'i.","FAO, 2 Aralık'ta yayımladığı The State of Food and Agriculture (SOFA) 2026 raporunda, 2000 ile 2024 arasında küresel tarımsal üretimin yüzde 62 arttığını, bunun için kullanılan arazinin ise yüzde 2 azaldığını bildirdi. Gıda ve tarım ticareti aynı dönemde beş kat büyüyüp yaklaşık 2 trilyon dolara ulaştı; verimlilik artışı ise altı on yılın en düşük hızına, yılda yüzde 0,5'in altına geriledi. Rapor, potasın yüzde 79'unu dört ülkenin üretmesine ve tarım ilacı satışlarının yaklaşık üçte ikisinin dört şirketle ilişkili olmasına dikkat çekiyor. 2026'da Hürmüz Boğazı'ndaki aksamanın enerji ve gübre akışını kısıtlayarak üretim maliyetini bölge dışında da artırdığını örnek gösteriyor.","Hayvan hastalıklarında Dünya Hayvan Sağlığı Örgütü (WOAH) 3 Aralık'ta, yüksek patojenli kuş gribi bildirimlerinin son üç haftada hem kümes hayvanlarında hem yabani kuşlarda arttığını duyurdu. Örgüt bunun küresel bir yeniden yükselişi kanıtlamadığını, ancak ülkelerin gözetim, erken tespit ve çiftlik biyogüvenliğini gözden geçirmesi gerektiğini belirtti. Son 15 yılın bildirimlerine göre kuzey yarımkürede vakalar ekimde artmaya başlıyor ve şubat civarında zirve yapıyor. WOAH, sığır dahil memelilerdeki enfeksiyonların da izlemenin kuşlarla sınırlı kalmaması gerektiğini gösterdiğini ekledi."],"kaynaklar":[{"ad":"T24, Erdoğan vergi ve KDV borçlarına taksit duyurdu, çiftçi ve esnafa finansman desteği artırılacak (2 Aralık 2026)","url":"https://t24.com.tr/ekonomi/erdogan-vergi-ve-kdv-borclarina-taksit-duyurdu-faiz-yuku-azaltilacak-kobilere-yeni-kredi-paketi-hazirlanacak-ciftci-ve-esnafa-finansman-destegi-artirilacak,1362031"},{"ad":"İhlas Haber Ajansı, Cumhurbaşkanı Erdoğan: 2027 yılında çiftçimize vereceğimiz finansman sübvansiyonunu 325 milyar liraya yükseltiyoruz (2 Aralık 2026)","url":"https://www.iha.com.tr/ankara-haberleri/cumhurbaskani-erdogan-2027-yilinda-ciftcimize-verecegimiz-finansman-subvansiyonunu-325-milyar-liraya-yukseltiyoruz-525117795"},{"ad":"Tarım Pusulası, Mutlu Doğru'dan çiftçi için 10 maddelik çağrı (2 Aralık 2026)","url":"https://www.tarimpusulasi.com/haber/mutlu-dogrudan-ciftci-icin-10-maddelik-cagri"},{"ad":"Anadolu Ajansı (Haberler.com), Bakan Yumaklı, sanayiye aktarılan sütün 9 ayda 8,8 milyon tona ulaştığını açıkladı (3 Aralık 2026)","url":"https://www.haberler.com/ekonomi/bakan-yumakli-sanayiye-aktarilan-sutun-9-ayda-8-8-20486170-haberi/"},{"ad":"Ulusal Süt Konseyi, Çiğ süt tavsiye fiyatı (30 Nisan 2026)","url":"https://ulusalsutkonseyi.org.tr/ulusal-sut-konseyi-cig-sut-tavsiye-fiyati-13-5140/"},{"ad":"Ulusal Süt Konseyi, Kamuoyu duyurusu (30 Ekim 2026)","url":"https://ulusalsutkonseyi.org.tr/kamuoyu-duyurusu-5320/"},{"ad":"Ajans Erzincan, USK 24,30 TL dedi, Erzincan'da fiyat 27,30 TL oldu (20 Kasım 2026)","url":"https://www.ajanserzincan.com/usk-2430-tl-dedi-erzincanda-fiyat-2730-tl-oldu"},{"ad":"Milliyet, İhracatta Uzak Doğu çağrısı yaptılar: Narenciyeye yollar kapalı (3 Aralık 2026)","url":"https://www.milliyet.com.tr/ekonomi/ihracatta-uzak-dogu-cagrisi-yaptilar-narenciyeye-yollar-kapali-7713029"},{"ad":"Mersin Haber, Adana Yüreğir'de narenciye üreticilerine destek verilmesi gerekiyor (2 Aralık 2026)","url":"https://www.mersinhaber.com/haber-ziraat-odasi-baskani-dogandan-narenciye-ureticisi-icin-destek-cagrisi-adana/865734"},{"ad":"Business Recorder (Reuters), Wheat rises on lower supply outlook; soybeans, corn firm (2 Aralık 2026)","url":"https://www.brecorder.com/news/40451645/wheat-rises-on-lower-supply-outlook-soybeans-corn-firm"},{"ad":"FAO, More food, longer supply chains and new vulnerabilities have reshaped global agrifood systems (2 Aralık 2026)","url":"https://www.fao.org/newsroom/detail/more-food-longer-supply-chains-and-new-vulnerabilities-have-reshaped-global-agrifood-systems/en"},{"ad":"The Poultry Site, WOAH urges tighter surveillance amid rising bird flu cases (3 Aralık 2026)","url":"https://www.thepoultrysite.com/news/2026/12/woah-urges-tighter-surveillance-amid-rising-bird-flu-cases"}],"seoBaslik":"3 Aralık tarım gündemi: çiftçiye 325 milyar lira sübvansiyon","_ilgili":["2026-12-01-tarim-ucuncu-ceyrek-yuzde-19-buyudu","2026-11-29-rusya-gecis-belgesi-kotasi-narenciye-sinirda","2026-11-25-cig-sut-birlikler-kendi-fiyatini-belirliyor"],"_diger":["2026-11-29-tzob-ciftci-borclari-yapilandirma-talebi","2026-11-27-narenciye-dalda-kaldi","2026-11-25-adana-ciftciler-birligi-10-madde"],"_konuBag":"<a href=\"/konu/tarimsal-destek-odemeleri.html\">Tarımsal destek ödemeleri: bu konudaki bütün yazılar</a><br><a href=\"/konu/hayvancilik.html\">Hayvancılık: bu konudaki bütün yazılar</a><br><a href=\"/konu/narenciye.html\">Narenciye: bu konudaki bütün yazılar</a>","_ilgiliKonu":"<a href=\"/konu/tarimsal-destek-odemeleri.html\">Tarımsal destek ödemeleri 2026</a> · <a href=\"/konu/hayvancilik.html\">Hayvancılık destekleri, çiğ süt fiyatı ve şap</a> · <a href=\"/konu/narenciye.html\">Narenciye fiyatı, ihracat ve üreticinin son durumu</a> · <a href=\"/kategori/destekler-ve-mevzuat.html\">Bölüm: Destekler ve Mevzuat</a>","_konular":["narenciye","hayvancilik","tarimsal-destek-odemeleri"]};
  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/content/v2`});
  if(typeof r!=='string') return {aborted:'icerik string degil'};
  const bnd=r.slice(2,r.indexOf('\r\n')); const parts=r.split('\r\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length};
  const p0=parts[0]; const src=p0.slice(p0.indexOf('\r\n\r\n')+4);
  const a=src.indexOf('var VARLIKLAR = '); const b=src.indexOf('\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi'};
  const e=src.lastIndexOf('};',b)+1;
  const V=JSON.parse(src.slice(a+16,e));
  if(src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';\n'+src.slice(b)!==src) return {aborted:'roundtrip tutmuyor'};
  const before={}; for(const k of Object.keys(V)) before[k]=JSON.stringify(V[k]);
  const liveSha=await sha(src);
  const res=applyHaber(V,Y0,'2026-12-03');
  const diff=Object.keys(V).filter(k=>before[k]!==JSON.stringify(V[k])||false).sort();
  const added=Object.keys(V).filter(k=>!(k in before));
  const expected=res.changed.slice().sort();
  const all=[...new Set([...diff])].sort();
  if(JSON.stringify(all)!==JSON.stringify(expected)) return {aborted:'degisen anahtarlar beklenenden farkli',all,expected};
  for(const k of ['/sitemap.xml','/robots.txt','/haber/haber-haritasi.xml','/haber/yazilar-sitemap.txt','/404.html']) if(all.includes(k)) return {aborted:'yasak anahtar '+k};
  const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()].join('|');
  for(const k of all){ if(k===res.newKey||!k.endsWith('.html')) continue; if(sig(JSON.parse(before[k]).s)!==sig(V[k].s)) return {aborted:'canonical/robots degisti '+k}; }
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';\n'+src.slice(b);
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, created:dep0.created_on, liveSha, outSha, changed:all, added, adet:res.adet, dk:res.dk, kelime:res.kelime, srcLen:src.length, outLen:out.length};
  if(DRY) return {dry:true,...info};
  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id};
  const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',keep_bindings:['secret_text'],annotations:{'workers/message':"Haber 3 Aralik: tarim ve hayvancilik gundemi (Turkiye ve dunya) yazisi, ana sayfa, kategori, konu, rss, llms"}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  return {ok:put.success, errors:put.errors, bindings:set.bindings, newDeployment:d2.id, newVersions:d2.versions, created:d2.created_on, ...info};
}