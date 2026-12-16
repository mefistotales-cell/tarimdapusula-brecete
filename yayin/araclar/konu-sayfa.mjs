#!/usr/bin/env node
/* Konu sayfalarını (yayin/site/konu/*.html) haber/icerik.json'dan tazeler.
 * Canlı sayfanın kendi kalıbı korunur: yalnızca yazı listesi, "son gelişme", sayı, JSON-LD ItemList ve tarih değişir.
 * Henüz sayfası olmayan konu (ör. Tarım) canlı hayvancılık sayfası kalıp alınarak yeni yazılır; başlık, açıklama,
 * og, canonical, görsel ve yol o konuya göre doldurulur.
 * Konu listesi ve eşleşme kuralları haber-seo/uret.js içindeki KONULAR'dan gelir (tek kaynak).
 * Kullanım: node yayin/araclar/konu-sayfa.mjs */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://www.cukurovadefteri.com';
const SITE_ADI = 'Çukurova Defteri';
const burasi = dirname(fileURLToPath(import.meta.url));
const kok = resolve(burasi, '../site');
const { KONULAR, KATAD, kisaAciklama } = createRequire(import.meta.url)(resolve(burasi, '../../haber-seo/uret.js'));
const icerik = JSON.parse(readFileSync(join(kok, 'haber/icerik.json'), 'utf8'));
const hepsi = (icerik.yazilar || []).slice().sort((a, b) => (b.tarih || '').localeCompare(a.tarih || '') || (b.id || '').localeCompare(a.id || ''));

/* Yeni sayfası açılacak konuların kalıp dışı bilgileri. */
const YENI = {
  tarim: {
    title: 'Tarım haberleri: ürün, hasat, fiyat ve don',
    gorsel: 'manset-cukurova-tarim',
    alt: 'Çukurova ovasında ekili tarlalar',
    altyazi: '<strong>Tarım:</strong> Ürün, hasat, fiyat, don ve kuraklık; Çukurova’dan ve Türkiye’den.'
  }
};

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tarih = (iso) => { const [y, a, g] = String(iso).slice(0, 10).split('-').map(Number); return g + ' ' + AY[a - 1] + ' ' + y; };
const yaziYolu = (y) => '/yazi/' + y.id + '.html';
const katAd = (y) => KATAD[y.kategori] || y.etiket || (y.tur === 'kose' ? 'Köşe yazısı' : 'Haber');
const katLink = (y) => (y.kategori ? '/kategori/' + y.kategori + '.html' : '/#haberler');
const konuYazilari = (k) => hepsi.filter((y) => k.re.test(y.baslik || '') && !(k.haric && k.haric(y)));
const kart = (y) => '<article class="haber"><h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) +
  '</p><p class="ara"><span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y)) + '</a></span> · ' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p></article>';

function degistir(html, re, yeni, ad) {
  if (!re.test(html)) throw new Error('Kalıpta bulunamadı: ' + ad);
  return html.replace(re, () => yeni);
}
/* id'li bir öğenin içini, iç içe aynı etiketleri sayarak değiştirir. */
function kabiDoldur(html, id, ic) {
  const bas = html.search(new RegExp('<(\\w+)[^>]*\\bid="' + id + '"[^>]*>'));
  if (bas < 0) throw new Error('Kalıpta bulunamadı: #' + id);
  const etiket = /^<(\w+)/.exec(html.slice(bas))[1];
  const acilis = html.indexOf('>', bas) + 1;
  const re = new RegExp('<' + etiket + '\\b|</' + etiket + '>', 'g');
  re.lastIndex = acilis;
  let derin = 1, m;
  while ((m = re.exec(html))) { derin += m[0][1] === '/' ? -1 : 1; if (!derin) break; }
  return html.slice(0, acilis) + ic + html.slice(m.index);
}

const kalip = readFileSync(join(kok, 'konu/hayvancilik.html'), 'utf8');
const ozet = [];
for (const k of KONULAR) {
  const yol = join(kok, 'konu', k.id + '.html');
  const yeni = !existsSync(yol);
  if (yeni && !YENI[k.id]) { console.log('atlandı (sayfa yok, kalıp bilgisi yok):', k.id); continue; }
  let html = yeni ? kalip : readFileSync(yol, 'utf8');
  const url = SITE + '/konu/' + k.id + '.html';
  const liste = konuYazilari(k);
  const son = liste[0];
  const aciklama = kisaAciklama(k.ozet);

  if (yeni) {
    const y = YENI[k.id];
    const og = SITE + '/assets/img/og-jpg/' + y.gorsel + '.jpg';
    html = degistir(html, /<title>[^<]*<\/title>/, '<title>' + esc(y.title) + '</title>', 'title');
    html = degistir(html, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(aciklama) + '">', 'description');
    html = degistir(html, /<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(y.title) + '">', 'og:title');
    html = degistir(html, /<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(aciklama) + '">', 'og:description');
    html = degistir(html, /<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + url + '">', 'canonical');
    html = degistir(html, /<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + url + '">', 'og:url');
    html = degistir(html, /<meta property="og:image" content="[^"]*">/, '<meta property="og:image" content="' + og + '">', 'og:image');
    html = degistir(html, /<meta name="twitter:image" content="[^"]*">/, '<meta name="twitter:image" content="' + og + '">', 'twitter:image');
    html = degistir(html, /<figure class="cd-figure[\s\S]*?<\/figure>/,
      '<figure class="cd-figure cd-figure--serit"><div class="cd-figure-media"><picture><source srcset="/assets/img/webp/' + y.gorsel + '.webp" type="image/webp"><img src="/assets/img/og-jpg/' + y.gorsel +
      '.jpg" alt="' + esc(y.alt) + '" width="1200" height="630" loading="eager" fetchpriority="high" decoding="async"></picture></div><figcaption class="cd-figcaption">' + y.altyazi + '</figcaption></figure>', 'figure');
    /* Hayvancılığa özgü kalıcı rehber kutusu yeni konuya taşınmaz. */
    html = html.replace(/\s*<!-- kalici-rehberler -->[\s\S]*?<!-- \/kalici-rehberler -->/, '');
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · Konu · ' + esc(k.ad));
    html = kabiDoldur(html, 'kat-baslik', esc(k.baslik));
    html = kabiDoldur(html, 'kat-ozet', esc(k.ozet));
  }

  /* JSON-LD: CollectionPage + ItemList + BreadcrumbList */
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url, url, name: k.baslik + ' | ' + SITE_ADI, description: aciklama, inLanguage: 'tr-TR',
      dateModified: son ? son.tarih : icerik.guncelleme, isPartOf: { '@id': SITE + '/#site' }, about: { '@type': 'Thing', name: k.ad },
      mainEntity: { '@type': 'ItemList', numberOfItems: liste.length,
        itemListElement: liste.slice(0, 50).map((y, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + yaziYolu(y), name: y.baslik })) } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: k.ad, item: url }] }] };
  html = degistir(html, /<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@graph":\[\{"@type":"CollectionPage"[\s\S]*?<\/script>/,
    '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>', 'JSON-LD');

  /* Liste */
  const digerKonular = KONULAR.filter((x) => x.id !== k.id && (x.id === 'tarim' || existsSync(join(kok, 'konu', x.id + '.html')) || YENI[x.id]))
    .map((x) => '<a href="/konu/' + x.id + '.html">' + esc(x.ad) + '</a>').join(' · ');
  const eskiListe = /<div class="borsa-izgara" id="kat-liste"[^>]*>/.exec(html);
  if (!eskiListe) throw new Error('kat-liste yok: ' + k.id);
  /* Konuya özgü ara kutular (destek yanıtları, hal bağlantıları) olduğu gibi kalsın: yalnızca son gelişme, liste ve diğer konular yazılır. */
  const mevcut = (() => { const s = kabiDoldur(html, 'kat-liste', '\u0000'); const i = s.indexOf('\u0000'); const ic0 = html.slice(i, html.length - (s.length - i - 1)); return ic0; })();
  const araKutular = mevcut.replace(/^<div class="son-gelisme">[\s\S]*?<\/div>/, '').replace(/<div style="grid-column:1\/-1"><h2>Bu konudaki bütün yazılar[\s\S]*$/, '');
  const sonGelisme = son ? '<div class="son-gelisme"><h2>Son gelişme (' + esc(tarih(son.tarih)) + ')</h2><p><a href="' + yaziYolu(son) + '"><b>' + esc(son.baslik) + '</b></a></p><p>' + esc(son.ozet) + '</p></div>' : '';
  const ic = sonGelisme + (yeni ? '' : araKutular) +
    '<div style="grid-column:1/-1"><h2>Bu konudaki bütün yazılar (' + liste.length + ')</h2><div class="haber-izgara diger">' + (liste.map(kart).join('') || '<p class="yer-tutucu">Bu konuda henüz yazı yok.</p>') + '</div></div>' +
    '<p style="grid-column:1/-1">Diğer konular: ' + digerKonular + '</p>';
  html = kabiDoldur(html, 'kat-liste', ic);

  /* Menü: bulunulan sayfayı işaretle */
  html = html.replace(/(<nav class="menu" aria-label="Bölümler">[\s\S]*?<\/nav>)/, (m) =>
    m.replace(/ aria-current="page"/g, '').split('<a href="/konu/' + k.id + '.html"').join('<a href="/konu/' + k.id + '.html" aria-current="page"'));

  writeFileSync(yol, html);
  ozet.push(k.id + ': ' + liste.length + ' yazı' + (yeni ? ' (yeni sayfa)' : ''));
}

/* Site haritası: yeni konu adresi yoksa ekle */
const haritaYol = join(kok, 'sitemap.xml');
let harita = readFileSync(haritaYol, 'utf8');
for (const k of KONULAR) {
  const url = SITE + '/konu/' + k.id + '.html';
  if (existsSync(join(kok, 'konu', k.id + '.html')) && !harita.includes('<loc>' + url + '</loc>'))
    harita = harita.replace('</urlset>', '  <url><loc>' + url + '</loc><lastmod>' + String(icerik.guncelleme || '').slice(0, 10) + '</lastmod></url>\n</urlset>');
}
writeFileSync(haritaYol, harita);
console.log(ozet.join('\n'));
