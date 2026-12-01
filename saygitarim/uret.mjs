/* saygitarim.com üreticisi: ayarlar.json'dan site/ klasörünü yazar.
   Çalıştırma: node uret.mjs  (sonra node paketle.mjs ve wrangler deploy) */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = dirname(fileURLToPath(import.meta.url));
const CIKTI = join(KOK, 'site');
const A = JSON.parse(readFileSync(join(KOK, 'ayarlar.json'), 'utf8'));
const SITE = 'https://www.saygitarim.com';
const S = 'v=4';

const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tl = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' TL';
const telHref = (t) => 'tel:+90' + t.replace(/\D/g, '').replace(/^0/, '');
const waNo = (t) => '90' + t.replace(/\D/g, '').replace(/^0/, '');
const waLink = A.whatsapp ? 'https://wa.me/' + waNo(A.whatsapp) : '';
const fiyatli = A.paketler.filter((p) => p.fiyat != null);

const BASLIK = 'Kara kılçık buğday unu | Saygı Tarım';
const ACIKLAMA = 'Çukurova\'da yetişen kara kılçık buğdaydan tam buğday unu. 1 kg, 5 kg ve 25 kg paket; WhatsApp, telefon ya da formla sipariş.';

function bas(baslik, aciklama, yol, ek = '') {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(baslik)}</title>
<meta name="description" content="${h(aciklama)}">
<link rel="canonical" href="${SITE}${yol}">
<meta property="og:type" content="website">
<meta property="og:title" content="${h(baslik)}">
<meta property="og:description" content="${h(aciklama)}">
<meta property="og:url" content="${SITE}${yol}">
<meta property="og:locale" content="tr_TR">
<meta name="theme-color" content="#0f2a1e">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700&amp;family=Prata&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css?${S}">
${ek}</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust">
  <nav class="hap" aria-label="Ana menü">
    <a class="imza" href="/">Saygı Tarım</a>
    <a href="/#un">Un</a>
    <a href="/#sss">Karakılçık</a>
    <a class="dugme dugme-kucuk" href="/#siparis">Sipariş ver</a>
  </nav>
</header>
<main id="icerik">
`;
}

function alt() {
  const satir = [];
  if (A.telefon) satir.push(`<li><span>Telefon</span><a href="${telHref(A.telefon)}">${h(A.telefon)}</a></li>`);
  if (waLink) satir.push(`<li><span>WhatsApp</span><a href="${waLink}">${h(A.whatsapp)}</a></li>`);
  if (A.eposta) satir.push(`<li><span>E-posta</span><a href="mailto:${h(A.eposta)}">${h(A.eposta)}</a></li>`);
  if (A.adres) satir.push(`<li><span>Adres</span>${h(A.adres)}</li>`);
  return `</main>
<footer class="alt">
  <div class="container">
    <p class="alt-soz">Buğdayı tarladan tanıyın, unu ondan alın.</p>
    <div class="alt-izgara">
      <p class="alt-ad">${h(A.satici)}</p>
      <ul class="alt-liste">${satir.join('')}</ul>
    </div>
    <p class="alt-not">© ${new Date().getFullYear()} ${h(A.satici)}. Fiyatlara KDV dahildir.</p>
  </div>
</footer>
<script src="/js/siparis.js?${S}" defer></script>
</body>
</html>
`;
}

/* Sipariş sayacı: paket seçimi, adet ve tutar; WhatsApp bağlantısı yazılır. */
function sayac() {
  const secim = A.paketler.map((p, i) => `<label class="paket"><input type="radio" name="paket" value="${p.kg}" data-fiyat="${p.fiyat ?? ''}"${i === 1 ? ' checked' : ''}><span class="paket-kg">${p.kg} kg</span><span class="paket-fiyat">${p.fiyat != null ? tl(p.fiyat) : 'fiyat yakında'}</span></label>`).join('');
  return `<form class="sayac" id="sayac" aria-labelledby="sayac-baslik">
  <h2 id="sayac-baslik" class="sayac-baslik">Kara kılçık tam buğday unu</h2>
  <fieldset class="paketler"><legend>Paket</legend>${secim}</fieldset>
  <div class="adet">
    <label for="adet">Adet</label>
    <div class="adet-kutu">
      <button type="button" class="adet-dugme" data-adim="-1" aria-label="Bir azalt">−</button>
      <input id="adet" name="adet" type="number" inputmode="numeric" min="1" max="99" value="1">
      <button type="button" class="adet-dugme" data-adim="1" aria-label="Bir artır">+</button>
    </div>
  </div>
  <p class="toplam"><span>Toplam</span><output id="toplam" aria-live="polite">${fiyatli.length ? '' : 'Fiyat yakında'}</output></p>
  <div class="eylemler">
    ${waLink ? `<a class="dugme" id="wa-siparis" href="${waLink}" data-wa="${waLink}">WhatsApp’tan sipariş ver</a>` : `<a class="dugme" href="#siparis">Sipariş formu</a>`}
    ${A.telefon ? `<a class="dugme dugme-ikinci" href="${telHref(A.telefon)}">Ara</a>` : ''}
  </div>
</form>`;
}

const SSS = [
  ['Karakılçık buğdayı nedir?', 'Başağındaki siyah kılçıklardan adını alan, ıslah edilmemiş yerel bir buğdaydır. Çiftçiler tohumunu kuşaktan kuşağa kendisi saklayıp eker; bu yüzden ata tohumu olarak da anılır.'],
  ['Nerede yetişir?', 'Çukurova (Adana), Hatay, Osmaniye, Kahramanmaraş ve Gaziantep yörelerinde ekilir. Bu bölgede en çok bulgur ve ev ekmeği olarak tüketilir.'],
  ['Tam buğday unu neden koyu renklidir?', 'Öğütmede tanenin kepeği ve özü ayrılmaz. Un bu yüzden beyaz undan koyu, kokusu daha belirgin olur ve hamuru daha çok su çeker.'],
  ['Ne yapılır?', 'Ekşi mayalı ya da mayalı ekmek, bazlama, yufka, erişte ve kurabiye. Beyaz unla karıştırarak başlamak isteyenler yarı yarıya deneyebilir.'],
  ['Gluten içerir mi?', 'Evet. Karakılçık bir buğdaydır ve gluten içerir; çölyak hastaları için uygun değildir.'],
  ['Nasıl saklanır?', 'Serin, kuru ve kapalı bir kapta. Kepeği içinde olduğu için beyaz undan daha kısa sürede tüketilmesi önerilir.']
];

function anasayfa() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'FAQPage', mainEntity: SSS.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) },
      { '@type': 'Organization', '@id': SITE + '/#org', name: A.satici, url: SITE + '/', ...(A.telefon ? { telephone: A.telefon } : {}), ...(A.eposta ? { email: A.eposta } : {}) },
      {
        '@type': 'Product', name: 'Kara kılçık tam buğday unu', brand: { '@id': SITE + '/#org' },
        description: 'Çukurova yöresinin yerel ata tohumu karakılçık buğdayından, kepeğiyle öğütülmüş tam buğday unu.',
        ...(fiyatli.length ? { offers: fiyatli.map((p) => ({ '@type': 'Offer', name: p.kg + ' kg', price: String(p.fiyat), priceCurrency: 'TRY', availability: 'https://schema.org/InStock', url: SITE + '/#siparis' })) } : {})
      }
    ]
  };
  const ek = `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`;
  const paketSatir = A.paketler.map((p) => `<li><span class="un-kg">${p.kg} kg</span><span class="un-ne">${p.kg === 1 ? 'Ev mutfağı için, ilk deneme' : p.kg === 5 ? 'Düzenli ekmek yapanlara' : 'Fırın, lokanta ve toplu alım'}</span><span class="un-fiyat">${p.fiyat != null ? tl(p.fiyat) : 'fiyat yakında'}</span></li>`).join('');
  const kanal = [];
  if (A.telefon) kanal.push(`<a href="${telHref(A.telefon)}">${h(A.telefon)}</a>`);
  if (waLink) kanal.push(`<a href="${waLink}">WhatsApp</a>`);
  return bas(BASLIK, ACIKLAMA, '/', ek) + `
<section class="giris" aria-labelledby="giris-baslik">
  <div class="container giris-izgara">
    <div class="giris-metin">
      <h1 id="giris-baslik">Kara kılçık buğdayın tam unu.</h1>
      <p class="lead">Çukurova'dan yerel buğday, kepeğiyle birlikte öğütülür.</p>
    </div>
    ${sayac()}
  </div>
</section>

<section class="bolum" id="un" aria-labelledby="un-baslik">
  <div class="container">
    <h2 id="un-baslik">Üç paket, aynı un</h2>
    <ul class="un-liste">${paketSatir}</ul>
  </div>
</section>

<section class="bolum bant" aria-labelledby="bugday-baslik">
  <div class="container bugday">
    <h2 id="bugday-baslik" class="bugday-soz">Başağındaki siyah kılçıklardan adını alan yerel bir buğday.</h2>
    <div class="bugday-metin">
      <p>Karakılçık, Çukurova'dan Hatay'a, Gaziantep'e ve Kahramanmaraş'a uzanan bölgede kuşaktan kuşağa ekilen, ıslah edilmemiş bir ata tohumudur. Bu yörelerde en çok bulgur ve ev ekmeği olarak sofraya gelir.</p>
      <p>Tam buğday ununda tanenin kepeği ve özü ayrılmaz; un bu yüzden daha koyu renkli, kokusu daha belirgindir. Gluten içerir, çölyak hastaları için uygun değildir.</p>
    </div>
  </div>
</section>

<section class="bolum" id="sss" aria-labelledby="sss-baslik">
  <div class="container sss">
    <h2 id="sss-baslik">Karakılçık hakkında</h2>
    <div class="sss-liste">${SSS.map(([q, c]) => `<details><summary>${h(q)}</summary><p>${h(c)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="bolum" id="teslimat" aria-labelledby="teslimat-baslik">
  <div class="container teslimat">
    <h2 id="teslimat-baslik">Teslimat ve ödeme</h2>
    <dl class="gercekler">
      <div><dt>Gönderim</dt><dd>${h(A.kargo)}</dd></div>
      <div><dt>Paketleme</dt><dd>1 kg ve 5 kg paket, 25 kg çuval.</dd></div>
      <div><dt>Ödeme</dt><dd>Ödeme şekli sipariş onayında bildirilir.</dd></div>
    </dl>
  </div>
</section>

<section class="bolum bolum-son" id="siparis" aria-labelledby="siparis-baslik">
  <div class="container siparis-izgara">
    <div>
      <h2 id="siparis-baslik">Sipariş bırakın, biz arayalım</h2>
      <p class="lead">Formu doldurun; paket, adet ve teslimatı telefonda netleştirelim.${kanal.length ? ' Hemen konuşmak isterseniz: ' + kanal.join(' ya da ') + '.' : ''}</p>
    </div>
    <form class="form" id="siparis-formu" action="/api/siparis" method="post" novalidate>
      <div class="tuzak" aria-hidden="true"><label>Web sitesi <input name="web" tabindex="-1" autocomplete="off"></label></div>
      <label class="alan"><span>Ad soyad</span><input name="ad" autocomplete="name" required></label>
      <label class="alan"><span>Telefon</span><input name="telefon" type="tel" autocomplete="tel" inputmode="tel" required></label>
      <label class="alan"><span>İl / ilçe</span><input name="yer" autocomplete="address-level2"></label>
      <label class="alan"><span>Paket ve adet</span><input name="paket" placeholder="Örneğin 2 × 5 kg"></label>
      <label class="alan"><span>Not</span><textarea name="mesaj" rows="3"></textarea></label>
      <button class="dugme" type="submit">Siparişi gönder</button>
      <p class="form-durum" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>
` + alt();
}

function bulunamadi() {
  return bas('Sayfa bulunamadı | Saygı Tarım', 'Aradığınız sayfa yok.', '/404.html') + `
<section class="bolum"><div class="container"><h1>Bu sayfa yok.</h1><p class="lead">Ana sayfadan una ve siparişe ulaşabilirsiniz.</p><p><a class="dugme" href="/">Ana sayfa</a></p></div></section>
` + alt();
}

rmSync(CIKTI, { recursive: true, force: true });
const yaz = (yol, metin) => { const y = join(CIKTI, yol); mkdirSync(dirname(y), { recursive: true }); writeFileSync(y, metin); };
yaz('index.html', anasayfa());
yaz('404.html', bulunamadi());
yaz('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${SITE}/</loc></url>\n</urlset>\n`);
yaz('llms.txt', `# Saygı Tarım\n\n> ${ACIKLAMA}\n\n- Ürün: kara kılçık tam buğday unu; paketler: ${A.paketler.map((p) => p.kg + ' kg' + (p.fiyat != null ? ' (' + tl(p.fiyat) + ')' : '')).join(', ')}\n- Sipariş: ${SITE}/#siparis\n`);
yaz('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0f2a1e"/><path d="M16 27V9M16 13l-5-5M16 13l5-5M16 18l-5-5M16 18l5-5M16 23l-5-5M16 23l5-5" stroke="#d6f06a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`);
for (const f of ['tokens.css', 'base.css']) { mkdirSync(join(CIKTI, 'css'), { recursive: true }); copyFileSync(join(KOK, f), join(CIKTI, 'css', f)); }
copyFileSync(join(KOK, 'sayfa.css'), join(CIKTI, 'css', 'site.css'));
mkdirSync(join(CIKTI, 'js'), { recursive: true });
copyFileSync(join(KOK, 'siparis.js'), join(CIKTI, 'js', 'siparis.js'));
console.log('üretildi: site/ (fiyatlı paket ' + fiyatli.length + '/' + A.paketler.length + ')');
