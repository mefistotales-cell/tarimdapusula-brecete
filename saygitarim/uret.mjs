/* saygitarim.com üreticisi: ayarlar.json'dan site/ klasörünü yazar.
   Çalıştırma: node uret.mjs  (sonra node paketle.mjs ve wrangler deploy) */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = dirname(fileURLToPath(import.meta.url));
const CIKTI = join(KOK, 'site');
const A = JSON.parse(readFileSync(join(KOK, 'ayarlar.json'), 'utf8'));
const SITE = 'https://www.saygitarim.com';
const S = 'v=19';

const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tl = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' TL';
const telHref = (t) => 'tel:+90' + t.replace(/\D/g, '').replace(/^0/, '');
const waNo = (t) => '90' + t.replace(/\D/g, '').replace(/^0/, '');
const waLink = A.whatsapp ? 'https://wa.me/' + waNo(A.whatsapp) : '';
const SECENEK = A.urunler.flatMap((u) => u.secenekler.map((o) => ({ ...o, urun: u })));
const fiyatli = SECENEK.filter((o) => o.fiyat != null);

const BASLIK = 'Çukurova tarlasından buketler | MZA Kuru Buket Atölyesi';
const ACIKLAMA = 'Çukurova tarlasından elde bağlanmış kuru buketler: Yörük Çeyizi, Gülek Boğazı, Taşköprü gibi hikâyeli buketler, pamuk dalı ve lagurus demetleri. Vazo, kapı süsü, düğün ve mağaza dekoru için; WhatsApp, telefon ya da formla sipariş.';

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
<link rel="icon" href="/img/isaret.svg" type="image/svg+xml">
<meta property="og:image" content="${SITE}/img/kir-dugunu.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700&amp;family=Prata&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css?${S}">
${ek}</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust">
  <nav class="hap" aria-label="Ana menü">
    <a class="imza" href="/"><img src="/img/isaret.svg" alt="" width="28" height="28"><span class="imza-tam">${h(A.marka)}</span><span class="imza-kisa" aria-hidden="true">MZA</span></a>
    <a href="/#dugun">Düğün</a>
    <a href="/#ev">Ev</a>
    <a href="/#susleme">Süsleme</a>
    <a href="/#sss">Sorular</a>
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
    <p class="alt-soz">Tarlanın son hâli, evinizin bir köşesinde.</p>
    <div class="alt-izgara">
      <p class="alt-ad">${h(A.marka)}<span class="alt-kol">Bir ${h(A.satici)} markasıdır</span></p>
      <ul class="alt-liste">${satir.join('')}</ul>
    </div>
    <p class="alt-not">© ${new Date().getFullYear()} ${h(A.satici)}. Görseller örnek amaçlıdır; her buket elde bağlanır.</p>
  </div>
</footer>
<script src="/js/siparis.js?${S}" defer></script>
</body>
</html>
`;
}

/* Sipariş sayacı: ürün seçeneği, adet ve tutar; WhatsApp bağlantısı yazılır. */
function sayac() {
  const gruplar = `<div class="secim"><label for="paket">Ürün</label><select id="paket" name="paket">${A.urunler.map((u, ui) => `<optgroup label="${h(u.ad)}">${u.secenekler.map((o, i) => `<option value="${h(u.ad + ', ' + o.ad)}" data-fiyat="${o.fiyat ?? ''}"${ui === 0 && i === 0 ? ' selected' : ''}>${h(u.ad + ', ' + o.ad)}${o.fiyat != null ? ' (' + tl(o.fiyat) + ')' : ''}</option>`).join('')}</optgroup>`).join('')}</select></div>`;
  return `<form class="sayac" id="sayac" aria-labelledby="sayac-baslik">
  <h2 id="sayac-baslik" class="sayac-baslik">Sipariş</h2>
  ${gruplar}
  <div class="adet">
    <label for="adet">Adet</label>
    <div class="adet-kutu">
      <button type="button" class="adet-dugme" data-adim="-1" aria-label="Bir azalt">−</button>
      <input id="adet" name="adet" type="number" inputmode="numeric" min="1" max="99" value="1">
      <button type="button" class="adet-dugme" data-adim="1" aria-label="Bir artır">+</button>
    </div>
  </div>
  ${fiyatli.length ? '' : '<!--'}<p class="toplam"><span>Toplam</span><output id="toplam" aria-live="polite">${fiyatli.length ? '' : 'Fiyat için WhatsApp’tan yazın'}</output></p>
  <div class="eylemler">
    ${waLink ? `<a class="dugme" id="wa-siparis" href="${waLink}" data-wa="${waLink}">WhatsApp’tan sipariş ver</a>` : `<a class="dugme" href="#siparis">Sipariş formu</a>`}
    ${A.telefon ? `<a class="dugme dugme-ikinci" href="${telHref(A.telefon)}">Ara</a>` : ''}
  </div>
</form>`;
}

const SSS = [
  ['Kuru buket ne kadar dayanır?', 'Kuru, serin ve doğrudan güneş almayan bir yerde uzun süre bozulmadan durur. Nem ve güneş rengini soldurur, dalları kırılganlaştırır.'],
  ['Buketler boyalı mı?', 'Hayır. Başak, pamuk, lagurus ve dallar tarladan geldiği renkte kurutulur; boya ve parlatıcı kullanılmaz.'],
  ['Buketteki bitkiler nereden geliyor?', 'Çoğu Çukurova tarlalarından: başak ve pamuk ovadan, okaliptüs Tarsus ve Karataş çevresinden. Mevsimi geçmiş bitki varsa sipariş sırasında söylenir.'],
  ['Her buket görseldeki gibi mi olur?', 'Görseller örnektir. Her buket elde bağlanır; bitkilerin boyu ve sayısı mevsime göre değişir, iki buket birebir aynı olmaz.'],
  ['Tozu nasıl alınır?', 'Saç kurutma makinesinin soğuk ayarıyla uzaktan üfleyin. Islak bezle silmeyin; pamuk ve lagurus nemi çeker.'],
  ['Düğün ve toplu sipariş alıyor musunuz?', 'Evet. Gelin buketi, nikâh hatırası, sofra ve kına süslemesi için tarihinizi ve davetli sayısını yazın, birlikte planlayalım.']
];

function anasayfa() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'FAQPage', mainEntity: SSS.map(([q, c]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: c } })) },
      { '@type': 'Organization', '@id': SITE + '/#org', name: A.marka, legalName: A.satici, url: SITE + '/', ...(A.telefon ? { telephone: A.telefon } : {}), ...(A.eposta ? { email: A.eposta } : {}), ...(A.adres ? { address: { '@type': 'PostalAddress', streetAddress: 'Ergenekon Mah., Cohar Dudayev Bulvarı No: 31', addressLocality: 'Tarsus', addressRegion: 'Mersin', addressCountry: 'TR' } } : {}) },
      ...A.urunler.map((u) => ({
        '@type': 'Product', name: u.ad, description: u.kisa, brand: { '@id': SITE + '/#org' },
        ...(u.secenekler.some((o) => o.fiyat != null) ? { offers: u.secenekler.filter((o) => o.fiyat != null).map((o) => ({ '@type': 'Offer', name: o.ad, price: String(o.fiyat), priceCurrency: 'TRY', availability: 'https://schema.org/InStock', url: SITE + '/#siparis' })) } : {})
      }))
    ]
  };
  const ek = `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`;
  const urunKart = (u) => `<div class="urun${u.foto ? ' urun-foto' : ''}" id="${u.kod}">
      ${u.foto ? `<figure class="urun-resim"><img src="/img/${u.foto}" alt="${h(u.alt || u.ad)}" loading="lazy" width="900" height="900"><figcaption>${u.ornek ? 'Örnek görsel; her buket elde bağlanır, birebir aynı olmaz' : 'Örnek fotoğraf'}</figcaption></figure>` : ''}
      <div class="urun-bas"><h4>${h(u.ad)}</h4>${u.odak ? `<p class="odak">${h(u.odak)}</p>` : ''}<p>${h(u.kisa)}</p>${u.hikaye ? `<p class="hikaye">${h(u.hikaye)}</p>` : ''}</div>
      <ul class="secenek-liste">${u.secenekler.map((o) => `<li><span class="secenek-ad">${h(o.ad)}</span><span class="secenek-ne">${h(o.kime)}</span><span class="secenek-fiyat${o.fiyat != null ? '' : ' fiyatsiz'}">${o.fiyat != null ? tl(o.fiyat) : 'Fiyat için yazın'}</span></li>`).join('')}</ul>
    </div>`;
  const urunBolum = A.gruplar.map((g) => `<div class="grup" id="${g.kod}"><div class="grup-bas"><h3 class="grup-ad">${h(g.ad)}</h3><p>${h(g.not)}</p></div>${A.urunler.filter((u) => u.grup === g.kod).map(urunKart).join('')}</div>`).join('');
  const kanal = [];
  if (A.telefon) kanal.push(`<a href="${telHref(A.telefon)}">${h(A.telefon)}</a>`);
  if (waLink) kanal.push(`<a href="${waLink}">WhatsApp</a>`);
  return bas(BASLIK, ACIKLAMA, '/', ek) + `
<section class="giris" aria-labelledby="giris-baslik">
  <div class="container giris-izgara">
    <div class="giris-metin">
      <h1 id="giris-baslik">Çukurova tarlasından buketler.</h1>
      <p class="lead">Ovanın başağı, pamuğu ve otlarıyla elde bağlanan, solmayan buketler.</p>
    </div>
    ${sayac()}
  </div>
</section>

<section class="bolum" id="urunler" aria-labelledby="urun-baslik">
  <div class="container">
    <h2 id="urun-baslik">Her buketin bir hikâyesi var</h2>
    <p class="lead koleksiyon-not">Buketler elde, siparişe göre bağlanır. Bazı bitkiler mevsimliktir; hazır olup olmadığını WhatsApp’tan sorun.</p>
    ${urunBolum}
  </div>
</section>

<section class="bolum bant" aria-labelledby="bugday-baslik">
  <div class="container bugday">
    <h2 id="bugday-baslik" class="bugday-soz">Çukurova'nın dört mevsimi, bir vazoda.</h2>
    <div class="bugday-metin">
      <p>İlkbaharın sonunda başak sararır, lagurus tüylenir; yazın Toroslardan okaliptüs iner; güzün ova pamukla beyaza keser. Atölyede bu mevsimleri kurutup aynı buketin içinde buluşturuyoruz.</p>
      <p>Her buketin bir adı ve bir hikâyesi var: bir düğün sabahı, bir yayla yolu, bir kına gecesi. Çiçekçide bulunmayan, bu toprağa özgü buketler.</p>
    </div>
  </div>
</section>

<section class="bolum" id="sss" aria-labelledby="sss-baslik">
  <div class="container sss">
    <h2 id="sss-baslik">Kuru buket hakkında</h2>
    <div class="sss-liste">${SSS.map(([q, c]) => `<details><summary>${h(q)}</summary><p>${h(c)}</p></details>`).join('')}</div>
  </div>
</section>

<section class="bolum" id="teslimat" aria-labelledby="teslimat-baslik">
  <div class="container teslimat">
    <h2 id="teslimat-baslik">Teslimat ve ödeme</h2>
    <dl class="gercekler">
      <div><dt>Gönderim</dt><dd>${h(A.kargo)}</dd></div>
      <div><dt>Boy</dt><dd>Başak ve dal boyları tarladan geldiği gibidir; birbirinin aynısı değildir.</dd></div>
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
      <label class="alan"><span>Paket ve adet</span><input name="paket" placeholder="Örneğin 3 demet başak, 10 dal pamuk"></label>
      <label class="alan"><span>Not</span><textarea name="mesaj" rows="3"></textarea></label>
      <button class="dugme" type="submit">Siparişi gönder</button>
      <p class="form-durum" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>
` + alt();
}

function bulunamadi() {
  return bas('Sayfa bulunamadı | MZA Kuru Buket Atölyesi', 'Aradığınız sayfa yok.', '/404.html') + `
<section class="bolum"><div class="container"><h1>Bu sayfa yok.</h1><p class="lead">Ürünlere ve siparişe ana sayfadan ulaşabilirsiniz.</p><p><a class="dugme" href="/">Ana sayfa</a></p></div></section>
` + alt();
}

rmSync(CIKTI, { recursive: true, force: true });
const yaz = (yol, metin) => { const y = join(CIKTI, yol); mkdirSync(dirname(y), { recursive: true }); writeFileSync(y, metin); };
yaz('index.html', anasayfa());
yaz('404.html', bulunamadi());
yaz('d2025f16bdcdd6f289625997472b0b55.txt', 'd2025f16bdcdd6f289625997472b0b55');
yaz('googleb5dda50f119fbc0d.html', 'google-site-verification: googleb5dda50f119fbc0d.html');
yaz('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${SITE}/</loc></url>\n</urlset>\n`);
yaz('llms.txt', `# MZA Kuru Buket Atölyesi (Saygı Tarım)

> ${ACIKLAMA}

${SECENEK.map((o) => '- ' + o.urun.ad + ', ' + o.ad + (o.fiyat != null ? ': ' + tl(o.fiyat) : '')).join('\n')}
- Sipariş: ${SITE}/#siparis
`);
yaz('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0f2a1e"/><path d="M16 27V9M16 13l-5-5M16 13l5-5M16 18l-5-5M16 18l5-5M16 23l-5-5M16 23l5-5" stroke="#d6f06a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`);
for (const f of ['tokens.css', 'base.css']) { mkdirSync(join(CIKTI, 'css'), { recursive: true }); copyFileSync(join(KOK, f), join(CIKTI, 'css', f)); }
copyFileSync(join(KOK, 'sayfa.css'), join(CIKTI, 'css', 'site.css'));
mkdirSync(join(CIKTI, 'img'), { recursive: true });
copyFileSync(join(KOK, 'logo', 'isaret.svg'), join(CIKTI, 'img', 'isaret.svg'));
for (const u of A.urunler) if (u.foto) copyFileSync(join(KOK, 'img', u.foto), join(CIKTI, 'img', u.foto));
mkdirSync(join(CIKTI, 'js'), { recursive: true });
copyFileSync(join(KOK, 'siparis.js'), join(CIKTI, 'js', 'siparis.js'));
console.log('üretildi: site/ (fiyatlı seçenek ' + fiyatli.length + '/' + SECENEK.length + ')');
