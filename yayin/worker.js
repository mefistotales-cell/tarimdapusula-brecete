/* cukurovadefteri.com sunucusu (Cloudflare Worker).
   - Dosyalar paketle.mjs ile .derleme/varliklar.js içine gömülür.
   - cukurovadefteri.com -> www (301). Adresler .html ile kalır; uzantısız adres .html'e yönlenir.
   - Eski yazi.html?id= / kategori.html?id= adresleri sabit sayfa varsa oraya 301.
   - Olmayan adres 404.html'i 404 koduyla gösterir.
   - /api/sorun: "Sorununu anlat" formu (functions/api/sorun.js).
   - *.workers.dev önizlemesi arama motorlarına kapalıdır. */
import { WorkerEntrypoint } from 'cloudflare:workers';
import { VARLIKLAR } from './.derleme/varliklar.js';
import { onRequestPost as sorunGonder } from './functions/api/sorun.js';

const ASIL = 'www.cukurovadefteri.com';
const ikili = {};

function govde(v) {
  if (v.s !== undefined) return v.s;
  if (!ikili[v.b.length + v.t]) {
    const ham = atob(v.b); const dizi = new Uint8Array(ham.length);
    for (let i = 0; i < ham.length; i++) dizi[i] = ham.charCodeAt(i);
    ikili[v.b.length + v.t] = dizi;
  }
  return ikili[v.b.length + v.t];
}
function onbellek(yol) {
  if (yol.startsWith('/assets/')) return 'public, max-age=2592000';
  if (yol.endsWith('.css')) return 'public, max-age=86400';
  if (yol === '/sw.js') return 'no-cache';
  if (yol === '/haber/icerik.json') return 'public, max-age=300';
  return 'public, max-age=300';
}
function basliklar(ek) {
  const h = new Headers(ek);
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  return h;
}
function sun(yol, istek, durum) {
  const v = VARLIKLAR[yol];
  const h = basliklar({ 'Content-Type': v.t, 'Cache-Control': durum === 404 ? 'no-store' : onbellek(yol) });
  return new Response(istek.method === 'HEAD' ? null : govde(v), { status: durum || 200, headers: h });
}
function yonlendir(url, yol) { return Response.redirect(new URL(yol, url.origin).toString(), 301); }

async function isle(istek, env) {
  const url = new URL(istek.url);
  if (url.hostname === 'cukurovadefteri.com') { url.hostname = ASIL; return Response.redirect(url.toString(), 301); }

  if (url.pathname === '/api/sorun') {
    if (istek.method !== 'POST') return new Response('Yalnızca POST', { status: 405 });
    return sorunGonder({ request: istek, env });
  }
  if (istek.method !== 'GET' && istek.method !== 'HEAD') return new Response('İzin verilmeyen yöntem', { status: 405 });

  let yol = decodeURIComponent(url.pathname);
  const id = url.searchParams.get('id');
  if (id && /^[a-z0-9-]+$/.test(id) && (yol === '/yazi.html' || yol === '/kategori.html')) {
    const hedef = (yol === '/yazi.html' ? '/yazi/' : '/kategori/') + id + '.html';
    if (VARLIKLAR[hedef]) return yonlendir(url, hedef);
  }
  if (yol === '/index.html') return yonlendir(url, '/' + url.search);
  if (yol.endsWith('/')) yol += 'index.html';
  if (VARLIKLAR[yol]) return sun(yol, istek);
  if (!/\.[a-z0-9]+$/i.test(yol) && VARLIKLAR[yol + '.html']) return yonlendir(url, yol + '.html' + url.search);
  return sun('/404.html', istek, 404);
}

export default {
  async fetch(istek, env) {
    const yanit = await isle(istek, env);
    if (new URL(istek.url).hostname.endsWith('.workers.dev')) {
      const kopya = new Response(yanit.body, yanit);
      kopya.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return kopya;
    }
    return yanit;
  }
};

/* İç e-posta kapısı: yalnızca aynı hesaptaki Worker'lar servis bağlantısıyla çağırabilir, internetten erişilemez.
   konkordatotakip Worker'ı görüşme formunu bununla gönderir; Brevo anahtarı tek yerde (bu Worker'da) kalır. */
const IZINLI_ALICI = new Set(['smmm.sahbaz33@hotmail.com', 'bilgi@cukurovadefteri.com']);
export class Posta extends WorkerEntrypoint {
  async gonder(govde) {
    if (!this.env.BREVO_API_KEY || !govde || !Array.isArray(govde.to) || !govde.to.every((a) => IZINLI_ALICI.has(a.email))) return false;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST', headers: { 'api-key': this.env.BREVO_API_KEY, 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ ...govde, sender: { name: govde.sender?.name || 'Form', email: 'bilgi@cukurovadefteri.com' } })
    });
    return r.ok;
  }
}
