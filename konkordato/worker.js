/* konkordatotakip.org sunucusu (Cloudflare Worker).
   - Dosyalar uret.mjs ile site/ klasörüne üretilir, paketle.mjs ile .derleme/varliklar.js içine gömülür.
   - konkordatotakip.org -> www (301). Uzantısız adres .html'e yönlenir.
   - Eski Wix adresleri (/g-nderi/..., /blog, /hizmetler vb.) yonlendirmeler.json ile 301.
   - /api/gorusme: görüşme talebi formu (gorusme.js).
   - *.workers.dev önizlemesi arama motorlarına kapalıdır. */
import { VARLIKLAR } from './.derleme/varliklar.js';
import { gorusmeGonder } from './gorusme.js';
import ESKI from './yonlendirmeler.json';

const ASIL = 'www.konkordatotakip.org';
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
  if (url.hostname === 'konkordatotakip.org') { url.hostname = ASIL; return Response.redirect(url.toString(), 301); }

  if (url.pathname === '/api/gorusme') {
    if (istek.method !== 'POST') return new Response('Yalnızca POST', { status: 405 });
    return gorusmeGonder(istek, env);
  }
  if (istek.method !== 'GET' && istek.method !== 'HEAD') return new Response('İzin verilmeyen yöntem', { status: 405 });

  let yol = decodeURIComponent(url.pathname);
  const EK = { '/blog': '/#rehberler', '/iletisim': '/#iletisim', '/hizmetler': '/#hizmet-baslik', '/hakkimda': '/yazilar/mehmet-salih-sahbaz-kimdir-mali-musavirlik-ve-konkordato-danismanligi.html' };
  const eski = EK[yol.replace(/\/$/, '')] || ESKI[yol] || ESKI[yol.replace(/\/$/, '')];
  if (eski) return yonlendir(url, eski);
  if (yol === '/index.html') return yonlendir(url, '/' + url.search);
  if (yol.endsWith('/index.html') && VARLIKLAR[yol]) return yonlendir(url, yol.slice(0, -10) + url.search);
  if (!yol.endsWith('/') && VARLIKLAR[yol + '/index.html']) return yonlendir(url, yol + '/' + url.search);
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
