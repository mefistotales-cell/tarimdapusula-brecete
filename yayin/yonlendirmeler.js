/* Eski Wix kısa adresleri ve Worker önbellek süreleri.
   worker.js burayı kullanır; birim testleri cloudflare:workers'a ihtiyaç duymaz. */

export const ESKI_YOLLAR = {
  "/haberler": "/arsiv.html",
  "/haberler.html": "/arsiv.html",
  "/haberler/index.html": "/arsiv.html",
  "/dunya": "/kategori/dunyadan.html",
  "/dunya.html": "/kategori/dunyadan.html",
  "/akilli-tarla": "/kategori/teknoloji.html",
  "/akilli-tarla.html": "/kategori/teknoloji.html",
  "/arastirma": "/kategori/arastirma.html",
  "/arastirma.html": "/kategori/arastirma.html",
  "/iletisim": "/hakkimizda.html",
  "/iletisim.html": "/hakkimizda.html",
  "/gizlilik": "/veri-guvenligi.html",
  "/gizlilik.html": "/veri-guvenligi.html",
  "/gizlilik-politikasi": "/veri-guvenligi.html",
  "/gizlilik-politikasi.html": "/veri-guvenligi.html",
  "/cerez-politikasi": "/cerezler.html",
  "/cerez-politikasi.html": "/cerezler.html",
  "/yazilar-sitemap.xml": "/sitemap.xml",
  "/pages-sitemap.xml": "/sitemap.xml",
  "/pricing-plans-sitemap.xml": "/",
  "/yazi.html": "/arsiv.html",
  "/yazi": "/arsiv.html",
  "/blog": "/arsiv.html",
  "/blog/index.html": "/arsiv.html",
  "/blog-posts-sitemap.xml": "/sitemap.xml",
  "/blog-categories-sitemap.xml": "/sitemap.xml"
};
/* Adres yolunu çözer. Bozuk yüzde kodlamasında (ör. /%E0%A4%A) decodeURIComponent URIError fırlatır ve Worker 500
   (1101) döndürür; bu durumda null verilir, worker 404 gösterir. */
export function yolCoz(yol) {
  try { return decodeURIComponent(yol); } catch (e) { return null; }
}
export function eskiHedef(yol) {
  if (ESKI_YOLLAR[yol]) return ESKI_YOLLAR[yol];
  if (!yol.endsWith(".html") && ESKI_YOLLAR[yol + ".html"]) return ESKI_YOLLAR[yol + ".html"];
  return null;
}
export function onbellek(yol) {
  if (yol.startsWith("/assets/") || yol === "/favicon.ico" || yol === "/apple-touch-icon.png") {
    return "public, max-age=2592000";
  }
  if (yol === "/sw.js") return "no-cache";
  if (yol === "/haber/icerik.json") return "public, max-age=300";
  if (/\.(css|js)$/.test(yol)) return "public, max-age=31536000, immutable";
  return "public, max-age=300";
}
