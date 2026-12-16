/* GEÇİCİ DENEME (16 Aralık 2026): İBB hal fiyatları sayfası GitHub sunucularından açılmıyor (zaman aşımı).
 * Cloudflare'ın cron'u sırasında sayfa bir kez okunmayı dener; sonuç KV'ye (GORSEL, "deneme:" önekli tek anahtar)
 * yazılır. /api/ibb-hal-deneme yalnızca son kaydı gösterir, istek üzerine dışarıya bağlantı açmaz.
 * Siteye veri işlemez. Deneme bitince bu dosya ve worker.js'deki iki satır kaldırılır. */
const HEDEF = "https://tarim.ibb.istanbul/avrupa-yakasi-hal-mudurlugu/hal-fiyatlari.html";
const ANAHTAR = "deneme:ibb-hal";

export async function ibbHalDene(env) {
  if (!env.GORSEL) return;
  const kayit = { zaman: new Date().toISOString(), hedef: HEDEF };
  try {
    const t = await fetch("https://www.cloudflare.com/cdn-cgi/trace", { signal: AbortSignal.timeout(5000) });
    const m = /colo=(\w+)/.exec(await t.text());
    kayit.colo = m ? m[1] : null;
  } catch (e) { kayit.colo = null; }
  const bas = Date.now();
  try {
    const r = await fetch(HEDEF, { headers: { "User-Agent": "Mozilla/5.0 (compatible; CukurovaDefteri)" }, signal: AbortSignal.timeout(20000) });
    const html = await r.text();
    kayit.durum = r.status;
    kayit.uzunluk = html.length;
    kayit.html = html.slice(0, 200000);
  } catch (e) {
    kayit.hata = String(e && e.message || e);
  }
  kayit.sure_ms = Date.now() - bas;
  await env.GORSEL.put(ANAHTAR + ":" + (kayit.colo || "bilinmiyor"), JSON.stringify(kayit), { expirationTtl: 3 * 24 * 3600 });
}

export async function ibbHalDenemeIstek(istek, env) {
  if (!env.GORSEL) return new Response("{}", { headers: { "Content-Type": "application/json" } });
  const u = new URL(istek.url);
  /* ?simdi=1: isteği karşılayan Cloudflare noktasından hemen dener (aynı noktadan en çok dakikada bir). */
  if (u.searchParams.get("simdi") === "1") {
    const colo = (istek.cf && istek.cf.colo) || "bilinmiyor";
    const son = await env.GORSEL.get(ANAHTAR + ":" + colo, "json");
    if (!son || Date.now() - Date.parse(son.zaman) > 60000) await ibbHalDene(env);
  }
  const liste = await env.GORSEL.list({ prefix: ANAHTAR + ":" });
  const kayitlar = {};
  for (const k of liste.keys) {
    const v = await env.GORSEL.get(k.name, "json");
    if (v && u.searchParams.get("html") !== "1") { v.html_ozet = (v.html || "").replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 3000); delete v.html; }
    kayitlar[k.name.slice(ANAHTAR.length + 1)] = v;
  }
  return new Response(JSON.stringify(Object.keys(kayitlar).length ? kayitlar : { durum: "henüz kayıt yok" }), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" }
  });
}
