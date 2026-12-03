/* Tasarım 4 (3 Aralık 2026): arşiv ay/gün katlama, /haberler/ 301, hava kutusu CLS ve 13px metin. */
function applyToParsed7(V, tail) {
  var F = __FILES__;
  var stats = { arsivHtml: 0, arsivJs: 0, havaCss: 0, havaCssVer: 0, redirect: 0 };
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  function shaSync(s) { return F.__sha_unused; }
  // canlı dosya, benim çektiğim (değişmemiş) sürümle aynı olmalı; yoksa yamayı uygulama
  must(V['/arsiv.html'] && V['/arsiv.html'].s === F.arsivHtmlEski, 'arsiv.html canlıda değişmiş');
  must(V['/haber/arsiv.js'] && V['/haber/arsiv.js'].s === F.arsivJsEski, 'arsiv.js canlıda değişmiş');
  must(V['/haber/hava.css'] && V['/haber/hava.css'].s === F.havaCssEski, 'hava.css canlıda değişmiş');
  V['/arsiv.html'].s = F.arsivHtmlYeni; stats.arsivHtml = 1;
  V['/haber/arsiv.js'].s = F.arsivJsYeni; stats.arsivJs = 1;
  V['/haber/hava.css'].s = F.havaCssYeni; stats.havaCss = 1;
  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    if (e.s.indexOf('hava.css?v=2') >= 0) { e.s = e.s.split('hava.css?v=2').join('hava.css?v=3'); stats.havaCssVer++; }
  });
  must(stats.havaCssVer >= 1, 'hava.css sürümü bulunamadı');
  var eski = '  "/haberler.html": "/arsiv.html",\n';
  must(tail.split(eski).length === 2, 'ESKI_YOLLAR kalıbı');
  must(tail.indexOf('"/haberler/index.html"') < 0, 'yönlendirme zaten var');
  tail = tail.replace(eski, eski + '  "/haberler/index.html": "/arsiv.html",\n'); stats.redirect = 1;
  return { stats: stats, tail: tail };
}
