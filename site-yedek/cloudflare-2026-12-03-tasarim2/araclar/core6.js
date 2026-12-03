/* Tasarım 3 (3 Aralık 2026, 14:50): hal fiyatları sıkı görünüm. CSS metni /workspace/fiyatlar/build/sablon.js (HAL_CSS) içinden gelir. */
function applyToParsed6(V) {
  var HAL_CSS = __HAL_CSS__;
  var stats = { css: 0, js: 0, haller: 0, cssVer: 0, jsVer: 0, html: 0 };
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  function once(s, a, b, w) { var i = s.indexOf(a); must(i >= 0 && s.indexOf(a, i + 1) < 0, w); return s.slice(0, i) + b + s.slice(i + a.length); }

  var ck = '/haber/anasayfa.css';
  var css = V[ck].s;
  must(css.indexOf('Tasarım 3 (3 Aralık') < 0, 'css zaten yamalı');
  V[ck].s = css.replace(/\s*$/, '\n') + '\n' + HAL_CSS + '\n'; stats.css = 1;

  var jk = '/haber/anasayfa.js';
  var js = V[jk].s;
  must(js.indexOf('hal-kart') < 0, 'js zaten yamalı');
  js = once(js, "if (hl && $('hal-tablolar')) {", "if (hl && $('hal-tablolar') && !$('hal-tablolar').querySelector('.hal-kart')) {", 'hal çizici koruması');
  js = once(js, "[].slice.call(document.querySelectorAll('#borsa-tablolar .borsa-kart, #hal-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 6, 'Tüm satırları göster'); });",
    "[].slice.call(document.querySelectorAll('#borsa-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 6, 'Tüm satırları göster'); });\n    [].slice.call(document.querySelectorAll('#hal-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 4, 'Tüm satırları göster'); });", 'tablo sınırı');
  V[jk].s = js; stats.js = 1;

  var hk = '/haller.html';
  must(V[hk] && V[hk].s, 'haller yok');
  var hs = V[hk].s;
  var eski = '.hal-tek{grid-template-columns:1fr!important}';
  must(hs.split(eski).length === 2, 'haller STIL kalıbı');
  V[hk].s = hs.replace(eski, ''); stats.haller = 1;

  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    var s = e.s, o = s;
    if (s.indexOf('anasayfa.css?v=duzen9') >= 0) { s = s.split('anasayfa.css?v=duzen9').join('anasayfa.css?v=duzen10'); stats.cssVer++; }
    if (s.indexOf('anasayfa.js?v=tasarim2-20261203') >= 0) { s = s.split('anasayfa.js?v=tasarim2-20261203').join('anasayfa.js?v=tasarim3-20261203'); stats.jsVer++; }
    if (s !== o) { e.s = s; stats.html++; }
  });
  must(stats.cssVer >= 180 && stats.jsVer === 1, 'sürüm sayaçları ' + JSON.stringify(stats));
  return stats;
}
