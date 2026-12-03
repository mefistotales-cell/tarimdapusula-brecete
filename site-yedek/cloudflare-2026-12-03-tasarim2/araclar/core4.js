/* Tasarım 2, ek 2: og:title satırındaki fazladan ">" karakteri (146 yazı sayfasında gövdenin başında görünüyordu). */
function applyToParsed4(V) {
  var stats = { html: 0, duzeltilen: 0 };
  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    var n = 0;
    var s = e.s.replace(/(<meta property="og:title" content="[^"\n]*">)>/g, function (_, a) { n++; return a; });
    if (n) { if (n !== 1) throw new Error('ÖNKOŞUL: ' + p + ' sayfasında ' + n + ' eşleşme'); e.s = s; stats.html++; stats.duzeltilen += n; }
  });
  if (stats.html < 100) throw new Error('ÖNKOŞUL: beklenenden az sayfa ' + stats.html);
  return stats;
}
