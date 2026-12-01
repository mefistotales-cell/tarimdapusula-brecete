#!/usr/bin/env node
/* konkordatotakip.org sitesini üretir: node uret.mjs
 * Girdi: icerik/yazilar.json (Wix blogundan araclar/wix-blog-cek.py ile alındı), tokens.css, base.css, sayfa.css.
 * Çıktı: site/ (index.html, yazilar/*.html, 404.html, sitemap.xml, robots.txt, llms.txt, css). */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = dirname(fileURLToPath(import.meta.url));
const CIKTI = join(KOK, 'site');
const SITE = 'https://www.konkordatotakip.org';
const AD = 'Mehmet Salih Şahbaz';
const UNVAN = 'Konkordato Danışmanlığı';
const TEL = '0534 716 32 03';
const TEL_URL = 'tel:+905347163203';
const WA_URL = 'https://wa.me/905347163203';
const EPOSTA = 'bilgi@konkordatotakip.org';
const EPOSTA_2 = 'smmm.sahbaz33@hotmail.com';
const ADRES = 'Anıt Mah., Necip Fazıl Kısakürek Cad., Tarsus / Mersin';
const SURUM = 'k3';
const FOTO = '/img/mehmet-salih-sahbaz-600';
const FOTO_YUZ = '/img/mehmet-salih-sahbaz-yuz-240';
const OG_GORSEL = '/img/og-mehmet-salih-sahbaz.jpg';
const FOTO_ALT = 'Mehmet Salih Şahbaz, Serbest Muhasebeci Mali Müşavir, Tarsus ofisinde';
const portre = ({ tembel = true, sinif = '' } = {}) => `<picture class="${sinif}"><source type="image/webp" srcset="${FOTO}.webp"><img src="${FOTO}.jpg" width="600" height="800" alt="${FOTO_ALT}" decoding="async"${tembel ? ' loading="lazy"' : ' fetchpriority="high"'}></picture>`;
const yuz = () => `<picture class="yazar-foto"><source type="image/webp" srcset="${FOTO_YUZ}.webp"><img src="${FOTO_YUZ}.jpg" width="120" height="120" alt="${FOTO_ALT}" loading="lazy" decoding="async"></picture>`;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tarih = (t) => { const [y, a, g] = String(t).split('-'); return y && a && g ? `${+g} ${AYLAR[+a - 1]} ${y}` : ''; };
const TR = { ç: 'c', ğ: 'g', ı: 'i', i: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', İ: 'i', I: 'i', Ö: 'o', Ş: 's', Ü: 'u' };
const slugla = (s) => s.replace(/[çğıiöşüÇĞİIÖŞÜ]/g, (c) => TR[c]).toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').replace(/-+/g, '-').slice(0, 80).replace(/-$/, '');
const kisaBaslik = (b) => b.replace(/\s*\|\s*Mehmet Salih Şahbaz\s*$/, '').replace(/^Mehmet Salih Şahbaz \| SMMM ve Bilirkişi - Mersin, Tarsus, Adana$/, 'Mehmet Salih Şahbaz kimdir?');
const okuma = (h) => Math.max(1, Math.round(h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
const kisalt = (t, n = 158) => { t = t.replace(/\s+/g, ' ').trim(); if (t.length <= n) return t; const k = t.slice(0, n - 1); return k.slice(0, k.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…'; };

/* Yazılar: Wix sırası yeni-eski; dizinde rehber niteliğindekiler önde. */
const ham = JSON.parse(readFileSync(join(KOK, 'icerik/yazilar.json'), 'utf8'));
const SIRA = ['ticari-hayatta-gercekleri-kabullenmek', 'konkordato-neden-onemli', 'konkordatoya-hazirlik-kontrol-listesi', 'mehmet-salih-sahbaz-ile-konkordato-sureci', 'konkordato-belirtileri', 'konkordato-basvurusu-icin-hangi-belgeler', 'konkordatoda-gecici-muhlet', 'konkordato-oncesi-ve-surecinde', 'konkordato-rehberi-2026', 'tarsus-mersin-ve-adanadaki', 'konkordato-basvurusu-nasil', 'konkordato-sureci-ve-avantajlari', 'konkordato-ile-borc-yonetimi', 'mehmet-salih-sahbaz-kimdir'];
const yazilar = ham.map((y) => ({ ...y, slug: y.ozgun ? y.wixSlug : slugla(y.wixSlug), kisa: kisaBaslik(y.baslik) }))
  .sort((a, b) => SIRA.findIndex((s) => a.slug.startsWith(s)) - SIRA.findIndex((s) => b.slug.startsWith(s)));
const yaziYolu = (y) => `/yazilar/${y.slug}.html`;
const hakkinda = yazilar.find((y) => y.slug.startsWith('mehmet-salih-sahbaz-kimdir'));
const rehberler = yazilar.filter((y) => y !== hakkinda);

/* Haberler: icerik/haberler.json (günlük güncelleme: haber-ekle.mjs, bkz. HABERLER.md). */
const TURLER = { sirket: 'Şirket', mevzuat: 'Mevzuat', karar: 'Karar', istatistik: 'İstatistik', gelisme: 'Gelişme' };
const haberler = JSON.parse(readFileSync(join(KOK, 'icerik/haberler.json'), 'utf8'))
  .filter((h) => TURLER[h.tur] && /^https?:\/\//.test(h.url))
  .sort((a, b) => b.tarih.localeCompare(a.tarih));
const HABER_YOLU = '/haberler/';
const HABER_NOT = 'Haberler basın kaynaklarından derlenmiştir, ayrıntı için kaynağa bakınız.';
const haberMadde = (h, baslikEtiketi = 'h3') => `<li class="haber" data-tur="${h.tur}">
        <p class="haber-ust"><span class="haber-tur haber-tur-${h.tur}">${TURLER[h.tur]}</span><time datetime="${h.tarih}">${tarih(h.tarih)}</time></p>
        <${baslikEtiketi} class="haber-baslik">${esc(h.baslik)}</${baslikEtiketi}>
        ${h.yer ? `<p class="haber-yer">${esc(h.yer)}</p>` : ''}
        <p class="haber-ozet">${esc(h.ozet)}</p>
        <p class="haber-kaynak"><a href="${esc(h.url)}" target="_blank" rel="nofollow noopener">${esc(h.kaynak)}<span class="gizli"> (yeni sekmede açılır)</span></a></p>
      </li>`;

/* Wix'teki iç bağlantıları yeni adreslere çevir. */
const wixHarita = new Map(yazilar.map((y) => [y.wixSlug, yaziYolu(y)]));
function baglantilariCevir(h) {
  return h.replace(/href="([^"]+)"/g, (tam, u) => {
    let d = u.replace(/&amp;/g, '&');
    if (/#SCROLL_TO_BOTTOM$/.test(d)) return 'href="/#iletisim"';
    const m = d.match(/(?:konkordatotakip\.org|mefistotales\.wixsite\.com\/konkordato)\/g-nderi\/([^?#"]+)/);
    if (m) { const s = decodeURIComponent(m[1]); const hedef = wixHarita.get(s) || [...wixHarita].find(([k]) => k.startsWith(s.slice(0, 40)))?.[1]; if (hedef) return `href="${hedef}"`; }
    if (/^https?:\/\//.test(d) && !/konkordatotakip\.org/.test(d)) return `href="${esc(d)}" target="_blank" rel="noopener"`;
    return tam;
  });
}

const kurum = {
  '@type': ['AccountingService', 'ProfessionalService'], '@id': SITE + '/#isletme', name: `${AD} | ${UNVAN}`, url: SITE + '/',
  telephone: '+905347163203', email: EPOSTA, areaServed: ['Tarsus', 'Mersin', 'Adana', 'Türkiye'],
  address: { '@type': 'PostalAddress', streetAddress: 'Anıt Mah., Necip Fazıl Kısakürek Cad.', addressLocality: 'Tarsus', addressRegion: 'Mersin', addressCountry: 'TR' },
  founder: { '@id': SITE + '/#kisi' }, image: SITE + OG_GORSEL
};
const kisi = { '@type': 'Person', '@id': SITE + '/#kisi', name: AD, jobTitle: 'Serbest Muhasebeci Mali Müşavir, Konkordato Komiseri, Bilirkişi', image: SITE + FOTO + '.jpg', worksFor: { '@id': SITE + '/#isletme' }, url: SITE + (hakkinda ? yaziYolu(hakkinda) : '/') };
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

function bas({ baslik, aciklama, yol, ld, tur = 'website', onyukle = '' }) {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(baslik)}</title>
<meta name="description" content="${esc(aciklama)}">
<link rel="canonical" href="${SITE}${yol}">
<meta property="og:type" content="${tur}">
<meta property="og:title" content="${esc(baslik)}">
<meta property="og:description" content="${esc(aciklama)}">
<meta property="og:url" content="${SITE}${yol}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${AD} | ${UNVAN}">
<meta property="og:image" content="${SITE}${OG_GORSEL}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${FOTO_ALT}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f1f2e">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&amp;family=Newsreader:opsz,wght@6..72,400;6..72,500&amp;display=swap" rel="stylesheet">${onyukle}
<link rel="stylesheet" href="/css/site.css?v=${SURUM}">
${jsonLd(ld)}
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust">
  <div class="container ust-ic">
    <a class="imza" href="/"><span class="imza-ad">${AD}</span><span class="imza-is">${UNVAN}</span></a>
    <nav class="ust-nav" aria-label="Ana menü">
      <a href="/#rehberler">Rehberler</a>
      <a href="${HABER_YOLU}">Haberler</a>
      ${hakkinda ? `<a href="${yaziYolu(hakkinda)}">Hakkında</a>` : ''}
      <a class="ust-tel" href="${TEL_URL}">${TEL}</a>
      <a class="dugme dugme-kucuk" href="/#iletisim">Görüşme talep et</a>
    </nav>
  </div>
</header>
<main id="icerik">
`;
}

function son() {
  return `</main>
<footer class="alt">
  <div class="container">
    <p class="alt-ad">${AD}</p>
    <div class="alt-satir">
      <p>${UNVAN}<br>Serbest muhasebeci mali müşavir, konkordato komiseri, bilirkişi</p>
      <p><a href="${TEL_URL}">${TEL}</a><br><a href="mailto:${EPOSTA}">${EPOSTA}</a><br><a href="mailto:${EPOSTA_2}">${EPOSTA_2}</a></p>
      <p>${ADRES}</p>
      <nav aria-label="Alt menü"><a href="/#rehberler">Rehberler</a><br><a href="${HABER_YOLU}">Son konkordato haberleri</a><br>${hakkinda ? `<a href="${yaziYolu(hakkinda)}">Hakkında</a><br>` : ''}<a href="/#iletisim">İletişim</a></nav>
    </div>
    <p class="alt-not">Bu sitedeki yazılar genel bilgilendirme amaçlıdır; hukuki görüş ya da sonuç garantisi değildir. Somut bir dosyanın sonucu yürürlükteki mevzuata ve ilgili mahkemeye bağlıdır. Hukuki başvuru ve temsil avukat tarafından yürütülür.</p>
  </div>
</footer>
<script src="/js/form.js?v=${SURUM}" defer></script>
</body>
</html>
`;
}

const formKart = (baslik) => `
<form class="kart form" id="gorusme-formu" action="/api/gorusme" method="post" novalidate>
  <h3>${baslik}</h3>
  <div class="tuzak" aria-hidden="true"><label>Bu alanı boş bırakın <input name="web" tabindex="-1" autocomplete="off"></label></div>
  <label class="alan"><span>Adınız soyadınız</span><input name="ad" autocomplete="name" required></label>
  <label class="alan"><span>Telefon</span><input name="telefon" type="tel" autocomplete="tel" inputmode="tel" required></label>
  <label class="alan"><span>E-posta (isteğe bağlı)</span><input name="eposta" type="email" autocomplete="email"></label>
  <label class="alan"><span>Kısaca durumunuz</span><textarea name="mesaj" rows="3" required placeholder="İşletmenin faaliyeti, borçların yaklaşık durumu, ne zaman görüşmek istediğiniz"></textarea></label>
  <p class="form-not">Belge ya da gizli ticari kayıt göndermeyin; ilk görüşmede kısaca özetlemeniz yeterli.</p>
  <button class="dugme" type="submit">Görüşme talebini gönder</button>
  <p class="form-durum" role="status" aria-live="polite"></p>
</form>`;

/* ---------- Ana sayfa ---------- */
const dizin = rehberler.map((y, i) => `
      <li><a class="dizin-satir" href="${yaziYolu(y)}"><span class="dizin-no">${String(i + 1).padStart(2, '0')}</span><span class="dizin-ad">${esc(y.kisa)}</span><span class="dizin-sure">${okuma(y.html)} dk</span></a></li>`).join('');

const SUREC = [
  ['Başvuru ve belgeler', 'Ön proje, mali tablolar, alacaklı listesi, iflasla karşılaştırma tablosu ve bağımsız denetim raporu asliye ticaret mahkemesine sunulur.', 'İİK 285, 286'],
  ['Geçici mühlet', 'Belgeler eksiksizse mahkeme geçici mühlet verir ve geçici komiser atar. Süre üç aydır, en fazla iki ay uzatılabilir.', 'İİK 287, 288'],
  ['Kesin mühlet', 'Konkordatonun başarıya ulaşması mümkün görülürse bir yıllık kesin mühlet verilir; özel durumlarda altı aya kadar uzatılabilir.', 'İİK 289'],
  ['Alacaklı oylaması', 'Proje, alacaklıların ve alacakların yarısını ya da alacaklıların dörtte birini ve alacakların üçte ikisini aşan çoğunlukla kabul edilir.', 'İİK 302'],
  ['Tasdik', 'Mahkeme teklifin iflastakinden fazla ve borçlunun kaynaklarıyla orantılı olup olmadığına bakar. Konkordato tasdikle bağlayıcı olur.', 'İİK 305, 308/c']
];

const ONERILER = [
  ['Önünüzdeki 13 haftayı görün', 'Her hafta eldeki bakiyeyi, kesin tahsilatları ve vadesi gelen ödemeleri aynı tabloda gösterin.'],
  ['Nakit açığını rakamla ölçün', 'Sonraki hafta beklenen bir ödemeyi bu haftanın parası olarak saymayın.'],
  ['Borçları ve teminatları tek listede toplayın', 'Her alacaklı için tutar, vade, teminat ve güncelleme tarihi.'],
  ['Mali belgeleri güncelleyin', 'Mizan, banka ekstreleri, vadesi geçen alacak ve borçlar, stok ve teminat listesi.'],
  ['Seçeneklerinizi erken değerlendirin', 'Vade değişikliği, gider, tahsilat ve konkordato seçeneklerinin etkisini karşılaştırın.']
];

const anasayfa = bas({
  baslik: `Konkordato Danışmanlığı | ${AD}, Tarsus, Mersin, Adana`,
  aciklama: 'SMMM ve konkordato komiseri Mehmet Salih Şahbaz: konkordato öncesi mali hazırlık, nakit akışı, ön proje ve belge desteği. Tarsus, Mersin, Adana ve Türkiye geneli.',
  yol: '/', onyukle: `\n<link rel="preload" as="image" href="${FOTO}.webp" type="image/webp">`,
  ld: { '@context': 'https://schema.org', '@graph': [kurum, kisi, { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: `${AD} | ${UNVAN}`, inLanguage: 'tr-TR', publisher: { '@id': SITE + '/#isletme' } }] }
}) + `
<section class="giris" aria-labelledby="giris-baslik">
  <div class="container giris-izgara">
    <div class="giris-metin">
      <h1 id="giris-baslik">Nakit sıkışınca önce rakamları görün.</h1>
      <p class="giris-alt">Konkordato öncesi mali hazırlık, komiserlik ve bilirkişilik; Tarsus, Mersin, Adana.</p>
      <div class="eylemler">
        <a class="dugme dugme-parlak" href="${TEL_URL}">Hemen ara: ${TEL}</a>
        <a class="cizgili" href="${WA_URL}" target="_blank" rel="noopener">WhatsApp'tan yazın</a>
      </div>
    </div>
    <figure class="giris-portre">
      ${portre({ tembel: false })}
      <figcaption><span class="portre-ad">${AD}</span><span>Serbest muhasebeci mali müşavir, konkordato komiseri, bilirkişi</span></figcaption>
    </figure>
  </div>
</section>

<section class="guven" aria-labelledby="guven-baslik">
  <div class="container">
    <h2 id="guven-baslik" class="visually-hidden">Unvanlar ve resmî kayıtlar</h2>
    <ul class="guven-liste">
      <li><strong>Serbest muhasebeci mali müşavir</strong><span>Mali analiz, raporlama ve muhasebe danışmanlığı</span></li>
      <li><strong>Konkordato komiseri</strong><span>Adana Bilirkişilik Bölge Kurulu, 2023 yılı komiserler listesi</span></li>
      <li><strong>Bilirkişi</strong><span>Adana Bilirkişilik Bölge Kurulu, 6 Kasım 2026 tarihli liste</span></li>
      <li><strong>Hizmet bölgesi</strong><span>Tarsus, Mersin, Adana ve Türkiye geneli</span></li>
    </ul>
  </div>
</section>

<section class="bolum surec" aria-labelledby="surec-baslik">
  <div class="container">
    <div class="bolum-bas">
      <h2 id="surec-baslik">Konkordato süreci nasıl işler?</h2>
      <p class="lead">Mahkeme gözetiminde, kanunla belirlenmiş bir takvim. Her aşamanın dayanağı İcra ve İflas Kanunu'nda.</p>
    </div>
    <ol class="surec-liste">
${SUREC.map(([b, a, m], i) => `      <li><span class="surec-no">${i + 1}</span><h3>${b}</h3><p>${a}</p><p class="surec-madde">${m}</p></li>`).join('\n')}
    </ol>
    <p class="surec-son"><a class="cizgili" href="${yaziYolu(yazilar.find((y) => y.slug.startsWith('konkordatoya-hazirlik')) || rehberler[0])}">İşletme sahibinin yapması gerekenler</a></p>
  </div>
</section>

<section class="bolum" id="rehberler" aria-labelledby="rehber-baslik">
  <div class="container">
    <div class="bolum-bas">
      <h2 id="rehber-baslik">Konkordato rehberleri</h2>
      <p class="lead">Başvurudan mühlete, belgelerden nakit planına: işletme sahibi için sade anlatım.</p>
    </div>
    <ol class="dizin">${dizin}
    </ol>
  </div>
</section>

<section class="bolum bolum-kagit" aria-labelledby="nedir-baslik">
  <div class="container nedir">
    <h2 id="nedir-baslik" class="visually-hidden">Konkordato nedir?</h2>
    <p class="aciklama">Konkordato, vadesi gelen borçlarını ödeyemeyen ya da ödeyememe tehlikesi yaşayan borçlunun, borçlarını bir ödeme planıyla karşılamak için mahkemeden istediği yoldur.</p>
    <p class="ilk-harf">2004 sayılı İcra ve İflas Kanunu'nun 285. maddesi bu imkânı tanır; mühlet ve tasdik hakkında mahkeme karar verir. Mühletin takip ve işlemlere etkisi kanundaki koşullara ve istisnalara bağlıdır. Amaç yalnızca mühlet almak değil, işletmeyi ayakta tutacak gerçekçi bir plan kurmaktır.</p>
  </div>
</section>

<section class="bolum" aria-labelledby="hizmet-baslik">
  <div class="container hizmet">
    <div class="bolum-bas">
      <h2 id="hizmet-baslik">Ne yapıyoruz?</h2>
      <p class="lead">Adalet Bakanlığı konkordato komiserleri listesinde yer alan bir mali müşavir olarak süreci borçlu ve mahkeme tarafından görmüş deneyimle yürütüyoruz.</p>
    </div>
    <ul class="hizmet-liste">
      <li><h3>Konkordato danışmanlığı</h3><p>Nakit akışı, borç vadeleri ve alacakların incelenmesi; ön proje, mali tablolar, alacaklı listesi ve ödeme senaryolarının hazırlanması.</p></li>
      <li><h3>Konkordato komiserliği</h3><p>Mahkemece atanan komiser olarak süreç denetimi ve raporlama.</p></li>
      <li><h3>Bilirkişilik ve mali müşavirlik</h3><p>Mali analiz, raporlama ve muhasebe danışmanlığı.</p></li>
    </ul>
    <p class="hizmet-not">Hukuki başvuru ve temsil avukat tarafından yürütülür; kararlar mahkemeye aittir.</p>
  </div>
</section>

<section class="bolum bolum-kagit" aria-labelledby="oneri-baslik">
  <div class="container">
    <div class="bolum-bas">
      <h2 id="oneri-baslik">Nakit sıkışınca ilk beş adım</h2>
    </div>
    <div class="oneri-izgara">
    <figure class="kart hesap" aria-labelledby="hesap-baslik">
      <p class="hesap-ust" id="hesap-baslik">Bu haftanın hesabı</p>
      <table>
        <tbody>
          <tr><th scope="row">Kesin ödemeler</th><td class="num">600.000 TL</td></tr>
          <tr><th scope="row">Kesin tahsilat</th><td class="num">400.000 TL</td></tr>
          <tr class="hesap-fark"><th scope="row">Fark</th><td class="num">200.000 TL</td></tr>
        </tbody>
      </table>
      <figcaption>Sonraki haftanın tahsilatı bu haftanın parası sayılmaz. Açık birkaç hafta sürüyorsa seçenekleri erken konuşmak gerekir.</figcaption>
    </figure>
    <ol class="adimlar">
${ONERILER.map(([b, a], i) => `      <li><span class="adim-no">${i + 1}</span><h3>${b}</h3><p>${a}</p></li>`).join('\n')}
    </ol>
    </div>
  </div>
</section>

<section class="bolum" aria-labelledby="haber-baslik">
  <div class="container">
    <div class="bolum-bas bolum-bas-yan">
      <h2 id="haber-baslik">Son konkordato haberleri</h2>
      <a class="cizgili" href="${HABER_YOLU}">Tüm haberler</a>
    </div>
    <ol class="haber-liste haber-liste-kisa">
      ${haberler.slice(0, 5).map((h) => haberMadde(h)).join('\n      ')}
    </ol>
    <p class="haber-not">${HABER_NOT}</p>
  </div>
</section>

<section class="bolum bolum-kagit" aria-labelledby="basin-baslik">
  <div class="container basin">
    <h2 id="basin-baslik">Basında</h2>
    <ul class="basin-liste">
      <li><a href="https://www.5ocakgazetesi.com/mehmet-salih-sahbazdan-konkordatonun-tanimi-dokunulmazlik" target="_blank" rel="noopener"><span class="basin-ad">Mehmet Salih Şahbaz'dan konkordatonun tanımı: "Dokunulmazlık"</span><span class="basin-kaynak">5 Ocak Gazetesi, 29 Mayıs 2024</span></a></li>
      <li><a href="https://www.5ocakgazetesi.com/koronavirus-etkisi-sizi-muhtemel-iflasa-mi" target="_blank" rel="noopener"><span class="basin-ad">Koronavirüs etkisi sizi muhtemel iflasa mı?</span><span class="basin-kaynak">5 Ocak Gazetesi, 3 Haziran 2020</span></a></li>
    </ul>
  </div>
</section>

<section class="bolum iletisim" id="iletisim" aria-labelledby="iletisim-baslik">
  <div class="container iletisim-izgara">
    <div>
      <h2 id="iletisim-baslik">Ödeme takviminizi birlikte değerlendirelim</h2>
      <ul class="kanal">
        <li><span>Telefon</span><a href="${TEL_URL}">${TEL}</a></li>
        <li><span>WhatsApp</span><a href="${WA_URL}" target="_blank" rel="noopener">${TEL}</a></li>
        <li><span>E-posta</span><a href="mailto:${EPOSTA}">${EPOSTA}</a></li>
        <li><span>Adres</span>${ADRES}</li>
      </ul>
    </div>
    ${formKart('Görüşme talebi')}
  </div>
</section>
` + son();

/* ---------- Yazı sayfaları ---------- */
const yaziSayfasi = (y) => {
  const yol = yaziYolu(y);
  const digerleri = rehberler.filter((x) => x !== y).slice(0, 3);
  const aciklama = kisalt(y.aciklama || y.html.replace(/<[^>]+>/g, ' '));
  return bas({
    baslik: y.seoBaslik || `${y.kisa} | ${AD}`,
    aciklama, yol, tur: 'article',
    ld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'BlogPosting', '@id': SITE + yol + '#yazi', headline: y.kisa, description: aciklama, image: SITE + (y === hakkinda ? FOTO + '.jpg' : OG_GORSEL), datePublished: y.tarih, dateModified: y.tarih, inLanguage: 'tr-TR', mainEntityOfPage: SITE + yol, author: { '@id': SITE + '/#kisi' }, publisher: { '@id': SITE + '/#isletme' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Rehberler', item: SITE + '/#rehberler' }, { '@type': 'ListItem', position: 3, name: y.kisa }] },
      kurum, kisi] }
  }) + `
<article class="yazi">
  <div class="container yazi-ic">
    <nav class="yol" aria-label="Sayfa yolu"><a href="/">Ana sayfa</a> <span aria-hidden="true">/</span> <a href="/#rehberler">Rehberler</a></nav>
    <h1>${esc(y.kisa)}</h1>
    <p class="yazi-bilgi"><time datetime="${y.tarih}">${tarih(y.tarih)}</time>, ${okuma(y.html)} dakikalık okuma, ${AD}</p>
    ${y === hakkinda ? `<figure class="yazi-portre">${portre({ tembel: false })}<figcaption>${FOTO_ALT}</figcaption></figure>` : ''}
    <div class="govde">
${baglantilariCevir(y.html)}
    </div>
    ${y === hakkinda ? '' : `<aside class="yazar" aria-label="Yazar hakkında">
      ${yuz()}
      <div class="yazar-metin">
        <p class="yazar-ad">${AD}</p>
        <p>Serbest muhasebeci mali müşavir, konkordato komiseri ve bilirkişi. Tarsus, Mersin ve Adana'daki işletmelere konkordato öncesi mali hazırlık, nakit akışı ve ön proje desteği veriyor.</p>
        <p class="yazar-eylem"><a class="dugme dugme-kucuk" href="#iletisim">Görüşme talep et</a> <a class="cizgili" href="${hakkinda ? yaziYolu(hakkinda) : '/'}">Hakkında</a></p>
      </div>
    </aside>`}
    <p class="yazi-not">Bu yazı genel bilgilendirme amaçlıdır. Tek başına hukuki görüş, konkordato başvurusuna uygunluk değerlendirmesi veya sonuç garantisi değildir.</p>
  </div>
</article>
<section class="bolum bolum-kagit" aria-labelledby="diger-baslik">
  <div class="container">
    <div class="bolum-bas"><h2 id="diger-baslik">Diğer rehberler</h2></div>
    <ol class="dizin">${digerleri.map((x) => `
      <li><a class="dizin-satir" href="${yaziYolu(x)}"><span class="dizin-ad">${esc(x.kisa)}</span><span class="dizin-sure">${okuma(x.html)} dk</span></a></li>`).join('')}
    </ol>
  </div>
</section>
<section class="bolum iletisim" id="iletisim" aria-labelledby="iletisim-baslik">
  <div class="container iletisim-izgara">
    <div>
      <h2 id="iletisim-baslik">Durumunuzu birlikte değerlendirelim</h2>
      <ul class="kanal">
        <li><span>Telefon</span><a href="${TEL_URL}">${TEL}</a></li>
        <li><span>WhatsApp</span><a href="${WA_URL}" target="_blank" rel="noopener">${TEL}</a></li>
        <li><span>E-posta</span><a href="mailto:${EPOSTA}">${EPOSTA}</a></li>
      </ul>
    </div>
    ${formKart('Görüşme talebi')}
  </div>
</section>
` + son();
};

/* ---------- Haberler sayfası ---------- */
const haberAciklama = 'Konkordato ilan eden şirketler, mühlet ve tasdik kararları, mevzuat değişiklikleri, yargı kararları ve istatistikler: basından derlenen güncel konkordato haberleri.';
const sayilar = Object.fromEntries(Object.keys(TURLER).map((t) => [t, haberler.filter((h) => h.tur === t).length]));
const haberSayfasi = bas({
  baslik: `Son Konkordato Haberleri | ${AD}`, aciklama: haberAciklama, yol: HABER_YOLU,
  ld: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': SITE + HABER_YOLU + '#sayfa', name: 'Son Konkordato Haberleri', description: haberAciklama, url: SITE + HABER_YOLU, inLanguage: 'tr-TR', dateModified: haberler[0]?.tarih, publisher: { '@id': SITE + '/#isletme' },
      mainEntity: { '@type': 'ItemList', itemListElement: haberler.slice(0, 30).map((h, i) => ({ '@type': 'ListItem', position: i + 1, url: h.url, name: h.baslik })) } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Haberler' }] },
    kurum, kisi] }
}) + `
<section class="bolum haber-sayfa">
  <div class="container haber-ic">
    <nav class="yol" aria-label="Sayfa yolu"><a href="/">Ana sayfa</a> <span aria-hidden="true">/</span> Haberler</nav>
    <h1>Son konkordato haberleri</h1>
    <p class="lead">Konkordato ilan eden şirketler, mühlet ve tasdik kararları, mevzuat değişiklikleri, önemli yargı kararları ve istatistikler. Liste her gün güncellenir, en yeni haber en üsttedir.</p>
    <fieldset class="suzgec">
      <legend>Haber türü</legend>
      <label><input type="radio" name="tur" value="hepsi" id="tur-hepsi" checked> Tümü <span class="suzgec-sayi">${haberler.length}</span></label>
      ${Object.entries(TURLER).filter(([t]) => sayilar[t]).map(([t, ad]) => `<label><input type="radio" name="tur" value="${t}" id="tur-${t}"> ${ad} <span class="suzgec-sayi">${sayilar[t]}</span></label>`).join('\n      ')}
    </fieldset>
    <ol class="haber-liste">
      ${haberler.map((h) => haberMadde(h, 'h2')).join('\n      ')}
    </ol>
    <p class="haber-not">${HABER_NOT} Son güncelleme: <time datetime="${haberler[0]?.tarih}">${tarih(haberler[0]?.tarih)}</time>.</p>
  </div>
</section>
` + son();

const bulunamadi = bas({ baslik: `Sayfa bulunamadı | ${AD}`, aciklama: 'Aradığınız sayfa bulunamadı.', yol: '/404.html', ld: { '@context': 'https://schema.org', '@graph': [kurum] } })
  .replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"') + `
<section class="bolum">
  <div class="container">
    <h1>Bu adreste bir sayfa yok.</h1>
    <p class="lead">Rehberlerden ya da iletişim bilgilerinden devam edebilirsiniz.</p>
    <div class="eylemler"><a class="dugme" href="/">Ana sayfa</a><a class="cizgili" href="/#rehberler">Rehberler</a></div>
  </div>
</section>
` + son();

/* ---------- Yaz ---------- */
const yaz = (yol, metin) => { const h = join(CIKTI, yol); mkdirSync(dirname(h), { recursive: true }); writeFileSync(h, metin); };
yaz('index.html', anasayfa);
yazilar.forEach((y) => yaz(yaziYolu(y).slice(1), yaziSayfasi(y)));
yaz('404.html', bulunamadi);
yaz('haberler/index.html', haberSayfasi);
for (const f of ['tokens.css', 'base.css']) { mkdirSync(join(CIKTI, 'css'), { recursive: true }); copyFileSync(join(KOK, f), join(CIKTI, 'css', f)); }
copyFileSync(join(KOK, 'sayfa.css'), join(CIKTI, 'css', 'site.css'));
mkdirSync(join(CIKTI, 'js'), { recursive: true });
mkdirSync(join(CIKTI, 'img'), { recursive: true });
for (const f of readdirSync(join(KOK, 'gorsel'))) copyFileSync(join(KOK, 'gorsel', f), join(CIKTI, 'img', f));
copyFileSync(join(KOK, 'form.js'), join(CIKTI, 'js', 'form.js'));
yaz('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#efe9df"/><text x="16" y="22" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="#2b2118">MŞ</text></svg>\n');
const bugun = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
const adresler = [['/', bugun], [HABER_YOLU, haberler[0]?.tarih || bugun], ...yazilar.map((y) => [yaziYolu(y), y.tarih])];
yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresler.map(([u, t]) => `<url><loc>${SITE}${u}</loc><lastmod>${t}</lastmod></url>`).join('\n')}\n</urlset>\n`);
yaz('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
yaz('llms.txt', [`# ${AD} | ${UNVAN}`, '', '> Serbest muhasebeci mali müşavir, konkordato komiseri ve bilirkişi. Tarsus, Mersin, Adana ve Türkiye genelinde işletmelere konkordato öncesi mali hazırlık, nakit akışı planlaması, ön proje ve belge desteği.', '',
  `İletişim: ${TEL}, ${EPOSTA}, ${ADRES}.`, '', '## Rehberler', '', ...rehberler.map((y) => `- [${y.kisa}](${SITE}${yaziYolu(y)}): ${kisalt(y.aciklama || '', 180)}`), '',
  '## Diğer', '', hakkinda ? `- [Hakkında](${SITE}${yaziYolu(hakkinda)})` : '', `- [Son konkordato haberleri](${SITE}${HABER_YOLU})`, `- [İletişim](${SITE}/#iletisim)`, ''].join('\n'));
writeFileSync(join(KOK, 'yonlendirmeler.json'), JSON.stringify(Object.fromEntries(yazilar.filter((y) => !y.ozgun).map((y) => ['/g-nderi/' + y.wixSlug, yaziYolu(y)])), null, 1) + '\n');
console.log(JSON.stringify({ sayfa: yazilar.length + 3, haber: haberler.length, yazilar: yazilar.map((y) => y.slug) }, null, 1));
