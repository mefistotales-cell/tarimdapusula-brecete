/* Kenardaki hava kutusu: /api/hava verisini ikon, sıcaklık ve kısa aralık olarak çizer. */
(function () {
  'use strict';
  var kap = document.getElementById('hava-izgara');
  if (!kap) return;
  var guncelEl = document.getElementById('hava-guncel');
  var son = 0, yukleniyor = false;
  var gunBic = new Intl.DateTimeFormat('tr-TR', { weekday: 'short', timeZone: 'Europe/Istanbul' });

  var IKON = {
    gunes: '<circle cx="16" cy="16" r="6" fill="var(--hasat)"/><g fill="none" stroke="var(--hasat)" stroke-width="2" stroke-linecap="round"><path d="M16 3v3.5M16 25.5V29M3 16h3.5M25.5 16H29M6.2 6.2l2.5 2.5M23.3 23.3l2.5 2.5M6.2 25.8l2.5-2.5M23.3 8.7l2.5-2.5"/></g>',
    ay: '<path fill="var(--hasat)" d="M20.2 5.2a11 11 0 1 0 6.2 17.3 9.2 9.2 0 1 1-6.2-17.3z"/>',
    azbulut: '<circle cx="12.5" cy="12" r="5" fill="var(--hasat)"/><g fill="none" stroke="var(--hasat)" stroke-width="1.7" stroke-linecap="round"><path d="M12.5 3.2v2.4M3.8 12h2.4M6.2 6.2l1.7 1.7M18.6 6.2 16.9 7.9"/></g><path fill="var(--kagit)" stroke="currentColor" stroke-width="1.6" d="M10.5 22.2h12.2a4.3 4.3 0 0 0 .3-8.6 6.2 6.2 0 0 0-11.7 1.7 3.8 3.8 0 0 0-.8 6.9z"/>',
    'azbulut-gece': '<path fill="var(--hasat)" d="M14.8 6.2a7.4 7.4 0 1 0 4.4 11.6 6.2 6.2 0 1 1-4.4-11.6z"/><path fill="var(--kagit)" stroke="currentColor" stroke-width="1.6" d="M10.5 22.2h12.2a4.3 4.3 0 0 0 .3-8.6 6.2 6.2 0 0 0-11.7 1.7 3.8 3.8 0 0 0-.8 6.9z"/>',
    parcali: '<circle cx="11.5" cy="11" r="5.2" fill="var(--hasat)"/><g fill="none" stroke="var(--hasat)" stroke-width="1.7" stroke-linecap="round"><path d="M11.5 2.8v2.3M3 11h2.3M5.5 5.5l1.6 1.6"/></g><path fill="var(--kagit)" stroke="currentColor" stroke-width="1.7" d="M8.8 23.2h15.2A4.8 4.8 0 0 0 24.4 14 7 7 0 0 0 11 16.2a4.3 4.3 0 0 0-2.2 7z"/>',
    'parcali-gece': '<path fill="var(--hasat)" d="M13.6 5.4a7.6 7.6 0 1 0 4.6 12 6.3 6.3 0 1 1-4.6-12z"/><path fill="var(--kagit)" stroke="currentColor" stroke-width="1.7" d="M8.8 23.2h15.2A4.8 4.8 0 0 0 24.4 14 7 7 0 0 0 11 16.2a4.3 4.3 0 0 0-2.2 7z"/>',
    bulut: '<path fill="var(--kagit)" stroke="currentColor" stroke-width="1.8" d="M7.2 22.8h17.2A5.3 5.3 0 0 0 24.8 12 8 8 0 0 0 9.6 14.6 4.8 4.8 0 0 0 7.2 22.8z"/>',
    yagmur: '<path fill="var(--kagit)" stroke="currentColor" stroke-width="1.7" d="M7.4 17.6h16.8A5 5 0 0 0 24.5 7.6 7.6 7.6 0 0 0 10 10a4.6 4.6 0 0 0-2.6 7.6z"/><g fill="none" stroke="var(--yesil)" stroke-width="1.8" stroke-linecap="round"><path d="m11 21 1.6 4.6M16 21l1.6 4.6M21 21l1.6 4.6"/></g>',
    firtina: '<path fill="var(--kagit)" stroke="currentColor" stroke-width="1.7" d="M7.4 16.8h16.8A5 5 0 0 0 24.5 6.8 7.6 7.6 0 0 0 10 9.2a4.6 4.6 0 0 0-2.6 7.6z"/><path fill="var(--hasat)" d="M17.2 16.2h-3.4l-1.5 6.2h2.3L13 29.2l6.2-8.4h-3.2z"/>',
    sis: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 10.5h16M4 16h24M7 21.5h15M9 27h11"/></g>',
    kar: '<path fill="var(--kagit)" stroke="currentColor" stroke-width="1.7" d="M7.4 16.8h16.8A5 5 0 0 0 24.5 6.8 7.6 7.6 0 0 0 10 9.2a4.6 4.6 0 0 0-2.6 7.6z"/><g fill="var(--yesil)"><circle cx="11.2" cy="22.2" r="1.15"/><circle cx="16" cy="25.4" r="1.15"/><circle cx="20.8" cy="22.2" r="1.15"/><circle cx="13.4" cy="28.2" r="1.05"/><circle cx="18.8" cy="28.2" r="1.05"/></g>'
  };

  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin != null) e.textContent = metin;
    return e;
  }
  function der(n) { return n == null ? '-' : String(Math.round(n)).replace('-', '\u2212') + '\u00B0'; }
  function ondalik(n) { return String(n).replace('.', ','); }
  function gunAdi(tarih, bugun, kisa) {
    if (tarih === 'bu gece') return 'bu gece';
    if (tarih === bugun) return 'bugün';
    var d = new Date(tarih + 'T12:00:00+03:00'), b = new Date(bugun + 'T12:00:00+03:00');
    var fark = Math.round((d - b) / 864e5);
    if (fark === 1) return 'yarın';
    var ad = gunBic.format(d);
    return kisa ? ad.replace('.', '') : ad;
  }
  function geceMi(zaman, kaynak) {
    if (!zaman) return false;
    var s = parseInt(String(zaman).slice(0, 2), 10);
    if (isNaN(s)) return false;
    if (kaynak === 'model') {
      var simdi = new Date();
      var yerel = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', hour12: false }).format(simdi);
      s = parseInt(yerel, 10);
    }
    return s >= 18 || s < 7;
  }
  function ikonTur(durum, gece) {
    var d = (durum || '').toLocaleLowerCase('tr-TR');
    var t;
    if (/gök gürültü/.test(d)) t = 'firtina';
    else if (/kar/.test(d)) t = 'kar';
    else if (/yağmur|sağanak|çise/.test(d)) t = 'yagmur';
    else if (/sis|pus/.test(d)) t = 'sis';
    else if (/açık/.test(d)) t = gece ? 'ay' : 'gunes';
    else if (/az bulut/.test(d)) t = gece ? 'azbulut-gece' : 'azbulut';
    else if (/parçalı/.test(d)) t = gece ? 'parcali-gece' : 'parcali';
    else if (/bulut|kapalı/.test(d)) t = 'bulut';
    else t = gece ? 'parcali-gece' : 'parcali';
    return t;
  }
  function svgIkon(tur, etiket) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 32 32');
    svg.setAttribute('width', '32');
    svg.setAttribute('height', '32');
    svg.setAttribute('class', 'hava-ikon hava-ikon-' + tur);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', etiket || '');
    svg.setAttribute('focusable', 'false');
    var title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    title.textContent = etiket || '';
    svg.appendChild(title);
    var govde = IKON[tur] || IKON.parcali;
    svg.insertAdjacentHTML('beforeend', govde);
    return svg;
  }
  function ipucuMetni(i, bugun) {
    var g = gunAdi(i.tarih, bugun);
    if (i.tur === 'don') return 'Don riski: ' + g + ' en düşük ' + der(i.deger) + 'C.';
    if (i.tur === 'yagis') return 'Yağış: ' + g + ' yaklaşık ' + ondalik(i.deger) + ' mm.';
    if (i.tur === 'ruzgar') return 'Rüzgâr: ' + g + ' saatte ' + i.deger + ' km’ye kadar.';
    if (i.tur === 'sicak') return 'Sıcaklık: ' + g + ' en yüksek ' + der(i.deger) + 'C.';
    return '';
  }
  function kart(s, bugun) {
    var k = el('article', 'hava-kart');
    var sm = s.simdi || {};
    var durum = sm.durum || 'Hava durumu';
    var etiket = s.ad + ', ' + durum + (sm.sicaklik != null ? ', ' + Math.round(sm.sicaklik) + ' derece' : '');
    k.setAttribute('aria-label', etiket);
    var gece = geceMi(sm.zaman, sm.kaynak);
    k.appendChild(svgIkon(ikonTur(durum, gece), durum));
    var orta = el('div', 'hava-metin');
    orta.appendChild(el('p', 'hava-ad', s.ad));
    var g0 = (s.gunler || [])[0];
    var mn = s.gece, mx = g0 && g0.tarih === bugun ? g0.max : (g0 && g0.max);
    if (mn != null || mx != null) {
      var ar = el('p', 'hava-aralik', der(mn) + ' / ' + der(mx));
      ar.setAttribute('aria-label', 'Bu gece en düşük ' + der(mn) + 'C, bugün en yüksek ' + der(mx) + 'C');
      orta.appendChild(ar);
    }
    k.appendChild(orta);
    if (sm.sicaklik != null) k.appendChild(el('span', 'hava-sic', der(sm.sicaklik) + 'C'));
    return k;
  }
  function gunlerListesi(sehirler, bugun) {
    var ul = el('ul', 'hava-gunler');
    ul.setAttribute('aria-label', 'Sıradaki günler');
    var gunler = {};
    sehirler.forEach(function (s) {
      (s.gunler || []).forEach(function (g) {
        if (g.tarih === bugun) return;
        if (!gunler[g.tarih]) gunler[g.tarih] = g;
      });
    });
    Object.keys(gunler).sort().slice(0, 3).forEach(function (t) {
      var g = gunler[t];
      var li = el('li');
      var ad = gunAdi(t, bugun, true);
      li.appendChild(svgIkon(ikonTur(g.durum, false), (ad + ', ' + (g.durum || '')).trim()));
      li.appendChild(document.createTextNode(ad + ' ' + der(g.min) + '/' + der(g.max)));
      ul.appendChild(li);
    });
    return ul.childNodes.length ? ul : null;
  }
  function ciz(v) {
    var yeni = document.createDocumentFragment();
    v.sehirler.forEach(function (s) { yeni.appendChild(kart(s, v.tarih)); });
    v.sehirler.forEach(function (s) {
      (s.ipucu || []).slice(0, 1).forEach(function (i) {
        var m = ipucuMetni(i, v.tarih);
        if (m) {
          var p = el('p', 'hava-uyari', s.ad + ': ' + m);
          yeni.appendChild(p);
        }
      });
    });
    var gl = gunlerListesi(v.sehirler, v.tarih);
    if (gl) yeni.appendChild(gl);
    kap.textContent = '';
    kap.appendChild(yeni);
    if (guncelEl) {
      /* Ölçüm saati: havalimanları (METAR) yarım saatte bir rapor verir; en yeni ölçümün saati ayrıca yazılır. */
      var olc = v.sehirler.map(function (s) { return s.simdi && s.simdi.kaynak === 'gozlem' ? s.simdi.zaman : null; }).filter(Boolean).sort().pop();
      guncelEl.textContent = 'Güncelleme: ' + v.saat + (olc ? ' · son ölçüm ' + olc : '') + (v.eski ? ' (son veri)' : '');
    }
  }
  function yukle() {
    if (yukleniyor) return;
    yukleniyor = true;
    fetch('/api/hava', { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (v) {
      if (!v || !v.sehirler) throw new Error('bos');
      ciz(v);
      son = Date.now();
    }).catch(function () {
      if (!son && guncelEl) guncelEl.textContent = '';
    }).then(function () { yukleniyor = false; });
  }
  yukle();
  /* Açık sayfa 5 dakikada bir tazelenir; sekmeye dönünce de veri 5 dakikadan eskiyse yeniden alınır. */
  setInterval(function () { if (!document.hidden && Date.now() - son > 3e5) yukle(); }, 6e4);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - son > 3e5) yukle(); });
})();
