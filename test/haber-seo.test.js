/* haber-seo/uret.js testleri. Çalıştırma: node --test test/haber-seo.test.js */
const test = require('node:test');
const assert = require('node:assert');
const { uret, kisaAciklama, kisaTitle, arsivdeMi } = require('../haber-seo/uret.js');

const SABLON_BAS = '<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Çukurova Defteri</title>' +
  '<meta name="description" content="x"><meta property="og:type" content="website"><meta property="og:title" content="x"><meta property="og:description" content="x">\n';
const BETIK = (ad) => '<script src="/haber/' + ad + '.js?v=1" defer></script>\n';
const MENU = '<nav><a href="/kategori.html?id=sorunlar">Sorunlar</a><a href="/kategori.html?id=arastirma">Araştırma</a></nav>';
const dosyalar = {
  'yazi.html': SABLON_BAS + BETIK('reklam') + BETIK('yazi') + '</head><body>' + MENU + '<main><article class="yazi" id="yazi" aria-live="polite"><p class="yer-tutucu">Yazı yükleniyor…</p></article><div class="haber-izgara diger" id="diger"></div></main></body></html>',
  'kategori.html': SABLON_BAS + BETIK('kategori') + '</head><body>' + MENU + '<p class="ara" id="kat-yol">Kategori</p><h1 id="kat-baslik">Kategori</h1><p class="kat-ozet" id="kat-ozet"></p><div class="haber-izgara" id="kat-liste" aria-live="polite"><p class="yer-tutucu">Yazılar yükleniyor…</p></div><span id="guncel"></span></body></html>',
  'index.html': SABLON_BAS + BETIK('arsiv-kural') + BETIK('anasayfa') + '</head><body>' + MENU +
    '<div class="manset" id="manset" aria-live="polite"><p class="yer-tutucu">Manşet yükleniyor…</p></div><div class="manset-yan" id="manset-yan"></div>' +
    '<div class="haber-izgara" id="haber-listesi" aria-live="polite"></div>\n        <noscript><p>Yazıları görmek için tarayıcınızda JavaScript\'i açın.</p></noscript><p class="arsiv-bag" id="arsiv-bag"></p>' +
    '<div class="kose-liste" id="koseler"></div><div id="dunya-listesi"></div><div id="arastirma-listesi"></div><div id="akilli-tarla-listesi"></div></body></html>',
  'arsiv.html': SABLON_BAS + BETIK('arsiv-kural') + BETIK('arsiv') + '</head><body>' + MENU + '<p class="kat-ozet" id="arsiv-ozet">x</p><div id="arsiv-liste" aria-live="polite"><p class="yer-tutucu">Yazılar yükleniyor…</p></div><span id="guncel"></span></body></html>',
  'haber/anasayfa.js': "  function link(y) { return '/yazi.html?id=' + encodeURIComponent(y.id); }\n  function katLink(y) { return y.kategori ? '/kategori.html?id=' + encodeURIComponent(y.kategori) : '/#haberler'; }\n  function $(id) { return document.getElementById(id); }\n",
  'haber/arsiv.js': "  function link(y) { return '/yazi.html?id=' + encodeURIComponent(y.id); }\n  function $(id) { return document.getElementById(id); }\n",
  'haber/kategori.js': "  function link(y) { return '/yazi.html?id=' + encodeURIComponent(y.id); }\n  function $(id) { return document.getElementById(id); }\n  document.addEventListener('DOMContentLoaded', function () {\n  });\n",
  'haber/yazi.js': "  function link(y) { return '/yazi.html?id=' + encodeURIComponent(y.id); }\n  function $(id) { return document.getElementById(id); }\n    var id = new URLSearchParams(location.search).get('id');\n  document.addEventListener('DOMContentLoaded', function () {\n  });\n"
};
const icerik = {
  guncelleme: '2026-11-29',
  yazilar: [
    { id: '2026-11-29-a', tur: 'haber', tarih: '2026-11-29', kategori: 'sorunlar', etiket: 'Sorunlar', yer: 'Tarsus', baslik: 'Başlık <A>', ozet: 'Kısa özet. İkinci cümle.', govde: ['Birinci paragraf.', 'İkinci paragraf.'], kaynaklar: [{ ad: 'Kaynak', url: 'https://ornek.gov.tr/a' }] },
    { id: '2026-11-28-b', tur: 'kose', tarih: '2026-11-28', kategori: 'sorunlar', yazar: 'Çukurova Defteri', baslik: 'Köşe', ozet: 'Özet.', govde: ['Metin.'] },
    { id: '2026-11-20-c', tur: 'haber', tarih: '2026-11-20', kategori: 'arastirma', dizi: { ad: 'Pestisit Dosyası', bolum: 1 }, baslik: 'Eski', ozet: 'Eski özet.', govde: ['Metin.'] }
  ]
};

test('her yazı ve kategori için sabit sayfa üretir, metin ham HTML içindedir', () => {
  const { dosyalar: c, ozet } = uret({ icerik, dosyalar, bugun: '2026-11-29' });
  assert.strictEqual(ozet.yazi, 3);
  const s = c['yazi/2026-11-29-a.html'];
  assert.match(s, /<h1>Başlık &lt;A&gt;<\/h1>/);
  assert.match(s, /<p>İkinci paragraf\.<\/p>/);
  assert.match(s, /<link rel="canonical" href="https:\/\/www\.cukurovadefteri\.com\/yazi\/2026-11-29-a\.html">/);
  assert.match(s, /<title>Başlık &lt;A&gt; \| Çukurova Defteri<\/title>/);
  assert.doesNotMatch(s, /\/haber\/yazi\.js/, 'sabit sayfa yazi.js yüklememeli');
  assert.doesNotMatch(s, /kategori\.html\?id=/, 'menü sabit adrese çevrilmeli');
  const ld = JSON.parse(s.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  const makale = ld['@graph'][0];
  assert.strictEqual(makale['@type'], 'NewsArticle');
  assert.strictEqual(makale.citation[0].url, 'https://ornek.gov.tr/a');
  assert.ok(c['kategori/sorunlar.html'].includes('/yazi/2026-11-28-b.html'));
  const kose = JSON.parse(c['yazi/2026-11-28-b.html'].match(/ld\+json">(.*?)<\/script>/)[1])['@graph'][0];
  assert.strictEqual(kose['@type'], 'OpinionNewsArticle');
  assert.deepStrictEqual(kose.author, [{ '@id': 'https://www.cukurovadefteri.com/#kurulus' }]);
});

test('ana sayfa ve arşiv ham HTML\'de yazı bağlantısı taşır, noscript uyarısı kalkar', () => {
  const { dosyalar: c } = uret({ icerik, dosyalar, bugun: '2026-11-29' });
  assert.match(c['index.html'], /href="\/yazi\/2026-11-29-a\.html"/);
  assert.doesNotMatch(c['index.html'], /JavaScript'i açın/);
  assert.match(c['arsiv.html'], /href="\/yazi\/2026-11-20-c\.html"/);
  assert.match(c['index.html'], /"@type":"WebSite"/);
  assert.ok(c['index.html'].indexOf('statik.js') < c['index.html'].indexOf('arsiv-kural.js'), 'statik.js önce yüklenmeli');
});

test('betikler sabit adrese yönlenir, sabit sayfası olmayan yazı eski adreste kalır', () => {
  const { dosyalar: c } = uret({ icerik, dosyalar, bugun: '2026-11-29' });
  const window = {};
  new Function('window', c['haber/statik.js'])(window);
  const link = new Function('window', c['haber/anasayfa.js'] + '; return link;')(window);
  assert.strictEqual(link({ id: '2026-11-29-a' }), '/yazi/2026-11-29-a.html');
  assert.strictEqual(link({ id: 'yeni-yazi' }), '/yazi.html?id=yeni-yazi');
  const katLink = new Function('window', c['haber/anasayfa.js'] + '; return katLink;')(window);
  assert.strictEqual(katLink({ kategori: 'sorunlar' }), '/kategori/sorunlar.html');
  assert.match(c['haber/yazi.js'], /location\.replace\('\/yazi\/'/);
  assert.match(c['haber/kategori.js'], /location\.replace\('\/kategori\/'/);
});

test('ikinci çalıştırma aynı sonucu verir (blok iki kez eklenmez)', () => {
  const ilk = uret({ icerik, dosyalar, bugun: '2026-11-29' }).dosyalar;
  const yeniden = Object.assign({}, dosyalar, { 'index.html': ilk['index.html'], 'arsiv.html': ilk['arsiv.html'], 'yazi.html': ilk['yazi.html'], 'kategori.html': ilk['kategori.html'], 'haber/anasayfa.js': ilk['haber/anasayfa.js'], 'haber/arsiv.js': ilk['haber/arsiv.js'], 'haber/kategori.js': ilk['haber/kategori.js'], 'haber/yazi.js': ilk['haber/yazi.js'] });
  const ikinci = uret({ icerik, dosyalar: yeniden, bugun: '2026-11-29' }).dosyalar;
  for (const yol of Object.keys(ilk)) assert.strictEqual(ikinci[yol], ilk[yol], yol);
});

test('RSS, Google Haberler haritası ve IndexNow anahtarı üretilir', () => {
  const s = uret({ icerik, dosyalar, bugun: '2026-11-29' });
  const r = s.dosyalar['haber/rss.xml'];
  assert.match(r, /<link>https:\/\/www\.cukurovadefteri\.com\/yazi\/2026-11-29-a\.html<\/link>/);
  assert.match(r, /<title>Başlık &lt;A&gt;<\/title>/);
  assert.match(r, /<pubDate>Sun, 29 Nov 2026 00:00:00 \+0300<\/pubDate>/);
  const h = s.dosyalar['haber/haber-haritasi.xml'];
  assert.match(h, /2026-11-29-a\.html/);
  assert.match(h, /2026-11-28-b\.html/);
  assert.doesNotMatch(h, /2026-11-20-c\.html/, 'iki günden eski yazı haber haritasına girmez');
  assert.strictEqual(s.dosyalar[s.indexNow.anahtar + '.txt'], s.indexNow.anahtar);
  assert.ok(s.indexNow.adresler.includes('https://www.cukurovadefteri.com/yazi/2026-11-29-a.html'));
  assert.match(s.dosyalar['yazi/2026-11-29-a.html'], /application\/rss\+xml/);
});

test('borsa tabloları ana sayfaya ve sabit borsa sayfasına yazılır', () => {
  const borsaliIndex = dosyalar['index.html'].replace('</body>', '<span id="borsa-guncel"></span><div class="borsa-izgara" id="borsa-tablolar"></div><a href="/#borsa">Borsa</a></body>');
  const bo = { guncelleme: '2026-11-28', borsalar: [{ ad: 'Adana Ticaret Borsası', tarih: '27 Kasım 2026', kaynak: 'https://adanatb.org.tr/', satirlar: [{ urun: 'Mısır', enAz: '14,70', enCok: '15,10' }] }] };
  const c = uret({ icerik: Object.assign({}, icerik, { borsa: bo }), dosyalar: Object.assign({}, dosyalar, { 'index.html': borsaliIndex }), bugun: '2026-11-29' }).dosyalar;
  assert.match(c['index.html'], /<td>Mısır<\/td><td class="sayi">14,70<\/td>/);
  assert.match(c['index.html'], /href="\/borsa\.html">Tüm borsa fiyatları/);
  assert.doesNotMatch(c['index.html'], /href="\/#borsa"/, 'menü sabit borsa sayfasına gitmeli');
  assert.match(c['borsa.html'], /<title>Borsa fiyatları: Adana \(28 Kasım 2026\) \| Çukurova Defteri<\/title>/);
  assert.match(c['borsa.html'], /<link rel="canonical" href="https:\/\/www\.cukurovadefteri\.com\/borsa\.html">/);
  assert.match(c['haber/yazilar-sitemap.txt'], /\/borsa\.html/);
  assert.ok(!('borsa.html' in uret({ icerik, dosyalar, bugun: '2026-11-29' }).dosyalar), 'borsa verisi yoksa sayfa üretilmez');
});

test('Google Fonts sayfanın çizilmesini bekletmeyecek biçimde yüklenir ve ikinci çalıştırmada bozulmaz', () => {
  const href = 'https://fonts.googleapis.com/css2?family=Fraunces&amp;display=swap';
  const fontlu = Object.assign({}, dosyalar, { 'yazi.html': dosyalar['yazi.html'].replace('</head>', '<link rel="stylesheet" href="' + href + '">\n</head>') });
  const ilk = uret({ icerik, dosyalar: fontlu, bugun: '2026-11-29' }).dosyalar;
  const s = ilk['yazi/2026-11-29-a.html'];
  assert.ok(s.includes('<link rel="preload" as="style" href="' + href + '" onload="this.onload=null;this.rel=\'stylesheet\'">'));
  assert.ok(s.includes('<noscript><link rel="stylesheet" href="' + href + '"></noscript>'));
  assert.doesNotMatch(s.replace(/<noscript>.*?<\/noscript>/g, ''), /<link rel="stylesheet" href="https:\/\/fonts/);
  const ikinci = uret({ icerik, dosyalar: Object.assign({}, fontlu, { 'yazi.html': ilk['yazi.html'] }), bugun: '2026-11-29' }).dosyalar;
  assert.strictEqual(ikinci['yazi/2026-11-29-a.html'], s, 'ikinci çalıştırma aynı sonucu vermeli');
});

test('rehber yazılarında arama başlığı ayrı, H1 aynı; ana sayfada sık sorulanlar kutusu tek kez durur', () => {
  const rehberli = Object.assign({}, icerik, { yazilar: icerik.yazilar.concat([{ id: '2026-11-24-mustahsil-makbuzu-tescil', tur: 'haber', tarih: '2026-11-24', kategori: 'muhasebe-ve-vergi', baslik: 'Müstahsil makbuzundaki kesinti, borsada tescil edilirse yarıya iniyor', ozet: 'Kesinti oranı tescile göre değişir.', govde: ['Tescilli alımda yüzde 2, tescilsiz alımda yüzde 4 kesilir.'] }]) });
  const borsaliIndex = dosyalar['index.html'].replace('</body>', '<section class="bolum borsa" id="borsa"><span id="borsa-guncel"></span><div class="borsa-izgara" id="borsa-tablolar"></div></section></body>');
  const bo = { guncelleme: '2026-11-28', borsalar: [{ ad: 'Adana Ticaret Borsası', tarih: '27 Kasım', kaynak: 'https://adanatb.org.tr/', satirlar: [{ urun: 'Mısır', enAz: '14,70', enCok: '15,10' }] }] };
  const girdi = { icerik: Object.assign({}, rehberli, { borsa: bo }), dosyalar: Object.assign({}, dosyalar, { 'index.html': borsaliIndex }), bugun: '2026-11-29' };
  const c = uret(girdi).dosyalar;
  const s = c['yazi/2026-11-24-mustahsil-makbuzu-tescil.html'];
  assert.match(s, /<title>Müstahsil makbuzu stopaj oranları \| Çukurova Defteri<\/title>/);
  assert.ok([...s.match(/<title>([^<]*)<\/title>/)][1].length <= 60);
  assert.match(s, /<h1>Müstahsil makbuzundaki kesinti, borsada tescil edilirse yarıya iniyor<\/h1>/);
  assert.match(s, /"headline":"Müstahsil makbuzundaki kesinti/);
  assert.match(c['index.html'], /<h2 id="sss-baslik">Çiftçinin sık sorduğu<\/h2>/);
  assert.match(c['index.html'], /href="\/yazi\/2026-11-24-mustahsil-makbuzu-tescil\.html">Müstahsil makbuzunda kesinti \(stopaj\) oranı kaç\?/);
  assert.match(c['index.html'], /href="\/borsa\.html">Borsada mısır/);
  assert.ok(c['index.html'].indexOf('id="sik-sorulanlar"') < c['index.html'].indexOf('class="bolum borsa"'), 'kutu borsadan önce');
  assert.doesNotMatch(c['index.html'], /2026-11-26-mazot-gubre/, 'sitede olmayan rehber atlanır');
  assert.match(c['llms.txt'], /## Çiftçinin sık sorduğu/);
  const ikinci = uret(Object.assign({}, girdi, { dosyalar: Object.assign({}, girdi.dosyalar, { 'index.html': c['index.html'] }) })).dosyalar['index.html'];
  assert.strictEqual(ikinci.split('id="sik-sorulanlar"').length - 1, 1, 'kutu ikinci çalıştırmada çoğalmaz');
  assert.strictEqual(ikinci, c['index.html']);
});

test('?id= şablonları noindex olur, sabit sayfalara noindex geçmez (ikinci çalıştırmada da)', () => {
  const ilk = uret({ icerik, dosyalar, bugun: '2026-11-29' }).dosyalar;
  assert.match(ilk['yazi.html'], /<meta name="robots" content="noindex, follow">/);
  assert.match(ilk['kategori.html'], /<meta name="robots" content="noindex, follow">/);
  const yeniden = Object.assign({}, dosyalar, { 'yazi.html': ilk['yazi.html'], 'kategori.html': ilk['kategori.html'] });
  const ikinci = uret({ icerik, dosyalar: yeniden, bugun: '2026-11-29' }).dosyalar;
  for (const yol of ['yazi/2026-11-29-a.html', 'kategori/sorunlar.html']) {
    assert.doesNotMatch(ikinci[yol], /noindex/, yol + ' noindex almamalı');
    assert.match(ikinci[yol], /content="index, follow/);
    assert.strictEqual(ikinci[yol], ilk[yol], yol + ' ikinci çalıştırmada değişmemeli');
  }
  assert.strictEqual(ikinci['yazi.html'].split('content="noindex, follow"').length - 1, 1, 'işaret çoğalmamalı');
});

test('AgroEngine yazarı JSON-LD\'de Organization olur; varsayılan yazar ve kişi adı değişmez', () => {
  const yIcerik = Object.assign({}, icerik, {
    yazilar: icerik.yazilar.concat([
      { id: '2026-12-23-agro', tur: 'haber', tarih: '2026-12-23', kategori: 'arastirma', yazar: 'AgroEngine', baslik: 'Agro yazı', ozet: 'Özet.', govde: ['Metin.'] },
      { id: '2026-12-23-kisi', tur: 'haber', tarih: '2026-12-23', kategori: 'arastirma', yazar: 'Ayşe Yılmaz', baslik: 'Kişi yazı', ozet: 'Özet.', govde: ['Metin.'] }
    ])
  });
  const c = uret({ icerik: yIcerik, dosyalar, bugun: '2026-12-23' }).dosyalar;
  const agro = JSON.parse(c['yazi/2026-12-23-agro.html'].match(/ld\+json">(.*?)<\/script>/)[1])['@graph'][0];
  assert.deepStrictEqual(agro.author, [{ '@type': 'Organization', 'name': 'AgroEngine' }]);
  assert.match(c['yazi/2026-12-23-agro.html'], /Yazan: AgroEngine/);
  const kisi = JSON.parse(c['yazi/2026-12-23-kisi.html'].match(/ld\+json">(.*?)<\/script>/)[1])['@graph'][0];
  assert.deepStrictEqual(kisi.author, [{ '@type': 'Person', 'name': 'Ayşe Yılmaz' }]);
  const varsayilan = JSON.parse(c['yazi/2026-11-29-a.html'].match(/ld\+json">(.*?)<\/script>/)[1])['@graph'][0];
  assert.deepStrictEqual(varsayilan.author, [{ '@id': 'https://www.cukurovadefteri.com/#kurulus' }]);
  const kose = JSON.parse(c['yazi/2026-11-28-b.html'].match(/ld\+json">(.*?)<\/script>/)[1])['@graph'][0];
  assert.deepStrictEqual(kose.author, [{ '@id': 'https://www.cukurovadefteri.com/#kurulus' }]);
});

test('yazar boşsa Çukurova Defteri, Hakkımızda sayfasına bağlanır; Hakkımızda sayfası ve alt bilgi bağlantısı üretilir', () => {
  const kvkkli = Object.assign({}, dosyalar);
  for (const p of ['yazi.html', 'kategori.html', 'index.html', 'arsiv.html']) kvkkli[p] = dosyalar[p].replace('</body>', '<ul><li><a href="/kvkk.html">KVKK</a></li></ul></body>');
  const c = uret({ icerik, dosyalar: kvkkli, bugun: '2026-11-29' }).dosyalar;
  const s = c['yazi/2026-11-29-a.html'];
  assert.match(s, /Yazan: <a href="\/hakkimizda\.html" rel="author">Çukurova Defteri<\/a>/);
  const g = JSON.parse(s.match(/ld\+json">(.*?)<\/script>/)[1])['@graph'];
  assert.deepStrictEqual(g[0].author, [{ '@id': 'https://www.cukurovadefteri.com/#kurulus' }]);
  assert.ok(g.some(x => x['@type'] === 'NewsMediaOrganization' && x.name === 'Çukurova Defteri'));
  assert.ok(!g.some(x => x['@type'] === 'Person'));
  assert.match(c['yazi/2026-11-28-b.html'], /Yazan: <a href="\/hakkimizda\.html" rel="author">Çukurova Defteri<\/a>/);
  assert.match(c['hakkimizda.html'], /<h2 id="yayin">Çukurova Defteri<\/h2>/);
  assert.match(c['hakkimizda.html'], /<link rel="canonical" href="https:\/\/www\.cukurovadefteri\.com\/hakkimizda\.html">/);
  assert.match(c['hakkimizda.html'], /"@type":"AboutPage"/);
  assert.doesNotMatch(c['hakkimizda.html'], /ProfilePage|Mustafa Saygı|mustafa-saygi/);
  assert.doesNotMatch(c['hakkimizda.html'], /Nasıl çalışıyoruz/);
  assert.match(c['hakkimizda.html'], /<h2>Köşe yazıları<\/h2><ul><li><a href="\/yazi\/2026-11-28-b\.html">Köşe<\/a>/);
  assert.strictEqual(s.split('href="/hakkimizda.html">Hakkımızda</a>').length - 1, 1, 'alt bilgi bağlantısı bir kez');
  assert.match(c['haber/yazilar-sitemap.txt'], /\/hakkimizda\.html/);
  assert.match(c['haber/rss.xml'], /<dc:creator>Çukurova Defteri<\/dc:creator>/);
  const ikinci = uret({ icerik, dosyalar: Object.assign({}, kvkkli, { 'yazi.html': c['yazi.html'], 'kategori.html': c['kategori.html'] }), bugun: '2026-11-29' }).dosyalar;
  assert.strictEqual(ikinci['yazi/2026-11-29-a.html'], s, 'ikinci çalıştırma aynı');
  assert.strictEqual(ikinci['hakkimizda.html'], c['hakkimizda.html']);
});

test('eşleşen YouTube videosu yazıya gömülür, dikey olanlar dar kutuda', () => {
  const vIcerik = Object.assign({}, icerik, {
    yazilar: icerik.yazilar.concat([
      { id: '2026-11-22-kose-yuzde-bir-kurali', tur: 'kose', tarih: '2026-11-22', kategori: 'sorunlar', baslik: 'Yüzde 1', ozet: 'Ö.', govde: ['G.'] },
      { id: '2026-11-24-tbmm-tarimsal-borc-yapilandirma-teklifi', tur: 'haber', tarih: '2026-11-24', kategori: 'sorunlar', baslik: 'Borç', ozet: 'Ö.', govde: ['G.'] }
    ]),
    videoListeleri: [{ ad: 'Çiftçi sorunları', videolar: [{ id: 'DVYzRdqxi9w', baslik: 'Kanun yüzde 1 diyor' }] }]
  });
  const c = uret({ icerik: vIcerik, dosyalar, bugun: '2026-11-29' }).dosyalar;
  const d = c['yazi/2026-11-22-kose-yuzde-bir-kurali.html'];
  assert.match(d, /youtube-nocookie\.com\/embed\/DVYzRdqxi9w/);
  assert.match(d, /aspect-ratio:9\/16/);
  assert.match(d, /href="https:\/\/www\.youtube\.com\/shorts\/DVYzRdqxi9w">Kanun yüzde 1 diyor<\/a>/);
  const y = c['yazi/2026-11-24-tbmm-tarimsal-borc-yapilandirma-teklifi.html'];
  assert.match(y, /embed\/XWK63WMRySo/);
  assert.doesNotMatch(y, /aspect-ratio:9\/16/);
  assert.doesNotMatch(c['yazi/2026-11-29-a.html'], /youtube-nocookie/, 'eşleşmesi olmayan yazıya video girmez');
  assert.match(c['hakkimizda.html'], /15 yıldır tarım sektörünün içinden gelen bir bakışla yazılıyor/);
});

test('meta açıklama 160 karakteri geçmez, sayılardaki noktada bölünmez', () => {
  const uzun = 'TİGEM işletmesi narenciyeyi 1 Aralık\'ta saat 10.00\'te pazarlık usulü ve tofur olarak satacak. Resmi ilandaki muhammen fiyat portakalda 9,00, mandarin ve kırmızı greyfurtta 7,00 lira/kg. Üçüncü cümle burada.';
  const k = kisaAciklama(uzun);
  assert.ok(k.length <= 160, k.length);
  assert.ok(k.startsWith('TİGEM işletmesi'), k);
  assert.strictEqual(kisaAciklama('Kısa.'), 'Kısa.');
});

test('arşiv kuralı haber/arsiv-kural.js ile aynı: yayın gününden önce ya da yayımlandığı günün ertesinde arşivde', () => {
  assert.strictEqual(arsivdeMi({ tarih: '2026-11-23' }, '2026-11-25'), true, 'yayın gününden önceki yazı her zaman arşivde');
  assert.strictEqual(arsivdeMi({ tarih: '2026-11-25' }, '2026-11-25'), false, 'bugünün yazısı ana sayfada');
  assert.strictEqual(arsivdeMi({ tarih: '2026-11-24' }, '2026-11-25'), true, 'dünkü yazı arşivde');
  assert.strictEqual(arsivdeMi({ tarih: '2026-12-16' }, '2026-12-16'), false);
  assert.strictEqual(arsivdeMi({ tarih: '2026-12-15' }, '2026-12-16'), true);
});

test('ürün fiyat sayfaları ve konu sayfaları üretilir, yazılardan ve haritadan bağlanır', () => {
  const bo = { guncelleme: '2026-11-28', borsalar: [{ ad: 'Adana Ticaret Borsası', tarih: '27 Kasım 2026', kaynak: 'https://adanatb.org.tr/', satirlar: [
    { urun: 'Mısır (1. sınıf)', enAz: '14,70', enCok: '15,10' }, { urun: 'Kütlü pamuk', enAz: '38,00', enCok: '39,50' }, { urun: 'Pamuk lifi', enAz: '92,00', enCok: '94,00' }] }] };
  const ek = [{ id: '2026-11-27-narenciye-dalda', tur: 'haber', tarih: '2026-11-27', kategori: 'sorunlar', baslik: 'Narenciye dalda kaldı', ozet: 'Üretici zor durumda.', govde: ['Metin.'] },
    { id: '2026-11-26-misir-fiyat-farki', tur: 'haber', tarih: '2026-11-26', kategori: 'sorunlar', baslik: 'Mısır aynı gün iki fiyattan satıldı', ozet: 'Fark büyük.', govde: ['Metin.'] }];
  const borsaliIndex = dosyalar['index.html'].replace('</body>', '<section class="bolum borsa" id="borsa"><span id="borsa-guncel"></span><div class="borsa-izgara" id="borsa-tablolar"></div></section></body>');
  const c = uret({ icerik: Object.assign({}, icerik, { borsa: bo, yazilar: icerik.yazilar.concat(ek) }), dosyalar: Object.assign({}, dosyalar, { 'index.html': borsaliIndex }), bugun: '2026-11-29' }).dosyalar;
  assert.match(c['index.html'], /Konular: <a href="\/konu\/ciftci-borc-yapilandirma\.html">/);
  const m = c['borsa/misir.html'];
  assert.match(m, /<title>Mısır fiyatı bugün: Adana borsası \| Çukurova Defteri<\/title>/);
  assert.match(m, /mısır kilosu 14,70 ile 15,10 lira arasında/);
  assert.match(m, /href="\/yazi\/2026-11-26-misir-fiyat-farki\.html"/);
  assert.match(c['borsa/pamuk.html'], /kütlü pamuk kilosu 38,00 ile 39,50 lira arasında, pamuk lifi kilosu 92,00 ile 94,00/);
  assert.ok(!('borsa/arpa.html' in c), 'fiyatı olmayan ürüne sayfa açılmaz');
  const n = c['konu/narenciye.html'];
  assert.match(n, /<title>Narenciye: fiyat, ihracat ve üreticinin \| Çukurova Defteri<\/title>/);
  assert.match(n, /href="\/yazi\/2026-11-27-narenciye-dalda\.html"/);
  assert.doesNotMatch(n, /misir-fiyat-farki/);
  assert.match(c['yazi/2026-11-27-narenciye-dalda.html'], /class="konu-bag"[^>]*><a href="\/konu\/narenciye\.html">/);
  assert.match(c['yazi/2026-11-26-misir-fiyat-farki.html'], /href="\/borsa\/misir\.html">Güncel mısır fiyatı/);
  assert.match(c['haber/yazilar-sitemap.txt'], /\/konu\/narenciye\.html\n/);
  assert.match(c['haber/yazilar-sitemap.txt'], /\/borsa\/misir\.html\n/);
  assert.match(c['llms.txt'], /## Konu sayfaları/);
});

test('borsa fiyat geçmişi birikir, aynı gün yeniden yazılır, ürün sayfasında son günler tablosu çıkar', () => {
  const borsaliIndex = dosyalar['index.html'].replace('</body>', '<section class="bolum borsa" id="borsa"><span id="borsa-guncel"></span><div class="borsa-izgara" id="borsa-tablolar"></div></section></body>');
  const bo = (g, a, b) => ({ guncelleme: g, borsalar: [{ ad: 'Adana Ticaret Borsası', tarih: g, kaynak: 'https://adanatb.org.tr/', satirlar: [{ urun: 'Mısır', enAz: a, enCok: b }] }] });
  const d = Object.assign({}, dosyalar, { 'index.html': borsaliIndex });
  const ilk = uret({ icerik: Object.assign({}, icerik, { borsa: bo('2026-11-27', '14,00', '15,00') }), dosyalar: d, bugun: '2026-11-29' }).dosyalar;
  assert.match(ilk['borsa/misir.html'], /tarihinden itibaren birikiyor/);
  const g1 = JSON.parse(ilk['haber/borsa-gecmis.json']);
  assert.strictEqual(g1.kayitlar.length, 1);
  const ikinci = uret({ icerik: Object.assign({}, icerik, { borsa: bo('2026-11-28', '14,50', '15,50') }), dosyalar: Object.assign({}, d, { 'haber/borsa-gecmis.json': ilk['haber/borsa-gecmis.json'] }), bugun: '2026-11-29' }).dosyalar;
  const g2 = JSON.parse(ikinci['haber/borsa-gecmis.json']);
  assert.deepStrictEqual(g2.kayitlar.map((k) => k.tarih), ['2026-11-27', '2026-11-28']);
  assert.match(ikinci['borsa/misir.html'], /Son 30 gün: mısır/);
  assert.match(ikinci['borsa/misir.html'], /14,50<\/td><td class="sayi">15,50/);
  const tekrar = uret({ icerik: Object.assign({}, icerik, { borsa: bo('2026-11-28', '14,60', '15,60') }), dosyalar: Object.assign({}, d, { 'haber/borsa-gecmis.json': ikinci['haber/borsa-gecmis.json'] }), bugun: '2026-11-29' }).dosyalar;
  const g3 = JSON.parse(tekrar['haber/borsa-gecmis.json']);
  assert.strictEqual(g3.kayitlar.length, 2, 'aynı gün iki kez eklenmez');
  assert.strictEqual(g3.kayitlar[1].urunler.misir.en, 14.6);
});

test('narenciye hal fiyatları: ürün sayfası, bant, geçmiş ve narenciye yazısına bağlantı', () => {
  const hal = { guncelleme: '2026-11-30', ad: 'Mersin Büyükşehir Belediyesi hal fiyatları', kaynak: 'https://www.mersin.bel.tr/hal-fiyatlari', satirlar: [
    { sube: 'MERKEZ', urun: 'LİMON', cins: 'ENTER', tur: 'GELENEKSEL(KONVANSİYONEL)', enAz: 4, enCok: 10, ort: 5.73 },
    { sube: 'TARSUS', urun: 'LİMON', cins: 'DİĞER', tur: 'GELENEKSEL(KONVANSİYONEL)', enAz: 3, enCok: 7, ort: 4.49 },
    { sube: 'MERKEZ', urun: 'MANDALİNA', cins: 'RİZE', tur: 'İYİ TARIM', enAz: 3, enCok: 15, ort: 7.18 }] };
  const ek = [{ id: '2026-11-27-narenciye-dalda', tur: 'haber', tarih: '2026-11-27', kategori: 'sorunlar', baslik: 'Narenciye dalda kaldı', ozet: 'Üretici zor durumda.', govde: ['Metin.'] }];
  const c = uret({ icerik: Object.assign({}, icerik, { yazilar: icerik.yazilar.concat(ek) }), dosyalar: Object.assign({}, dosyalar, { 'haber/hal.json': JSON.stringify(hal) }), bugun: '2026-11-30' }).dosyalar;
  const l = c['borsa/limon.html'];
  assert.match(l, /<title>Limon fiyatı bugün: Mersin ve Tarsus \| Çukurova Defteri<\/title>/);
  assert.match(l, /limonun kilosu ortalama Merkez halinde 5,73 lira, Tarsus halinde 4,49 lira işlem gördü/);
  assert.match(l, /<td>Tarsus<\/td><td>Diğer<\/td><td>Geleneksel<\/td>/);
  assert.match(c['borsa/mandalina.html'], /<td>İyi tarım<\/td>/);
  assert.ok(!('borsa/portakal.html' in c), 'satırı olmayan ürüne sayfa açılmaz');
  assert.match(c['yazi/2026-11-27-narenciye-dalda.html'], /href="\/borsa\/limon\.html">Güncel narenciye hal fiyatları/);
  assert.match(c['haber/yazilar-sitemap.txt'], /\/borsa\/limon\.html\n/);
  assert.strictEqual(JSON.parse(c['haber/borsa-gecmis.json']).kayitlar[0].urunler.limon.en, 4.49);
});

test('arama başlığı 60 karakteri geçmez, H1 uzun kalabilir', () => {
  const uzun = 'Müstahsil makbuzu stopaj oranları: borsada tescilli yüzde 2, tescilsiz yüzde 4 | Çukurova Defteri';
  const k = kisaTitle(uzun);
  assert.ok(k.length <= 60, k);
  assert.match(k, /Çukurova Defteri/);
  assert.equal(kisaTitle('Kısa başlık | Çukurova Defteri'), 'Kısa başlık | Çukurova Defteri');
  const c = uret({ icerik, dosyalar, bugun: '2026-11-29' }).dosyalar;
  const s = c['yazi/2026-11-29-a.html'];
  assert.match(s, /<title>Başlık &lt;A&gt; \| Çukurova Defteri<\/title>/);
});

test('Adana hali sayfası resmi kaynağı ve tarihi yazar, fiyat uydurmaz', () => {
  const veri = { guncelleme: '2026-11-30', ad: 'Adana Büyükşehir Belediyesi hal fiyatları', kaynak: 'https://www.adana.bel.tr/tr/hal-fiyat-listesi', bulten: 'https://www.adana.bel.tr/tr/hal-detay/2792', bultenBaslik: '30/11/2026 Tarihli Günlük Raiç Bedeli', not: 'Toptan rayiç.', satirlar: [{ urun: 'LİMON(MAYER)', birim: 'KG', enAz: 3, enCok: 7 }] };
  const c = uret({ icerik, dosyalar: Object.assign({}, dosyalar, { 'haber/adana-hal.json': JSON.stringify(veri) }), bugun: '2026-11-29' }).dosyalar;
  const s = c['hal/adana.html'];
  assert.match(s, /hal-detay\/2792/);
  assert.match(s, /LİMON\(MAYER\)/);
  assert.match(s, /3,00/);
  assert.match(s, /7,00/);
  assert.match(s, /30 Kasım 2026/);
  assert.match(c['sitemap.xml'], /\/hal\/adana\.html/);
});

test('destek konusu sayfasında yattı mı / ne kadar kutusu resmi kaynaklıdır', () => {
  const c = uret({ icerik, dosyalar, bugun: '2026-11-29' }).dosyalar;
  const s = c['konu/tarimsal-destek-odemeleri.html'];
  assert.match(s, /Destek yattı mı, ne kadar alırım\?/);
  assert.match(s, /11781 sayılı Cumhurbaşkanı Kararı/);
  assert.match(s, /367 lira/);
  assert.doesNotMatch(s, /Mustafa/);
});

test('ana sayfa hatırlatması yalnız son gününde çıkar, ertesi gün kalkar, yeniden üretim tek kutu bırakır', () => {
  const sablon = dosyalar['index.html'].replace('</body>', '<main></main></body>');
  const girdi = { icerik, dosyalar: Object.assign({}, dosyalar, { 'index.html': sablon }) };
  const bugun = uret(Object.assign({}, girdi, { bugun: '2026-12-01' })).dosyalar['index.html'];
  assert.match(bugun, /id="hayvancilik-destek-2026-1"/);
  assert.match(bugun, /data-son-gun="2026-12-01"/);
  assert.match(bugun, /href="\/yazi\/2026-11-30-rehber-hayvancilik-destekleri-2026\.html"/);
  assert.match(bugun, /1 Aralık 2026 mesai bitiminde kapanıyor/);
  assert.match(bugun, /<!-- ana-sayfa-hatirlatma -->/);
  assert.ok(bugun.indexOf('id="hayvancilik-destek-2026-1"') < bugun.indexOf('<main>'), 'kutu main\'den önce');
  const yeniden = uret(Object.assign({}, girdi, { dosyalar: Object.assign({}, girdi.dosyalar, { 'index.html': bugun }), bugun: '2026-12-01' })).dosyalar['index.html'];
  assert.strictEqual((yeniden.match(/id="hayvancilik-destek-2026-1"/g) || []).length, 1);
  assert.strictEqual(yeniden, bugun);
  const ertesi = uret(Object.assign({}, girdi, { dosyalar: Object.assign({}, girdi.dosyalar, { 'index.html': bugun }), bugun: '2026-12-02' })).dosyalar['index.html'];
  assert.doesNotMatch(ertesi, /id="hayvancilik-destek-2026-1"/);
  assert.doesNotMatch(ertesi, /ana-sayfa-hatirlatma/);
  const once = uret(Object.assign({}, girdi, { bugun: '2026-11-29' })).dosyalar['index.html'];
  assert.doesNotMatch(once, /id="hayvancilik-destek-2026-1"/);
});
