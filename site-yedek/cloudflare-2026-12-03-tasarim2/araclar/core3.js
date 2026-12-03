/* Tasarım 2, küçük ek: arşiv özet satır uzunluğu. */
function applyToParsed3(V) {
  var stats = { css: 0, html: 0, cssVer: 0 };
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  var k = '/haber/anasayfa.css';
  var a = 'article.haber p.ozet { max-width: 36rem; }';
  var css = V[k].s;
  must(css.split(a).length === 2, 'ozet kuralı tek olmalı');
  V[k].s = css.replace(a, 'article.haber p.ozet { max-width: 32rem; }'); stats.css = 1;
  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    if (e.s.indexOf('anasayfa.css?v=duzen8') >= 0) { e.s = e.s.split('anasayfa.css?v=duzen8').join('anasayfa.css?v=duzen9'); stats.cssVer++; stats.html++; }
  });
  must(stats.cssVer >= 180, 'sürüm sayacı ' + stats.cssVer);
  return stats;
}
