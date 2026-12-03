/* Hava durumu kutusu: /api/hava verisini çizer. Veri yoksa sayfadaki yedek bağlantılar kalır. */
(function () {
  'use strict';
  var kap = document.getElementById('hava-izgara');
  if (!kap) return;
  var guncelEl = document.getElementById('hava-guncel');
  var kaynakEl = document.getElementById('hava-kaynak');
  var son = 0, yukleniyor = false;
  var MGM = { mersin: 'https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx?il=Mersin', adana: 'https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx?il=Adana', tarsus: 'https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx?il=Mersin&ilce=Tarsus' };
  var gunBic = new Intl.DateTimeFormat('tr-TR', { weekday: 'long', timeZone: 'Europe/Istanbul' });

  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin != null) e.textContent = metin;
    return e;
  }
  function der(n) { return n == null ? '-' : String(Math.round(n)).replace('-', '\u2212') + '\u00B0'; }
  function ondalik(n) { return String(n).replace('.', ','); }
  function gunAdi(tarih, bugun) {
    if (tarih === 'bu gece') return 'bu gece';
    if (tarih === bugun) return 'bugün';
    var d = new Date(tarih + 'T12:00:00+03:00'), b = new Date(bugun + 'T12:00:00+03:00');
    var fark = Math.round((d - b) / 864e5);
    if (fark === 1) return 'yarın';
    return gunBic.format(d);
  }
  function bas(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function ipucuMetni(i, bugun) {
    var g = gunAdi(i.tarih, bugun);
    if (i.tur === 'don') return 'Don riski: ' + g + ' en d\u00FC\u015F\u00FCk ' + der(i.deger) + 'C bekleniyor (model tahmini).';
    if (i.tur === 'yagis') return 'Ya\u011F\u0131\u015F: ' + g + ' yakla\u015F\u0131k ' + ondalik(i.deger) + ' mm.';
    if (i.tur === 'ruzgar') return 'R\u00FCzg\u00E2r: ' + g + ' saatte ' + i.deger + ' km\u2019ye kadar.';
    if (i.tur === 'sicak') return 'S\u0131cakl\u0131k: ' + g + ' en y\u00FCksek ' + der(i.deger) + 'C.';
    return '';
  }
  function kart(s, bugun, ac) {
    var k = el('article', 'hava-kart');
    k.setAttribute('aria-label', s.ad + ' hava durumu');
    var h = el('h3', null, s.ad);
    var sm = s.simdi;
    if (sm) h.appendChild(el('small', null, sm.kaynak === 'gozlem' ? 'G\u00F6zlem ' + sm.zaman : 'Model tahmini ' + sm.zaman));
    if (sm && sm.istasyon) h.lastChild.title = sm.istasyon;
    k.appendChild(h);
    if (sm) {
      var satir = el('div', 'hava-simdi');
      var t = el('span', 'hava-sic', der(sm.sicaklik).replace(/\u00B0$/, '') + '\u00B0C');
      satir.appendChild(t);
      if (sm.durum) satir.appendChild(el('span', 'hava-durum', sm.durum));
      k.appendChild(satir);
      var ay = [];
      if (sm.ruzgarKmh != null) ay.push('R\u00FCzg\u00E2r ' + (sm.ruzgarYon ? sm.ruzgarYon + ' ' : '') + sm.ruzgarKmh + ' km/sa');
      if (sm.nem != null) ay.push('Nem %' + sm.nem);
      if (ay.length) k.appendChild(el('p', 'hava-ayrinti', ay.join(' \u00B7 ')));
    }
    var g0 = (s.gunler || [])[0];
    if (g0 && g0.tarih === bugun && (g0.max != null || s.gece != null)) {
      var oz = [];
      if (g0.max != null) oz.push('Bug\u00FCn en y\u00FCksek ' + der(g0.max) + 'C');
      if (s.gece != null) oz.push('bu gece en d\u00FC\u015F\u00FCk ' + der(s.gece) + 'C');
      k.appendChild(el('p', 'hava-ozet', oz.join(', ')));
    }
    (s.ipucu || []).slice(0, 2).forEach(function (i) {
      var m = ipucuMetni(i, bugun);
      if (m) k.appendChild(el('p', 'hava-ipucu', m));
    });
    var sonraki = (s.gunler || []).filter(function (x) { return x.tarih !== bugun; });
    if (sonraki.length) {
      var d = el('details');
      if (ac) d.open = true;
      d.appendChild(el('summary', null, 'S\u0131radaki g\u00FCnler'));
      var tb = el('table');
      var cap = el('caption', null, s.ad + ' g\u00FCnl\u00FCk tahmin');
      cap.style.cssText = 'position:absolute;left:-9999px';
      tb.appendChild(cap);
      var tbody = el('tbody');
      sonraki.forEach(function (x) {
        var tr = el('tr');
        var th = el('th', null, bas(gunAdi(x.tarih, bugun)));
        th.scope = 'row';
        tr.appendChild(th);
        tr.appendChild(el('td', 'sayi', der(x.min) + ' / ' + der(x.max)));
        var dur = x.durum || '';
        if (x.yagis >= 0.5) dur += (dur ? ', ' : '') + ondalik(x.yagis) + ' mm';
        tr.appendChild(el('td', null, dur));
        tbody.appendChild(tr);
      });
      tb.appendChild(tbody);
      d.appendChild(tb);
      k.appendChild(d);
    }
    return k;
  }
  function ciz(v) {
    var genis = window.matchMedia && window.matchMedia('(min-width:720px)').matches;
    var yeni = document.createDocumentFragment();
    v.sehirler.forEach(function (s) { yeni.appendChild(kart(s, v.tarih, genis)); });
    kap.textContent = '';
    kap.appendChild(yeni);
    kap.style.minHeight = '0';
    if (guncelEl) guncelEl.textContent = 'G\u00FCncelleme: ' + v.saat + (v.eski ? ' (kaynaklara ula\u015F\u0131lamad\u0131, son veri g\u00F6steriliyor)' : '');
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
  setInterval(function () { if (!document.hidden && Date.now() - son > 18e5) yukle(); }, 6e4);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - son > 18e5) yukle(); });
})();
