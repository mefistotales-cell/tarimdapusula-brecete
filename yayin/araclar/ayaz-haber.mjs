#!/usr/bin/env node
/* Ayaz son dakika haberi: bülten her güncellendiğinde (günde iki kez) bölge bölge, çiftçi diliyle uyarı haberi yazar.
 *   yayin/site/ayaz/uyari/<tarih>.html     günün haberi (sabah yazılır, akşam güncellenir; NewsArticle şeması)
 *   yayin/site/ayaz/uyari/index.html       uyarı arşivi
 *   yayin/site/ayaz/uyari/liste.json       arşiv listesi
 *   yayin/site/ayaz/uyari/site-haritasi.xml ve haber-haritasi.xml (Google Haberler, son 2 gün)
 *   index.html içindeki <!-- ayaz-sondakika --> işaretine son dakika kartı
 * Kullanım: node yayin/araclar/ayaz-haber.mjs   (yayin/site/ayaz/gunluk.json okunur; önce ayaz-sayfa.mjs çalışır)
 * Sayılar bültenden gelir; bu betik yeni tahmin üretmez. */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://www.cukurovadefteri.com';
const kok = resolve(dirname(fileURLToPath(import.meta.url)), '../site');
const b = JSON.parse(readFileSync(join(kok, 'ayaz/gunluk.json'), 'utf8'));
if (!b.tarih || !b.uretildi || !Array.isArray(b.iller)) { console.error('Bülten eksik; haber yazılmadı'); process.exit(1); }

/* ---------------------------------------------------------------- yardımcılar */
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const c = (v, h = 1) => (v == null ? '–' : v.toFixed(h).replace('.', ',').replace('-', '−'));
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const tarihNesne = (iso) => new Date(iso + 'T12:00:00Z');
const uzunTarih = (iso) => { const d = tarihNesne(iso); return d.getUTCDate() + ' ' + AY[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
const kisaTarih = (iso) => { const d = tarihNesne(iso); return d.getUTCDate() + ' ' + AY[d.getUTCMonth()]; };
const geceAdi = (iso) => { const d = tarihNesne(iso); return GUN[d.getUTCDay()] + ' gecesi (' + d.getUTCDate() + ' ' + AY[d.getUTCMonth()] + ')'; };
const geceKisa = (iso) => GUN[tarihNesne(iso).getUTCDay()] + ' gecesi';
const saat = (b.uretildi || '').slice(11, 16);
const SIRA = { yuksek: 3, orta: 2, dusuk: 1, veri_yok: 0 };
const yer = (n) => n.ad.replace(/ \(merkez\)$/, '');
/* Bulunma eki: son ünlüye göre -da/-de, sert ünsüzle bitiyorsa -ta/-te (Ceyhan’da, Erdemli’de, Mut’ta, Silifke’de) */
function bulunma(ad) {
  const k = ad.toLocaleLowerCase('tr');
  const unlu = [...k].reverse().find((h) => 'aıoueiöü'.includes(h)) || 'a';
  const sert = 'fstkçşhp'.includes(k[k.length - 1]);
  return ad + '’' + (sert ? 't' : 'd') + ('aıou'.includes(unlu) ? 'a' : 'e');
}

/* Bölge adı bültendeki illerden: Osmaniye'den yalnız Kadirli izlenir. */
const ilAdlari = b.iller.map((il) => (il.il === 'Osmaniye' && il.noktalar.length === 1 ? yer(il.noktalar[0]) : il.il));
const BOLGE = ilAdlari.length > 1 ? ilAdlari.slice(0, -1).join(', ') + ' ve ' + ilAdlari[ilAdlari.length - 1] : ilAdlari[0];
const BOLGE_KISA = ilAdlari.join(', ');
const noktalar = b.iller.flatMap((il) => il.noktalar.map((n) => ({ ...n, il: il.il })));
const riskGeceleri = (n) => ((n.don && n.don.geceler) || []).filter((g) => g.seviye === 'yuksek' || g.seviye === 'orta');
const enKotu = (n) => riskGeceleri(n).sort((x, y) => (SIRA[y.seviye] - SIRA[x.seviye]) ||
  ((y.ens ? y.ens.don_olasilik_yuzde : -1) - (x.ens ? x.ens.don_olasilik_yuzde : -1)) || (x.en_dusuk_c - y.en_dusuk_c))[0];
const olasilik = (g) => (g.ens ? '%' + g.ens.don_olasilik_yuzde : null);
const RISK_AD = { yuksek: 'yüksek don riski', orta: 'ayaz riski (2 °C altı)' };

function kisaCumle(g) {
  return (g.ens ? 'don ihtimali %' + g.ens.don_olasilik_yuzde + ', ' : '') + 'en düşük ' + c(g.en_dusuk_c) + ' °C' +
    (g.uyum && g.uyum.celiski ? ' (modeller ayrışıyor)' : g.acik_sakin ? ' (açık ve rüzgârsız gece)' : '');
}
const HUCRE_AD = { yuksek: 'Yüksek', orta: 'Ayaz' };
function tablo(ns, adFn) {
  const geceler = [...new Set(ns.flatMap((n) => ((n.don && n.don.geceler) || []).map((g) => g.gece)))].sort();
  return '<table class="ayaz-tablo"><thead><tr><th scope="col">Yer</th>' + geceler.map((g) => '<th scope="col">' + esc(['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'][tarihNesne(g).getUTCDay()] + ' ' + tarihNesne(g).getUTCDate()) + '</th>').join('') + '</tr></thead><tbody>' +
    ns.map((n) => '<tr><th scope="row">' + esc(adFn(n)) + '</th>' + geceler.map((gc) => {
      const g = ((n.don && n.don.geceler) || []).find((x) => x.gece === gc);
      if (!g) return '<td>–</td>';
      if (SIRA[g.seviye] < 2) return '<td>' + c(g.en_dusuk_c) + '°</td>';
      return '<td class="' + g.seviye + '"><strong>' + HUCRE_AD[g.seviye] + '</strong> ' + (g.ens ? '%' + g.ens.don_olasilik_yuzde + ' · ' : '') + c(g.en_dusuk_c) + '°</td>';
    }).join('') + '</tr>').join('') + '</tbody></table>';
}

function geceCumle(g) {
  const p = [];
  if (g.ens) p.push('don ihtimali %' + g.ens.don_olasilik_yuzde + (g.ens.ayaz_olasilik_yuzde > g.ens.don_olasilik_yuzde ? ', 2 °C altına düşme ihtimali %' + g.ens.ayaz_olasilik_yuzde : ''));
  p.push('en olası en düşük ' + c(g.en_dusuk_c) + ' °C' + (g.saat ? ' (saat ' + g.saat + ')' : ''));
  if (g.acik_sakin) p.push('açık ve rüzgârsız gece, bitki üstünde don daha olası');
  if (g.uyum && g.uyum.celiski) p.push('modeller ayrışıyor, belirsizlik yüksek');
  return p.join('; ');
}

/* ---------------------------------------------------------------- içerik */
const ilceler = noktalar.filter((n) => n.tur !== 'koy');
const koyler = noktalar.filter((n) => n.tur === 'koy');
const riskliIlce = ilceler.filter((n) => enKotu(n)).sort((x, y) => {
  const a = enKotu(x), d = enKotu(y);
  return (SIRA[d.seviye] - SIRA[a.seviye]) || ((d.ens ? d.ens.don_olasilik_yuzde : -1) - (a.ens ? a.ens.don_olasilik_yuzde : -1));
});
const yuksekSay = ilceler.filter((n) => riskGeceleri(n).some((g) => g.seviye === 'yuksek')).length;
const ortaSay = riskliIlce.length - yuksekSay;
const ilkGece = (ilceler[0] && ilceler[0].don && ilceler[0].don.geceler[0] || {}).gece;

/* Başlık: en riskli üç yer, yoksa durum cümlesi */
const ilk3 = riskliIlce.slice(0, 3).map(yer);
const baslik = riskliIlce.length
  ? 'Ayaz uyarısı ' + kisaTarih(b.tarih) + ': ' + ilk3.slice(0, -1).concat(bulunma(ilk3[ilk3.length - 1])).join(', ').replace(/, ([^,]*)$/, ' ve $1') + ' don riski'
  : 'Ayaz bülteni ' + kisaTarih(b.tarih) + ': Önümüzdeki 5 gecede don beklenmiyor';
const enRiskli = riskliIlce[0];
const ozet = riskliIlce.length
  ? 'Ayaz erken uyarı sistemi ' + uzunTarih(b.tarih) + ' saat ' + saat + ' bülteninde önümüzdeki 5 gece için ' +
    (yuksekSay ? yuksekSay + ' ilçede yüksek don riski' : '') + (yuksekSay && ortaSay ? ', ' : '') + (ortaSay ? ortaSay + ' ilçede ayaz riski' : '') +
    ' görüyor. En riskli yer ' + yer(enRiskli) + ': ' + geceKisa(enKotu(enRiskli).gece) +
    (enKotu(enRiskli).ens ? ' don ihtimali %' + enKotu(enRiskli).ens.don_olasilik_yuzde : ' en düşük ' + c(enKotu(enRiskli).en_dusuk_c) + ' °C') + '.'
  : 'Ayaz erken uyarı sistemi ' + uzunTarih(b.tarih) + ' saat ' + saat + ' bülteninde ' + BOLGE + '’da önümüzdeki 5 gece için don ya da ayaz riski görmüyor.';

let govde = '';
/* Bu gece */
const buGece = ilceler.map((n) => ({ n, g: ((n.don && n.don.geceler) || []).find((g) => g.gece === ilkGece) }))
  .filter((x) => x.g && SIRA[x.g.seviye] >= 2).sort((x, y) => (SIRA[y.g.seviye] - SIRA[x.g.seviye]) || (x.g.en_dusuk_c - y.g.en_dusuk_c));
govde += '<h2>Bu gece: ' + esc(ilkGece ? geceAdi(ilkGece) : '') + '</h2>';
govde += buGece.length
  ? '<ul>' + buGece.map(({ n, g }) => '<li><strong>' + esc(yer(n)) + ' (' + esc(n.il) + ')</strong>: ' + esc(RISK_AD[g.seviye]) + ', ' + esc(kisaCumle(g)) + '.</li>').join('') + '</ul>'
  : '<p>Bu gece hiçbir ilçede don ya da ayaz riski beklenmiyor.</p>';

/* Bölge bölge, 5 gece */
govde += '<h2>Bölge bölge 5 gecelik don durumu</h2><p class="ayaz-aciklama">Tabloda yalnız riskli gecesi olan yerler var. <strong>Yüksek</strong>: 0 °C altı ihtimali %30 ve üstü. <strong>Ayaz</strong>: 2 °C altı ihtimali %30 ve üstü. Yüzde don (0 °C altı) ihtimali, derece en olası gece en düşüğüdür.</p>';
for (const il of b.iller) {
  const ns = ilceler.filter((n) => n.il === il.il);
  const riskli = ns.filter((n) => enKotu(n));
  govde += '<h3>' + esc(il.il) + '</h3>';
  if (riskli.length) govde += tablo(riskli, yer);
  const sakin = ns.filter((n) => !enKotu(n)).map(yer);
  if (sakin.length) govde += '<p>' + (riskli.length ? 'Diğer yerlerde' : 'Hiçbir yerde') + ' don beklenmiyor' + (riskli.length ? ': ' + esc(sakin.join(', ')) : '') + '.</p>';
}

/* Köyler (Tarsus ve diğerleri): ilçe ilçe */
const koyIlce = [...new Set(koyler.map((n) => n.ilce))];
if (koyIlce.length) {
  govde += '<h2>Köy köy</h2>';
  for (const ad of koyIlce) {
    const ks = koyler.filter((n) => n.ilce === ad);
    const riskli = ks.filter((n) => enKotu(n));
    govde += '<h3>' + esc(ad) + ' köyleri</h3>';
    govde += riskli.length
      ? tablo(riskli, (n) => n.ad)
      : '<p>' + esc(ks.map((n) => n.ad).join(', ')) + ': don beklenmiyor.</p>';
    const olc = ks.flatMap((n) => (n.olcum || []).map((o) => ({ n, o })));
    if (olc.length) {
      govde += '<p>Sahadaki ölçüm (Tarsus Ticaret Borsası istasyonları): ' + olc.map(({ n, o }) => {
        const p = [];
        if (o.son && o.son.sicaklik_c != null) p.push('saat ' + o.son.zaman.slice(11, 16) + '’de ' + c(o.son.sicaklik_c) + ' °C');
        if (o.son_gece) p.push('son gece en düşük ' + c(o.son_gece.en_dusuk_c) + ' °C');
        return p.length ? esc(o.istasyon) + ' (' + esc(n.ad) + ' yakını): ' + p.join(', ') : '';
      }).filter(Boolean).join('; ') + '.</p>';
    }
  }
  govde += '<p>Köyler aynı tahmin ızgarasına yakın düştüğü için birbirine benzer değer alır; köyler arasındaki fark esas olarak yükseklikten gelir.</p>';
}

/* Kuraklık: NASA POWER hücresi (~50 km) başına */
const kb = (b.kuraklik_bolgeleri || []).filter((x) => x.kuraklik && SIRA[x.kuraklik.seviye] >= 2);
govde += '<h2>Kuraklık</h2>';
govde += kb.length
  ? '<ul>' + kb.map((x) => '<li><strong>' + esc(x.ilceler.join(', ')) + '</strong> (' + esc(x.iller.join(', ')) + '): son 30 günün su açığı 2001–2025 aynı döneminin ' +
      Math.round(x.kuraklik.yuzdelik) + '. yüzdeliğinde, ' + (x.kuraklik.seviye === 'yuksek' ? 'yüksek' : 'orta') + ' kuraklık. 30 günde ' + c(x.kuraklik.yagis_mm, 0) + ' mm yağış (olağan ' + c(x.kuraklik.iklim_yagis_medyan_mm, 0) + ' mm).</li>').join('') + '</ul>'
  : '<p>' + esc(b.ozet.kuraklik) + '</p>';
govde += '<p>Kuraklık verisi yaklaşık 50 km’lik karelerle geldiği için bölge bölge verilir, köy köy verilmez.</p>';

/* Yağış: 7 günde 30 mm ve üstü beklenen yerler (MET Norway); sınır modelleme seçimidir */
const YAGIS_ESIK = 30;
const yagisli = ilceler.filter((n) => (n.yagis_7g_mm || 0) >= YAGIS_ESIK).sort((x, y) => y.yagis_7g_mm - x.yagis_7g_mm);
govde += '<h2>Yağış</h2>';
govde += yagisli.length
  ? '<p>Önümüzdeki 7 günde ' + YAGIS_ESIK + ' mm ve üstü yağış beklenen yerler: ' + esc(yagisli.map((n) => yer(n) + ' ' + c(n.yagis_7g_mm, 0) + ' mm').join(', ')) + '. Tarla işi, ilaçlama ve hasat planında dikkate alın.</p>'
  : '<p>Önümüzdeki 7 günde hiçbir ilçede ' + YAGIS_ESIK + ' mm’yi aşan yağış beklenmiyor.</p>';

/* Ne yapmalı ve yöntem */
govde += '<h2>Ne yapmalı?</h2><ul>' +
  '<li><strong>Yüksek risk</strong>: 0 °C altına düşme ihtimali %30 veya üstü. Açıktaki fide, sebze ve narenciyede don önlemi alın.</li>' +
  '<li><strong>Ayaz riski</strong>: 2 °C altına düşme ihtimali %30 veya üstü. Açık ve rüzgârsız gecede bitki üstünde don olabilir; hassas ürünü takip edin.</li>' +
  '<li>Resmî uyarılar için <a href="https://www.mgm.gov.tr/" rel="noopener nofollow" target="_blank">Meteoroloji Genel Müdürlüğü</a> duyurularını izleyin.</li></ul>';
govde += '<h2>Bu uyarı nasıl hesaplandı?</h2><p>' + esc(b.uyari_notu) + '</p>' +
  '<p>Bütün noktalar, gece gece tablo ve harita: <a href="/ayaz.html">Ayaz don ve kuraklık bülteni</a>. Önceki uyarılar: <a href="/ayaz/uyari/">Ayaz uyarı arşivi</a>.</p>';

const kaynaklar = (b.kaynaklar || []).map((k) => '<li><a href="' + esc(k.url) + '" target="_blank" rel="noopener nofollow">' + esc(k.ad) + '</a></li>').join('');

/* ---------------------------------------------------------------- sayfa şablonu: sitenin yazı sayfası */
const yaziDizin = join(kok, 'yazi');
const sablonAd = readdirSync(yaziDizin).filter((f) => f.endsWith('.html')).sort().reverse()
  .find((f) => { const t = readFileSync(join(yaziDizin, f), 'utf8'); return t.includes('<!-- statik-sayfa -->') && t.includes('<main id="icerik">'); });
if (!sablonAd) { console.error('Şablon yazı sayfası bulunamadı'); process.exit(1); }
const sablon = readFileSync(join(yaziDizin, sablonAd), 'utf8');
const anaSablon = readFileSync(join(kok, 'index.html'), 'utf8');

/* Belge başlığı markayla birlikte 60 karakteri geçmesin; og:title tam başlıkta kalır. */
function aramaBasligi(baslikT) {
  const ek = ' | Çukurova Defteri';
  if (baslikT.length + ek.length <= 60) return baslikT + ek;
  let govde = baslikT.slice(0, 60 - ek.length - 1).replace(/\s+\S*$/, '');
  if (!govde || govde.length + 1 + ek.length > 60) govde = baslikT.slice(0, 60 - ek.length - 1);
  return govde + '…' + ek;
}
function sayfa({ yol, baslikT, aciklama, bas, govdeHtml, ldJson, tur = 'article' }) {
  const url = SITE + yol;
  const gorsel = SITE + '/assets/og.jpg';
  let h = sablon;
  h = h.replace(/<title>[^<]*<\/title>/, '<title>' + esc(aramaBasligi(baslikT)) + '</title>');
  h = h.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(aciklama) + '">');
  h = h.replace(/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="' + tur + '">');
  h = h.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(baslikT) + '">');
  h = h.replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(aciklama) + '">');
  const a = h.indexOf('<!-- statik-sayfa -->'), z = h.indexOf('<!-- /statik-sayfa -->');
  h = h.slice(0, a) + '<!-- statik-sayfa -->\n' + bas + '\n<script type="application/ld+json">' + JSON.stringify(ldJson).replace(/</g, '\\u003c') + '</script>\n' +
    '<link rel="canonical" href="' + url + '">\n<meta property="og:url" content="' + url + '">\n' +
    '<meta property="og:image" content="' + gorsel + '">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n' +
    '<meta property="og:image:alt" content="' + esc(baslikT) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="' + gorsel + '">\n' +
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">\n' +
    '<script>document.documentElement.classList.add(\'js\');document.addEventListener(\'DOMContentLoaded\',function(){if(window.CD_REKLAM&&CD_REKLAM.yaziyaKoy)CD_REKLAM.yaziyaKoy();var b=document.getElementById(\'kopyala\');if(b)b.addEventListener(\'click\',function(){try{navigator.clipboard.writeText(location.href);b.textContent=\'Kopyalandı\';}catch(e){}});});</script>\n' +
    h.slice(z);
  /* Stil ve betik sürümleri ana sayfayla aynı olsun (şablon yazı eski sürümü taşıyabilir) */
  for (const d of ['haber/anasayfa.css', 'haber/reklam.js']) {
    const v = (anaSablon.match(new RegExp('/' + d.replace(/[.]/g, '\\.') + '\\?v=([^"]+)"')) || [])[1];
    if (v) h = h.replace(new RegExp('/' + d.replace(/[.]/g, '\\.') + '\\?v=[^"]+"', 'g'), '/' + d + '?v=' + v + '"');
  }
  const m1 = h.indexOf('<main id="icerik">'), m2 = h.indexOf('</main>');
  h = h.slice(0, m1) + '<main id="icerik">\n  <div class="kap">\n' + govdeHtml + '\n  </div>\n' + h.slice(m2);
  return h;
}

const KURULUS = { '@id': SITE + '/#kurulus' };
const haberYolu = '/ayaz/uyari/' + b.tarih + '.html';
const haberUrl = SITE + haberYolu;
const dizin = join(kok, 'ayaz/uyari');
mkdirSync(dizin, { recursive: true });
const listeYol = join(dizin, 'liste.json');
const liste = existsSync(listeYol) ? JSON.parse(readFileSync(listeYol, 'utf8')) : [];
const onceki = liste.find((x) => x.tarih === b.tarih);
const yayin = onceki ? onceki.yayin : b.uretildi;
const metin = govde.replace(/<[^>]+>/g, ' ');
const paylasMetin = encodeURIComponent(baslik + ' ' + haberUrl);
const haberHtml = '    <article class="yazi" id="yazi"><p class="kırıntı"><a href="/">Ana sayfa</a> · <a href="/ayaz.html">Ayaz</a> · <a href="/ayaz/uyari/">Uyarılar</a></p>' +
  '<p class="ara"><span class="etiket"><a href="/kategori/hava-ve-iklim.html">Hava ve iklim</a></span> · <time datetime="' + esc(yayin) + '">' + uzunTarih(b.tarih) + '</time>' +
  ' · Güncelleme <time datetime="' + esc(b.uretildi) + '">' + saat + '</time> · ' + BOLGE_KISA + ' · Yazan: <a href="/hakkimizda.html" rel="author">Çukurova Defteri</a> (Ayaz erken uyarı sistemi)</p>' +
  '<h1>' + esc(baslik) + '</h1><p class="yazi-ozet">' + esc(ozet) + '</p><div class="govde">' + govde + '</div>' +
  '<aside class="kaynaklar" aria-labelledby="kaynak-baslik"><h2 id="kaynak-baslik">Kaynaklar</h2><ol>' + kaynaklar + '</ol></aside>' +
  '<div class="paylas"><span>Paylaş</span><a href="https://wa.me/?text=' + paylasMetin + '" target="_blank" rel="noopener">WhatsApp</a>' +
  '<a href="https://x.com/intent/post?text=' + encodeURIComponent(baslik) + '&amp;url=' + encodeURIComponent(haberUrl) + '" target="_blank" rel="noopener">X</a>' +
  '<button type="button" id="kopyala">Bağlantıyı kopyala</button></div></article>';
const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'NewsArticle', '@id': haberUrl + '#yazi', mainEntityOfPage: haberUrl, url: haberUrl, headline: baslik, description: ozet, inLanguage: 'tr-TR',
    datePublished: yayin, dateModified: b.uretildi, author: [KURULUS], publisher: KURULUS, articleSection: 'Hava ve iklim',
    wordCount: metin.split(/\s+/).filter(Boolean).length, image: [SITE + '/assets/og.jpg'],
    contentLocation: b.iller.map((il) => il.il).map((name) => ({ '@type': 'Place', name })),
    isBasedOn: (b.kaynaklar || []).map((k) => ({ '@type': 'Dataset', name: k.ad, url: k.url })) },
  { '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: 'Ayaz', item: SITE + '/ayaz.html' },
    { '@type': 'ListItem', position: 3, name: 'Uyarılar', item: SITE + '/ayaz/uyari/' },
    { '@type': 'ListItem', position: 4, name: baslik, item: haberUrl }] }] };
const basEk = '<meta property="article:published_time" content="' + esc(yayin) + '">\n<meta property="article:modified_time" content="' + esc(b.uretildi) + '">\n<meta property="article:section" content="Hava ve iklim">';
writeFileSync(join(kok, haberYolu.slice(1)), sayfa({ yol: haberYolu, baslikT: baslik, aciklama: ozet, bas: basEk, govdeHtml: haberHtml, ldJson: ld }));

/* Arşiv listesi, arşiv sayfası, site haritaları */
const kayit = { tarih: b.tarih, baslik, ozet, yayin, guncelleme: b.uretildi, yol: haberYolu, yuksek: yuksekSay, orta: ortaSay };
/* Eski değer kalmaz: her bültende 5 gece baştan değerlendirilir. Önceki günlerin sayfaları en güncel uyarıya yönlenir
 * (dizine girmez, eski olasılıkları göstermez); listede ve site haritalarında yalnız güncel uyarı kalır. */
const yeniListe = [kayit];
for (const ad of readdirSync(dizin)) {
  const m = /^(\d{4}-\d{2}-\d{2})\.html$/.exec(ad);
  if (!m || m[1] === b.tarih) continue;
  writeFileSync(join(dizin, ad), '<!doctype html>\n<html lang="tr"><head><meta charset="utf-8"><title>Güncel Ayaz uyarısı</title>' +
    '<meta name="robots" content="noindex, follow"><link rel="canonical" href="' + haberUrl + '">' +
    '<meta http-equiv="refresh" content="0; url=' + haberYolu + '"></head><body><p>Bu uyarının yerini güncel değerlendirme aldı: ' +
    '<a href="' + haberYolu + '">' + esc(baslik) + '</a>. Ayaz her bültende önümüzdeki 5 geceyi yeniden hesaplar; eski olasılıklar saklanmaz.</p></body></html>\n');
}
writeFileSync(listeYol, JSON.stringify(yeniListe, null, 1) + '\n');
const arsivHtml = '    <article class="yazi" id="yazi"><p class="kırıntı"><a href="/">Ana sayfa</a> · <a href="/ayaz.html">Ayaz</a></p>' +
  '<h1>Ayaz don uyarıları</h1><p class="yazi-ozet">' + BOLGE + ' için günde iki kez güncellenen don, ayaz, kuraklık ve yağış uyarıları. Her bültende önümüzdeki 5 gece baştan değerlendirilir; önceki değerler saklanmaz, eski uyarılar güncel olana yönlenir.</p>' +
  '<div class="govde"><ul>' + yeniListe.map((x) => '<li><a href="' + esc(x.yol) + '"><strong>' + esc(x.baslik) + '</strong></a><br>' + esc(x.ozet) + '</li>').join('') + '</ul>' +
  '<p>Güncel tablo ve harita: <a href="/ayaz.html">Ayaz don ve kuraklık bülteni</a>.</p></div></article>';
writeFileSync(join(dizin, 'index.html'), sayfa({ yol: '/ayaz/uyari/', baslikT: 'Ayaz don uyarıları: ' + BOLGE_KISA, aciklama: BOLGE + ' için günlük don, ayaz, kuraklık ve yağış uyarıları; bölge bölge, köy köy.',
  bas: '', govdeHtml: arsivHtml, tur: 'website',
  ldJson: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Ayaz don uyarıları', url: SITE + '/ayaz/uyari/', inLanguage: 'tr-TR', publisher: KURULUS,
    mainEntity: { '@type': 'ItemList', itemListElement: yeniListe.slice(0, 30).map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + x.yol, name: x.baslik })) } } }));
writeFileSync(join(dizin, 'site-haritasi.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  '<url><loc>' + SITE + '/ayaz/uyari/</loc><lastmod>' + b.tarih + '</lastmod></url>\n' +
  yeniListe.map((x) => '<url><loc>' + SITE + x.yol + '</loc><lastmod>' + x.guncelleme.slice(0, 10) + '</lastmod></url>').join('\n') + '\n</urlset>\n');
const sinir = new Date(Date.parse(b.uretildi) - 2 * 864e5).toISOString().slice(0, 10);
writeFileSync(join(dizin, 'haber-haritasi.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n' +
  yeniListe.filter((x) => x.tarih >= sinir).map((x) => '<url><loc>' + SITE + x.yol + '</loc><news:news><news:publication><news:name>Çukurova Defteri</news:name><news:language>tr</news:language></news:publication>' +
    '<news:publication_date>' + x.yayin + '</news:publication_date><news:title>' + esc(x.baslik) + '</news:title></news:news></url>').join('\n') + '\n</urlset>\n');

/* Ana sayfa: Son dakika kartı */
const kart = '<article class="haber ayaz-sondakika"><p class="ayaz-sd-etiket"><span>Ayaz · Son dakika</span> <time datetime="' + esc(b.uretildi) + '">' + kisaTarih(b.tarih) + ' ' + saat + '</time></p>' +
  '<h3><a href="' + haberYolu + '">' + esc(baslik) + '</a></h3><p class="ozet">' + esc(ozet) + '</p></article>';
const anaYol = join(kok, 'index.html');
const ana = readFileSync(anaYol, 'utf8');
const anaYeni = ana.replace(/<!-- ayaz-sondakika -->[\s\S]*?<!-- \/ayaz-sondakika -->/, '<!-- ayaz-sondakika -->' + kart + '<!-- /ayaz-sondakika -->');
if (anaYeni === ana && !ana.includes(kart)) { console.error('index.html içinde ayaz-sondakika işareti yok'); process.exit(1); }
writeFileSync(anaYol, anaYeni);
console.log('Ayaz haberi:', haberYolu, '·', baslik);
