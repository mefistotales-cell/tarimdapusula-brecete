/* Çukurova Defteri: ana sayfa ve arşiv ayrımı yazının tarihinden hesaplanır.
 * icerik.json dosyasına arşiv alanı yazılmaz. */
(function (g) {
  'use strict';
  /* Bir yazı (son dakika ya da başka herhangi bir haber) yayımlandığı günün ertesinde arşive geçer.
   * ANA_SAYFA_GUN = 1: yalnızca bugünün (Türkiye saatiyle) yazıları "taze" sayılır. */
  var ANA_SAYFA_GUN = 1;
  var ANA_SAYFA_EN_AZ = 6;
  /* Haber sitesinin açıldığı gün. Bu tarihten önceki yazılar arşive alınır.
   * Bir günlük pencere, sonraki günlerde kendiliğinden devralır. */
  var YAYIN_GUNU = '2026-11-24';

  function gunTarihi(t) {
    var p = String(t || '').split('-');
    if (p.length !== 3) return null;
    var yil = +p[0], ay = +p[1], gun = +p[2];
    if (!yil || !ay || !gun) return null;
    return new Date(yil, ay - 1, gun);
  }

  /* Gün sınırı ziyaretçinin saatine değil Türkiye saatine göre çizilir. */
  function bugununGunu() {
    try {
      var iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
      var g = gunTarihi(iso);
      if (g) return g;
    } catch (e) {}
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function sirala(list) {
    return (list || []).slice().sort(function (a, b) {
      return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0;
    });
  }

  function arsivdeMi(y, bugun) {
    bugun = bugun || bugununGunu();
    var t = gunTarihi(y && y.tarih);
    if (!t) return true;
    var yayin = gunTarihi(YAYIN_GUNU);
    if (yayin && t < yayin) return true;
    var kesim = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() - (ANA_SAYFA_GUN - 1));
    return t < kesim;
  }

  function anaSayfaYazilari(list, bugun) {
    bugun = bugun || bugununGunu();
    var hepsi = sirala(list);
    var taze = hepsi.filter(function (y) { return !arsivdeMi(y, bugun); });
    if (taze.length >= ANA_SAYFA_EN_AZ || taze.length === hepsi.length) return taze;
    return hepsi.slice(0, ANA_SAYFA_EN_AZ);
  }

  function arsivYazilari(list, bugun) {
    bugun = bugun || bugununGunu();
    return sirala(list).filter(function (y) { return arsivdeMi(y, bugun); });
  }

  g.CDArsiv = {
    ANA_SAYFA_GUN: ANA_SAYFA_GUN,
    ANA_SAYFA_EN_AZ: ANA_SAYFA_EN_AZ,
    gunTarihi: gunTarihi,
    bugununGunu: bugununGunu,
    sirala: sirala,
    arsivdeMi: arsivdeMi,
    anaSayfaYazilari: anaSayfaYazilari,
    arsivYazilari: arsivYazilari
  };
})(window);
