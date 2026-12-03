/* Tasarım 4b (3 Aralık 2026): mobil hava kaynak satırı tek satıra (kesmeli) geri alındı, soğuk yüklemede CLS regresyonu düzeltildi. */
function applyToParsed8(V, tail) {
  var F = __FILES__;
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  must(V['/haber/hava.css'] && V['/haber/hava.css'].s === F.havaCssEski, 'hava.css canlıda beklenen sürümde değil');
  V['/haber/hava.css'].s = F.havaCssYeni;
  var n = 0;
  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    if (e.s.indexOf('hava.css?v=3') >= 0) { e.s = e.s.split('hava.css?v=3').join('hava.css?v=4'); n++; }
  });
  must(n >= 1, 'hava.css?v=3 bulunamadı');
  return { stats: { havaCss: 1, ver: n }, tail: tail };
}
