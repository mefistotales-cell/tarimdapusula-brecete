/* Tasarım 2, ek 3: çerez bandı odaklanan ögeyi örtmesin (WCAG 2.4.11). */
function applyToParsed5(V) {
  var stats = { cerez: 0, html: 0, cerezVer: 0 };
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  function once(s, a, b, w) { var i = s.indexOf(a); must(i >= 0 && s.indexOf(a, i + 1) < 0, w); return s.slice(0, i) + b + s.slice(i + a.length); }
  var k = '/cerez-bandi.js';
  var c = V[k].s;
  must(c.indexOf('focusin') < 0, 'çerez zaten yamalı');
  c = once(c, "    yerAc(b);\n    if (window.visualViewport) {",
    "    yerAc(b);\n" +
    "    function odakGorunur(ev) {\n" +
    "      var e = ev.target;\n" +
    "      if (!b.parentNode || !e || !e.getBoundingClientRect || b.contains(e)) return;\n" +
    "      var r = e.getBoundingClientRect(), t = b.getBoundingClientRect().top;\n" +
    "      if (r.bottom > t && r.top < window.innerHeight) window.scrollBy(0, r.bottom - t + 16);\n" +
    "    }\n" +
    "    document.addEventListener('focusin', odakGorunur);\n" +
    "    if (window.visualViewport) {", 'yerAc çağrısı');
  c = once(c, "      document.body.classList.remove('cerez-acik');\n", "      document.body.classList.remove('cerez-acik');\n      document.removeEventListener('focusin', odakGorunur);\n", 'sec içi');
  V[k].s = c; stats.cerez = 1;
  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    if (e.s.indexOf('/cerez-bandi.js?v=5') >= 0) { e.s = e.s.split('/cerez-bandi.js?v=5').join('/cerez-bandi.js?v=6'); stats.cerezVer++; stats.html++; }
  });
  must(stats.cerezVer >= 180, 'sürüm sayacı ' + stats.cerezVer);
  return stats;
}
