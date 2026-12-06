/* Yapılandırılmış veride (JSON-LD) yalnızca kimlikle anılan kuruluşu ve siteyi aynı sayfada tanımlar.
   Neden: Google her sayfayı ayrı okur. Bir sayfa "creator"/"publisher" için yalnızca {"@id": ".../#kurulus"}
   yazıp kuruluşu kendi @graph'ında tanımlamazsa Search Console "creator" alanı için hata verir
   (6 Aralık 2026: /borsa/*.html Dataset doğrulaması bu yüzden başarısız oldu).
   paketle.mjs bunu her yayında bütün HTML dosyalarına uygular; yeni sayfa ya da üreteç unutsa da hata yayına çıkmaz. */

const SITE_URL = 'https://www.cukurovadefteri.com';

export const KURULUS = {
  '@type': 'NewsMediaOrganization', '@id': SITE_URL + '/#kurulus', name: 'Çukurova Defteri', url: SITE_URL + '/',
  logo: { '@type': 'ImageObject', url: SITE_URL + '/assets/app/icon-512.png', width: 512, height: 512 },
  sameAs: ['https://www.youtube.com/@CukurovaDefteri', 'https://www.instagram.com/cukurova.defteri/'],
  address: { '@type': 'PostalAddress', addressLocality: 'Tarsus', addressRegion: 'Mersin', addressCountry: 'TR' },
  email: 'bilgi@cukurovadefteri.com', correctionsPolicy: SITE_URL + '/hakkimizda.html#duzeltme',
};

export const SITE = {
  '@type': 'WebSite', '@id': SITE_URL + '/#site', url: SITE_URL + '/', name: 'Çukurova Defteri', inLanguage: 'tr-TR',
  publisher: { '@id': SITE_URL + '/#kurulus' },
  description: 'Tarımdaki sorunları ve hayata geçmesi gereken konuları kaynağıyla yazan bağımsız tarım yayını. Tarsus, Mersin.',
};

const TANIMLAR = [SITE, KURULUS]; // sıra önemli: SITE eklenirse #kurulus'a atıf getirir

/* Bir JSON-LD belgesinde tanımlanan ve yalnızca anılan @id'leri bulur. */
function kimlikler(belge) {
  const tanimli = new Set(), anilan = new Set();
  (function gez(o, kok) {
    if (Array.isArray(o)) { o.forEach((v) => gez(v, kok)); return; }
    if (!o || typeof o !== 'object') return;
    if (typeof o['@id'] === 'string') {
      if (Object.keys(o).length === 1) anilan.add(o['@id']); else tanimli.add(o['@id']);
    }
    for (const [k, v] of Object.entries(o)) if (k !== '@id') gez(v, false);
  })(belge, true);
  return { tanimli, anilan };
}

/* Tek bir JSON-LD nesnesini tamamlar; değiştiyse true döner. */
export function belgeyiTamamla(belge) {
  let degisti = false;
  for (const tanim of TANIMLAR) {
    const { tanimli, anilan } = kimlikler(belge);
    if (!anilan.has(tanim['@id']) || tanimli.has(tanim['@id'])) continue;
    if (!Array.isArray(belge['@graph'])) {
      const { '@context': baglam, ...kalan } = belge;
      for (const k of Object.keys(belge)) delete belge[k];
      belge['@context'] = baglam || 'https://schema.org';
      belge['@graph'] = [kalan];
    }
    belge['@graph'].unshift(structuredClone(tanim));
    degisti = true;
  }
  return degisti;
}

/* HTML içindeki bütün JSON-LD bloklarını tamamlar. Bozuk JSON'a dokunmaz (denetim yakalar). */
export function semayiTamamla(html) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tam, icerik) => {
    let belge;
    try { belge = JSON.parse(icerik); } catch { return tam; }
    if (!belgeyiTamamla(belge)) return tam;
    return '<script type="application/ld+json">' + JSON.stringify(belge).replaceAll('<', '\\u003c') + '</script>';
  });
}

/* Denetim için: sayfada tanımsız kalan @id atıflarını listeler. */
export function tanimsizAtiflar(html) {
  const sonuc = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let belge;
    try { belge = JSON.parse(m[1]); } catch { sonuc.push('bozuk JSON-LD'); continue; }
    const { tanimli, anilan } = kimlikler(belge);
    for (const id of anilan) if (!tanimli.has(id) && TANIMLAR.some((t) => t['@id'] === id)) sonuc.push(id);
  }
  return sonuc;
}
