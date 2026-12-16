#!/usr/bin/env node
/* Kategori sayfalarının, arşivin ve llms.txt'nin ham HTML'deki yazı listelerini haber/icerik.json'dan tazeler.
 * Canlı sayfanın kendi kalıbı korunur (eski üreteç haber-seo/uret.js bütün siteye çalıştırılmaz):
 *  - kategori/*.html: #kat-liste kartları, JSON-LD ItemList, #guncel
 *  - arsiv.html: arşiv kuralına göre (haber yayımlandığı günün ertesinde arşive geçer) #arsiv-ozet, #arsiv-liste, #guncel
 *  - son-dakika.html: Ayaz son dakika uyarısı + bugünün haberleri
 *  - llms.txt: toplam yazı, son güncelleme, "Son yazılar" bölümü, Ayaz satırı
 * Gün sınırı Türkiye saatidir; tarih verilmezse bugün kullanılır.
 * Kullanım: node yayin/araclar/liste-sayfa.mjs [YYYY-AA-GG] */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://www.cukurovadefteri.com';
const SITE_ADI = 'Çukurova Defteri';
const burasi = dirname(fileURLToPath(import.meta.url));
const kok = resolve(burasi, '../site');
const { KATAD, kisaAciklama, arsivdeMi } = createRequire(import.meta.url)(resolve(burasi, '../../haber-seo/uret.js'));
const bugun = process.argv[2] || new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(bugun)) { console.error('tarih YYYY-AA-GG olmalı'); process.exit(1); }
const icerik = JSON.parse(readFileSync(join(kok, 'haber/icerik.json'), 'utf8'));
const hepsi = (icerik.yazilar || []).slice().sort((a, b) => (b.tarih || '').localeCompare(a.tarih || '') || (b.id || '').localeCompare(a.id || ''));

const esc = (t) => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tarih = (iso) => { const [y, a, g] = String(iso).slice(0, 10).split('-').map(Number); return g + ' ' + AY[a - 1] + ' ' + y; };
const ayAd = (iso) => { const [y, a] = String(iso).slice(0, 10).split('-').map(Number); return AY[a - 1] + ' ' + y; };
const yaziYolu = (y) => '/yazi/' + y.id + '.html';
const katAd = (y) => KATAD[y.kategori] || y.etiket || (y.tur === 'kose' ? 'Köşe yazısı' : 'Haber');
const katLink = (y) => (y.kategori ? '/kategori/' + y.kategori + '.html' : '/#haberler');

/* id'li bir öğenin içini, iç içe aynı etiketleri sayarak değiştirir. */
function kabiDoldur(html, id, ic) {
  const bas = html.search(new RegExp('<(\\w+)[^>]*\\bid="' + id + '"[^>]*>'));
  if (bas < 0) return null;
  const etiket = /^<(\w+)/.exec(html.slice(bas))[1];
  const acilis = html.indexOf('>', bas) + 1;
  const re = new RegExp('<' + etiket + '\\b|</' + etiket + '>', 'g');
  re.lastIndex = acilis;
  let derin = 1, m;
  while ((m = re.exec(html))) { derin += m[0][1] === '/' ? -1 : 1; if (!derin) break; }
  if (!m) throw new Error('kapanmayan öğe: #' + id);
  return html.slice(0, acilis) + ic + html.slice(m.index);
}
const doldur = (html, id, ic, ad) => { const s = kabiDoldur(html, id, ic); if (s === null) throw new Error(ad + ': #' + id + ' yok'); return s; };
const varsaDoldur = (html, id, ic) => kabiDoldur(html, id, ic) ?? html;
const guncel = 'İçerik son güncelleme: ' + esc(tarih(icerik.guncelleme || bugun));
const ozet = [];

/* 1) Kategori sayfaları: kategori.js ile aynı süzgeç ve kart */
const katKart = (y) => '<article class="haber">' + (y.dizi ? '<p class="dizi-etiket">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</p>' : '') +
  '<h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p><p class="ara">' + esc(tarih(y.tarih)) +
  (y.yer ? ' · ' + esc(y.yer) : '') + (y.yazar ? ' · ' + esc(y.yazar) : '') + '</p></article>';
for (const ad of readdirSync(join(kok, 'kategori')).filter((f) => f.endsWith('.html'))) {
  const id = ad.slice(0, -5), yol = join(kok, 'kategori', ad);
  let html = readFileSync(yol, 'utf8');
  const liste = hepsi.filter((y) => y.kategori === id || (y.ekKategoriler || []).includes(id));
  html = doldur(html, 'kat-liste', liste.map(katKart).join('') || '<p class="yer-tutucu">Bu kategoride henüz yazı yok.</p>', ad);
  html = varsaDoldur(html, 'guncel', guncel);
  const ldRe = /<script type="application\/ld\+json">(\{"@context":"https:\/\/schema.org","@graph":\[\{"@type":"CollectionPage"[\s\S]*?)<\/script>/;
  const m = ldRe.exec(html);
  if (m) {
    const ld = JSON.parse(m[1]);
    const sayfa = ld['@graph'][0];
    sayfa.dateModified = liste[0] ? liste[0].tarih : icerik.guncelleme;
    sayfa.mainEntity = { '@type': 'ItemList', numberOfItems: liste.length,
      itemListElement: liste.slice(0, 50).map((y, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + yaziYolu(y), name: y.baslik })) };
    html = html.replace(m[0], () => '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>');
  }
  writeFileSync(yol, html);
  ozet.push('kategori/' + id + ': ' + liste.length + ' yazı');
}

/* 2) Arşiv: arsiv.js ile aynı ay/gün kümeleri ve kartlar */
{
  const yol = join(kok, 'arsiv.html');
  let html = readFileSync(yol, 'utf8');
  const liste = hepsi.filter((y) => arsivdeMi(y, bugun));
  const aylar = [];
  for (const y of liste) {
    const ay = ayAd(y.tarih), gun = tarih(y.tarih);
    if (!aylar.length || aylar.at(-1).ad !== ay) aylar.push({ ad: ay, sayi: 0, gunler: [] });
    const A = aylar.at(-1);
    if (!A.gunler.length || A.gunler.at(-1).ad !== gun) A.gunler.push({ ad: gun, yazilar: [] });
    A.gunler.at(-1).yazilar.push(y); A.sayi += 1;
  }
  const kart = (y) => '<article class="haber"><h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) +
    '</p><p class="ara"><span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y)) + '</a></span> · ' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p></article>';
  const ic = aylar.map((A, i) => '<details class="arsiv-ay-blok"' + (i === 0 ? ' open' : '') + '><summary><h2 class="arsiv-ay">' + esc(A.ad) + '<span class="arsiv-say">' + A.sayi + ' yazı</span></h2></summary>' +
    A.gunler.map((G, k) => '<details class="arsiv-gun"' + (i === 0 && k === 0 ? ' open' : '') + '><summary><span class="arsiv-gun-ad">' + esc(G.ad) + '<span class="arsiv-say">' + G.yazilar.length + ' yazı</span></span></summary>' + G.yazilar.map(kart).join('') + '</details>').join('') +
    '</details>').join('');
  html = doldur(html, 'arsiv-ozet', liste.length ? 'Her haber yayımlandığı günün ertesinde arşive geçer. Daha eski ' + liste.length + ' yazı burada, ay ay ve gün gün sıralıdır.' : 'Şu an arşive geçmiş yazı yok. Bugünün yazıları ana sayfada duruyor.', 'arsiv');
  html = doldur(html, 'arsiv-liste', ic || '<p class="yer-tutucu">Bu süzgeçte yazı yok.</p>', 'arsiv');
  html = varsaDoldur(html, 'guncel', guncel);
  /* Akıllı Tarla'dan son yazılar: en yeni iki yazı */
  const tek = hepsi.filter((y) => y.kategori === 'teknoloji').slice(0, 2);
  html = html.replace(/(<h2 id="arsiv-son-teknoloji">[^<]*<\/h2>\s*<ul>)[\s\S]*?(<\/ul>)/, (_, a, b) => a + tek.map((y) => '<li><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></li>').join('') + b);
  writeFileSync(yol, html);
  ozet.push('arsiv: ' + liste.length + ' yazı arşivde, ' + (hepsi.length - liste.length) + ' yazı bugünün');
}

/* 3) llms.txt */
{
  const yol = join(kok, 'llms.txt');
  if (existsSync(yol)) {
    let t = readFileSync(yol, 'utf8');
    const satir = (y) => '- [' + y.baslik + '](' + SITE + yaziYolu(y) + '): ' + kisaAciklama(y.ozet, 200);
    t = t.replace(/Son güncelleme: [0-9-]+\. Toplam \d+ yazı\./, 'Son güncelleme: ' + (icerik.guncelleme || bugun) + '. Toplam ' + hepsi.length + ' yazı.');
    t = t.replace(/(## Son yazılar\n\n)[\s\S]*?(\n\n## )/, (_, a, b) => a + hepsi.filter((y) => !y.dizi).slice(0, 25).map(satir).join('\n') + b);
    const ayaz = /var AYAZ_LLMS = '([^']*)'/.exec(readFileSync(resolve(burasi, '../../haber-seo/uret.js'), 'utf8'));
    if (ayaz) t = t.replace(/(- \[Ayaz: Don ve Kuraklık Bülteni\]\([^)]*\): ).*/, (_, a) => a + ayaz[1]);
    writeFileSync(yol, t);
    ozet.push('llms.txt: ' + hepsi.length + ' yazı');
  }
}

/* 4) Son dakika sayfası: Ayaz son dakika uyarısı + bugünün bütün haberleri (dünkü haber arşive geçer).
 * Kalıp canlı kategori sayfasıdır (kategori/dunyadan.html); başlık, açıklama, adres ve liste bu sayfaya göre yazılır. */
{
  const yol = join(kok, 'son-dakika.html'), url = SITE + '/son-dakika.html';
  let html = readFileSync(join(kok, 'kategori/dunyadan.html'), 'utf8');
  const title = 'Son dakika tarım haberleri: Çukurova, ayaz ve don uyarıları';
  const aciklama = 'Bugün yayımlanan tarım ve hayvancılık haberleri, Ayaz don ve kuraklık uyarıları. Haberler yayımlandığı günün ertesinde Arşiv\'e geçer.';
  const rep = (re, yeni, ad) => { if (!re.test(html)) throw new Error('son-dakika kalıbı: ' + ad); html = html.replace(re, () => yeni); };
  rep(/<title>[^<]*<\/title>/, '<title>' + esc(title) + '</title>', 'title');
  rep(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(aciklama) + '">', 'description');
  rep(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">', 'og:title');
  rep(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(aciklama) + '">', 'og:description');
  rep(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + url + '">', 'canonical');
  rep(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + url + '">', 'og:url');
  html = doldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · Son dakika', 'son-dakika');
  html = doldur(html, 'kat-baslik', 'Son dakika', 'son-dakika');
  html = doldur(html, 'kat-ozet', 'Bugün (' + esc(tarih(bugun)) + ') yayımlanan haberler ve Ayaz don uyarıları. Her haber yayımlandığı günün ertesinde <a href="/arsiv.html">Arşiv</a>\'e geçer.', 'son-dakika');
  const ana = readFileSync(join(kok, 'index.html'), 'utf8');
  const ayaz = (/<!-- ayaz-sondakika -->([\s\S]*?)<!-- \/ayaz-sondakika -->/.exec(ana) || [])[1] || '';
  const taze = hepsi.filter((y) => !arsivdeMi(y, bugun));
  const kart = (y) => '<article class="haber"><h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) +
    '</p><p class="ara"><span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y)) + '</a></span> · ' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p></article>';
  const liste = taze.length ? taze : hepsi.slice(0, 6);
  html = doldur(html, 'kat-liste', ayaz + (taze.length ? '' : '<p class="yer-tutucu" style="grid-column:1/-1">Bugün henüz yeni haber yayımlanmadı. Son yazılar:</p>') + liste.map(kart).join(''), 'son-dakika');
  html = varsaDoldur(html, 'guncel', guncel);
  const ldRe = /<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@graph":\[\{"@type":"CollectionPage"[\s\S]*?<\/script>/;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url, url, name: title + ' | ' + SITE_ADI, description: aciklama, inLanguage: 'tr-TR', dateModified: bugun, isPartOf: { '@id': SITE + '/#site' },
      mainEntity: { '@type': 'ItemList', numberOfItems: liste.length, itemListElement: liste.map((y, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + yaziYolu(y), name: y.baslik })) } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Son dakika', item: url }] }] };
  rep(ldRe, '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>', 'JSON-LD');
  html = html.replace(/(<nav class="menu" aria-label="Bölümler">[\s\S]*?<\/nav>)/, (m) =>
    m.replace(/ aria-current="page"/g, '').split('<a href="/son-dakika.html"').join('<a href="/son-dakika.html" aria-current="page"'));
  writeFileSync(yol, html);
  const haritaYol = join(kok, 'sitemap.xml');
  let harita = readFileSync(haritaYol, 'utf8');
  harita = harita.includes('<loc>' + url + '</loc>')
    ? harita.replace(new RegExp('(<loc>' + url.replace(/[.\/]/g, '\\$&') + '</loc>\\s*<lastmod>)[^<]*'), '$1' + bugun)
    : harita.replace('</urlset>', '  <url><loc>' + url + '</loc><lastmod>' + bugun + '</lastmod></url>\n</urlset>');
  writeFileSync(haritaYol, harita);
  ozet.push('son-dakika: ' + taze.length + ' bugünün haberi' + (ayaz ? ' + Ayaz uyarısı' : ''));
}
console.log(ozet.join('\n'));
