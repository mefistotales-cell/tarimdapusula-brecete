/* cukurovadefteri.com sunucusu (Cloudflare Worker).
   - Dosyalar paketle.mjs ile .derleme/varliklar.js içine gömülür; jpg/jpeg/webp görseller Workers KV'den (GORSEL) gelir.
   - cukurovadefteri.com -> www (301). Adresler .html ile kalır; uzantısız adres .html'e yönlenir.
   - Eski yazi.html?id= / kategori.html?id= adresleri sabit sayfa varsa oraya 301.
   - Olmayan adres 404.html'i 404 koduyla gösterir.
   - /api/sorun: "Sorununu anlat" formu (functions/api/sorun.js).
   - /api/hava: Mersin, Adana, Tarsus hava durumu (functions/api/hava.js).
   - /api/ayaz-anlik: Ayaz noktalarında anlık sıcaklık, nem ve bu gece (functions/api/ayaz-anlik.js).
   - /api/ara: yazılarda arama, D1 veritabanından (functions/api/ara.js, bağlama: DB).
   - *.workers.dev önizlemesi arama motorlarına kapalıdır. */
import { WorkerEntrypoint } from 'cloudflare:workers';
import { VARLIKLAR } from './.derleme/varliklar.js';
import { onRequestPost } from './functions/api/sorun.js';
import { havaIstek } from './functions/api/hava.js';
import { araIstek } from './functions/api/ara.js';
import { ayazAnlikIstek } from './functions/api/ayaz-anlik.js';
import { ibbHalDene, ibbHalDenemeIstek } from './functions/api/ibb-hal-deneme.js';
import { eskiHedef, onbellek, yolCoz } from './yonlendirmeler.js';

var ASIL = "www.cukurovadefteri.com";
var ikili = {};
function govde(v) {
  if (v.s !== void 0) return v.s;
  if (!ikili[v.b.length + v.t]) {
    const ham = atob(v.b);
    const dizi = new Uint8Array(ham.length);
    for (let i = 0; i < ham.length; i++) dizi[i] = ham.charCodeAt(i);
    ikili[v.b.length + v.t] = dizi;
  }
  return ikili[v.b.length + v.t];
}
function basliklar(ek) {
  const h = new Headers(ek);
  h.set("X-Content-Type-Options", "nosniff");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return h;
}
function sun(yol, istek, durum) {
  const v = VARLIKLAR[yol];
  const h = basliklar({ "Content-Type": v.t, "Cache-Control": durum === 404 ? "no-store" : onbellek(yol) });
  return new Response(istek.method === "HEAD" ? null : govde(v), { status: durum || 200, headers: h });
}
/* Büyük görseller Workers KV'dedir (paketle.mjs, araclar/gorsel-kv.mjs). Anahtar içerik özetidir, değişmez. */
async function kvSun(yol, istek, env) {
  const v = VARLIKLAR[yol];
  const veri = istek.method === "HEAD" ? null : await env.GORSEL.get(v.k, { type: "arrayBuffer", cacheTtl: 86400 });
  if (istek.method !== "HEAD" && veri === null) return sun("/404.html", istek, 404);
  const h = basliklar({ "Content-Type": v.t, "Cache-Control": onbellek(yol), "ETag": '"' + v.k.slice(2, 34) + '"' });
  return new Response(veri, { status: 200, headers: h });
}
function yonlendir(url, yol) {
  return Response.redirect(new URL(yol, url.origin).toString(), 301);
}
async function isle(istek, env) {
  const url = new URL(istek.url);
  if (url.hostname === "cukurovadefteri.com") {
    url.hostname = ASIL;
    return Response.redirect(url.toString(), 301);
  }
  if (url.pathname === "/api/sorun") {
    if (istek.method !== "POST") return new Response("Yaln\u0131zca POST", { status: 405 });
    return onRequestPost({ request: istek, env });
  }
  if (url.pathname === "/api/hava") {
    if (istek.method !== "GET" && istek.method !== "HEAD") return new Response("Yaln\u0131zca GET", { status: 405 });
    return havaIstek(istek);
  }
  if (url.pathname === "/api/ayaz-anlik") {
    if (istek.method !== "GET" && istek.method !== "HEAD") return new Response("Yaln\u0131zca GET", { status: 405 });
    return ayazAnlikIstek(istek);
  }
  if (url.pathname === "/api/ibb-hal-deneme") return ibbHalDenemeIstek(istek, env);
  if (url.pathname === "/api/ara") {
    if (istek.method !== "GET" && istek.method !== "HEAD") return new Response("Yaln\u0131zca GET", { status: 405 });
    return araIstek(istek, env);
  }
  if (istek.method !== "GET" && istek.method !== "HEAD") return new Response("\u0130zin verilmeyen y\xF6ntem", { status: 405 });
  let yol = yolCoz(url.pathname);
  if (yol === null) return sun("/404.html", istek, 404);
  const id = url.searchParams.get("id") || (yol === "/kategori.html" ? url.searchParams.get("kategori") : null);
  if (id && /^[a-z0-9-]+$/.test(id) && (yol === "/yazi.html" || yol === "/kategori.html")) {
    const hedef = (yol === "/yazi.html" ? "/yazi/" : "/kategori/") + id + ".html";
    if (VARLIKLAR[hedef]) return yonlendir(url, hedef);
  }
  if (yol === "/index.html") return yonlendir(url, "/" + url.search);
  if (yol.endsWith("/")) yol += "index.html";
  const eski = eskiHedef(yol);
  if (eski) return yonlendir(url, eski);
  if (VARLIKLAR[yol]) return VARLIKLAR[yol].k ? kvSun(yol, istek, env) : sun(yol, istek);
  if (!/\.[a-z0-9]+$/i.test(yol) && VARLIKLAR[yol + ".html"]) return yonlendir(url, yol + ".html" + url.search);
  return sun("/404.html", istek, 404);
}
/* Yedek zamanlayıcı: GitHub'ın kendi zamanlaması (schedule) tetiklenmezse diye Cloudflare cron'u (wrangler.toml [triggers])
 * 30 dakikada bir iki deponun "Zamanlayıcı" iş akışını başlatır. Ne zaman neyin çalışacağına zamanlayici.sh karar verir;
 * çift tetikleme zararsızdır (süren ya da yakın zamanda başarılı çalışan iş yeniden başlatılmaz).
 * Anahtar: GH_ZAMANLAYICI (yalnızca bu iki depoda "Actions: Read and write" izinli GitHub ince ayarlı token);
 * Cloudflare panelinden gizli değişken olarak konur, kodda ve depoda durmaz. Yoksa hiçbir şey yapılmaz. */
const ZAMANLAYICI_DEPOLAR = ["mefistotales-cell/tarimdapusula-brecete", "mefistotales-cell/ayasiz-erken-uyari"];
async function zamanlayiciTetikle(env) {
  if (!env.GH_ZAMANLAYICI) { console.log("zamanlayici: GH_ZAMANLAYICI yok, atlandı"); return; }
  for (const depo of ZAMANLAYICI_DEPOLAR) {
    try {
      const r = await fetch("https://api.github.com/repos/" + depo + "/actions/workflows/zamanlayici.yml/dispatches", {
        method: "POST",
        headers: { "Authorization": "Bearer " + env.GH_ZAMANLAYICI, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "cukurovadefteri-zamanlayici", "Content-Type": "application/json" },
        body: JSON.stringify({ ref: "main" }),
        signal: AbortSignal.timeout(10000)
      });
      console.log("zamanlayici " + depo + ": " + r.status);
    } catch (e) {
      console.log("zamanlayici " + depo + ": hata " + (e && e.message));
    }
  }
}

export default {
  async scheduled(olay, env, ctx) {
    ctx.waitUntil(zamanlayiciTetikle(env));
    ctx.waitUntil(ibbHalDene(env).catch((e) => console.log("ibb-hal-deneme: " + (e && e.message))));
  },
  async fetch(istek, env) {
    const yanit2 = await isle(istek, env);
    if (new URL(istek.url).hostname.endsWith(".workers.dev")) {
      const kopya = new Response(yanit2.body, yanit2);
      kopya.headers.set("X-Robots-Tag", "noindex, nofollow");
      return kopya;
    }
    return yanit2;
  }
};
var IZINLI_ALICI = /* @__PURE__ */ new Set(["smmm.sahbaz33@hotmail.com", "bilgi@cukurovadefteri.com"]);
export class Posta extends WorkerEntrypoint {
  async gonder(govde2) {
    if (!this.env.BREVO_API_KEY || !govde2 || !Array.isArray(govde2.to) || !govde2.to.every((a) => IZINLI_ALICI.has(a.email))) return false;
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": this.env.BREVO_API_KEY, "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ ...govde2, sender: { name: govde2.sender?.name || "Form", email: "bilgi@cukurovadefteri.com" } })
    });
    return r.ok;
  }
};
