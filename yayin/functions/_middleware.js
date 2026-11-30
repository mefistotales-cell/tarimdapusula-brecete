/* Bütün isteklerin önünden geçer (Cloudflare Pages Functions).
   1. cukurovadefteri.com -> www.cukurovadefteri.com (kalıcı yönlendirme).
   2. Eski sorgulu adresler (yazi.html?id=..., kategori.html?id=...) sabit sayfası varsa oraya kalıcı yönlenir;
      Google iki adresi tek sayfa sayar. Sabit sayfası olmayan yazı eski adresinde açılmaya devam eder.
   3. Adresler .html ile kalır: Cloudflare Pages normalde /a.html adresini /a adresine yönlendirir; Google'daki bütün
      adresler .html ile bittiği için burada dosya doğrudan verilir, uzantısız adres de .html'e kalıcı yönlenir.
      Olmayan sayfa 404.html'i 404 koduyla gösterir.
   4. Önizleme adresleri (*.pages.dev) arama motorlarına kapalıdır; asıl adresle yarışmasınlar. */
const ASIL = 'www.cukurovadefteri.com';

export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);

  if (url.hostname === 'cukurovadefteri.com') {
    url.hostname = ASIL;
    return Response.redirect(url.toString(), 301);
  }

  const id = url.searchParams.get('id');
  if (id && /^[a-z0-9-]+$/.test(id) && (url.pathname === '/yazi.html' || url.pathname === '/kategori.html')) {
    const hedef = (url.pathname === '/yazi.html' ? '/yazi/' : '/kategori/') + id + '.html';
    const var_mi = await ctx.env.ASSETS.fetch(new URL(hedef.slice(0, -5), url.origin), { method: 'HEAD', redirect: 'manual' });
    if (var_mi.status === 200) return Response.redirect(new URL(hedef, url.origin).toString(), 301);
  }

  let yanit = await htmlYanit(ctx, url);
  if (url.hostname.endsWith('.pages.dev')) {
    const kopya = new Response(yanit.body, yanit);
    kopya.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return kopya;
  }
  return yanit;
}

async function htmlYanit(ctx, url) {
  const yol = url.pathname;
  if (yol.endsWith('.html') && yol !== '/index.html') {
    const r = await ctx.env.ASSETS.fetch(new URL(yol.slice(0, -5) + url.search, url.origin), ctx.request);
    if (r.status === 200) return r;
    return bulunamadi(ctx, url);
  }
  if (yol !== '/' && !yol.endsWith('/') && !/\.[a-z0-9]+$/i.test(yol) && !yol.startsWith('/api/')) {
    const r = await ctx.env.ASSETS.fetch(new URL(yol, url.origin), { method: 'HEAD', redirect: 'manual' });
    if (r.status === 200) return Response.redirect(new URL(yol + '.html' + url.search, url.origin).toString(), 301);
    return bulunamadi(ctx, url);
  }
  const r = await ctx.next();
  if (r.status === 404) return bulunamadi(ctx, url);
  return r;
}

async function bulunamadi(ctx, url) {
  const s = await ctx.env.ASSETS.fetch(new URL('/404', url.origin));
  return new Response(s.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
