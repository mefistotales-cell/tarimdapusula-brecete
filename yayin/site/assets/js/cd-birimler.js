/* Çukurova Defteri: hava durumu, borsa ve hal birimleri.
   Görsel tasarım "tam görsel paket"ten (cdu-* sınıfları). Veriler gerçek kaynaktan gelir:
   - Hava: /api/hava (MET Norway tahmini ve havalimanı METAR gözlemi; functions/api/hava.js)
   - Borsa ve hal: /haber/piyasa.json (paketle.mjs, icerik.json ve borsa-gecmis.json'dan üretir)
   Örnek veya uydurma rakam yoktur; veri gelmezse birim kaynağa bağlantı gösterir. */
(function () {
  'use strict';

  var ICONS = {
    sun: '<svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="7" fill="#D49A3A"/><g stroke="#C6532D" stroke-width="2" stroke-linecap="round"><line x1="18" y1="4" x2="18" y2="8"/><line x1="18" y1="28" x2="18" y2="32"/><line x1="4" y1="18" x2="8" y2="18"/><line x1="28" y1="18" x2="32" y2="18"/><line x1="8.1" y1="8.1" x2="10.9" y2="10.9"/><line x1="25.1" y1="25.1" x2="27.9" y2="27.9"/><line x1="27.9" y1="8.1" x2="25.1" y2="10.9"/><line x1="10.9" y1="25.1" x2="8.1" y2="27.9"/></g></svg>',
    partly: '<svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="5.5" fill="#D49A3A"/><path d="M12 26h13a5 5 0 0 0 .8-9.9A7 7 0 0 0 12.4 14a5.5 5.5 0 0 0-.4 12Z" fill="#183E2F" opacity="0.9"/></svg>',
    cloud: '<svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M10 25h16a5 5 0 0 0 .7-9.9A7 7 0 0 0 13.5 13a5.6 5.6 0 0 0-3.5 12Z" fill="#183E2F" opacity="0.85"/></svg>',
    rain: '<svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M10 21h16a4.8 4.8 0 0 0 .7-9.5A6.8 6.8 0 0 0 13.5 10a5.2 5.2 0 0 0-3.5 11Z" fill="#183E2F"/><g stroke="#C6532D" stroke-width="2" stroke-linecap="round"><line x1="13" y1="25" x2="11.5" y2="30"/><line x1="19" y1="25" x2="17.5" y2="30"/><line x1="25" y1="25" x2="23.5" y2="30"/></g></svg>',
    frost: '<svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true"><g stroke="#183E2F" stroke-width="2" stroke-linecap="round"><line x1="18" y1="5" x2="18" y2="31"/><line x1="5" y1="18" x2="31" y2="18"/><line x1="9" y1="9" x2="27" y2="27"/><line x1="27" y1="9" x2="9" y2="27"/></g><circle cx="18" cy="18" r="3.2" fill="#C6532D"/></svg>'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n, h) {
    var x = Number(n);
    return x.toLocaleString('tr-TR', { minimumFractionDigits: h == null ? 2 : h, maximumFractionDigits: h == null ? 2 : h });
  }
  /* "14,50" → 14.5; "27,00–28,00" → [27, 28]; "İşlem yok" → null */
  function sayilar(s) {
    if (s == null) return [];
    var m = String(s).match(/\d+(?:\.\d{3})*(?:,\d+)?/g) || [];
    return m.map(function (t) { return parseFloat(t.replace(/\./g, '').replace(',', '.')); }).filter(function (x) { return !isNaN(x); });
  }
  var GUN = new Intl.DateTimeFormat('tr-TR', { weekday: 'short', timeZone: 'Europe/Istanbul' });
  var KISA = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short', timeZone: 'Europe/Istanbul' });
  function tarihTr(iso, bic) { return bic.format(new Date(iso + 'T12:00:00+03:00')); }

  function getJson(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }

  function bindTabs(group, cb) {
    var tabs = document.querySelectorAll('[data-group="' + group + '"] .cdu-tab');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        t.setAttribute('aria-selected', 'true');
        cb(t.getAttribute('data-key'));
      });
    });
  }
  function tabsHtml(group, items, secili) {
    return items.map(function (it) {
      return '<button class="cdu-tab" role="tab" type="button" aria-selected="' + (it.key === secili) + '" data-key="' + esc(it.key) + '">' + esc(it.ad) + '</button>';
    }).join('');
  }

  /* ---------------- 1) HAVA ---------------- */
  function ikon(durum) {
    var d = (durum || '').toLowerCase();
    if (/kar/.test(d)) return 'frost';
    if (/yağmur|sağanak|çisel|gök gürültü/.test(d)) return 'rain';
    if (/parçalı|az bulutlu/.test(d)) return 'partly';
    if (/bulut|kapalı|sis|pus/.test(d)) return 'cloud';
    return 'sun';
  }
  function yagisMm(x) { return x == null ? '–' : fmt(x, x >= 10 ? 0 : 1) + ' mm'; }

  /* Otomatik tarımsal değerlendirme: MET Norway tahmininden basit eşiklerle. Resmî uyarı değildir. */
  function uyarilar(s) {
    var g = s.gunler || [];
    var list = [];
    var minler = g.slice(0, 3).filter(function (x) { return x.min != null; });
    var enDusuk = minler.reduce(function (a, b) { return a && a.min <= b.min ? a : b; }, null);
    if (enDusuk) {
      var dm = enDusuk.min, gn = tarihTr(enDusuk.tarih, GUN);
      list.push(dm <= 0 ? { name: 'Don riski', level: 'danger', label: 'Yüksek', desc: gn + ' gecesi ' + dm + '°C bekleniyor; açıktaki fide ve narenciyede don önlemi alın.' }
        : dm <= 3 ? { name: 'Don riski', level: 'warn', label: 'Takip', desc: gn + ' gecesi ' + dm + '°C; çukur ve rüzgârsız alanlarda zirai don olabilir.' }
        : { name: 'Don riski', level: 'ok', label: 'Düşük', desc: 'Önümüzdeki 3 gecede en düşük ' + dm + '°C bekleniyor.' });
    }
    var bugun = g[0] || {};
    var ruz = s.simdi && s.simdi.ruzgarKmh;
    var yag0 = bugun.yagis || 0;
    if (ruz != null) {
      list.push(ruz > 20 || yag0 >= 2 ? { name: 'İlaçlama penceresi', level: 'danger', label: 'Uygun değil', desc: 'Rüzgâr ' + ruz + ' km/sa' + (yag0 >= 2 ? ', bugün ' + yagisMm(yag0) + ' yağış' : '') + '; ilaç sürüklenir veya yıkanır.' }
        : ruz > 12 || yag0 >= 0.5 ? { name: 'İlaçlama penceresi', level: 'warn', label: 'Dikkat', desc: 'Rüzgâr ' + ruz + ' km/sa; uygulamayı sabah erken veya akşamüstü sakin saate bırakın.' }
        : { name: 'İlaçlama penceresi', level: 'ok', label: 'Uygun', desc: 'Rüzgâr ' + ruz + ' km/sa; yağış beklenmiyor.' });
    }
    var enCok = g.slice(0, 4).reduce(function (a, b) { return a && (a.yagis || 0) >= (b.yagis || 0) ? a : b; }, null);
    if (enCok) {
      var y = enCok.yagis || 0, gy = tarihTr(enCok.tarih, GUN);
      list.push(y >= 10 ? { name: 'Yağış ve toprak', level: 'warn', label: 'Kuvvetli', desc: gy + ' günü ' + yagisMm(y) + ' yağış; tahliye kanallarını açın, ıslak tarlaya traktörle girmeyin.' }
        : y >= 1 ? { name: 'Yağış ve toprak', level: 'warn', label: 'Takip', desc: gy + ' günü ' + yagisMm(y) + ' yağış bekleniyor; gübre ve hasadı ona göre planlayın.' }
        : { name: 'Yağış ve toprak', level: 'ok', label: 'Kuru', desc: 'Önümüzdeki günlerde kayda değer yağış beklenmiyor.' });
    }
    return list;
  }
  function seviye(a) {
    return { card: a.level === 'danger' ? ' is-danger' : a.level === 'warn' ? ' is-warn' : '', badge: a.level === 'danger' ? 'cdu-badge-danger' : a.level === 'warn' ? 'cdu-badge-warn' : 'cdu-badge-ok' };
  }
  function kaynakSatiri(s, veri) {
    var n = s.simdi || {};
    var ne = n.kaynak === 'gozlem' ? 'Ölçüm: ' + esc(n.istasyon) + ', ' + esc(n.zaman) : 'Model tahmini, ' + esc(n.zaman);
    return ne + ' · Tahmin: <a href="https://www.met.no/en" target="_blank" rel="noopener">MET Norway</a> (CC BY 4.0)' + (n.kaynak === 'gozlem' ? ', gözlem: NOAA METAR' : '') + '. Uyarılar otomatik hesaptır; resmî uyarı için <a href="https://www.mgm.gov.tr/" target="_blank" rel="noopener">MGM</a>.';
  }

  function havaGenis(root, veri, id) {
    var s = veri.sehirler.filter(function (x) { return x.id === id; })[0] || veri.sehirler[0];
    var n = s.simdi || {};
    var g0 = (s.gunler || [])[0] || {};
    var al = uyarilar(s).map(function (a) {
      var c = seviye(a);
      return '<div class="cdu-alert-card' + c.card + '"><div class="cdu-alert-top"><span class="cdu-alert-name">' + esc(a.name) + '</span><span class="cdu-badge ' + c.badge + '">' + esc(a.label) + '</span></div><p class="cdu-alert-desc">' + esc(a.desc) + '</p></div>';
    }).join('');
    var gunler = (s.gunler || []).map(function (d) {
      return '<div class="cdu-day-cell"><div class="cdu-day-name">' + esc(tarihTr(d.tarih, GUN)) + '</div><div class="cdu-day-icon">' + ICONS[ikon(d.durum)] + '</div>' +
        '<div class="cdu-day-temps cdu-num">' + (d.max == null ? '–' : d.max) + '°<span>' + (d.min == null ? '–' : d.min + '°') + '</span></div>' +
        '<div class="cdu-day-rain cdu-num">' + esc(yagisMm(d.yagis)) + '</div></div>';
    }).join('');
    root.innerHTML =
      '<div class="cdu-weather-hero"><div class="cdu-weather-icon">' + ICONS[ikon(n.durum)] + '</div><div>' +
        '<div class="cdu-temp-main cdu-num">' + Math.round(n.sicaklik) + '°C</div>' +
        '<div class="cdu-weather-cond">' + esc(s.ad) + ' · ' + esc(n.durum || '') + '</div>' +
        '<div class="cdu-weather-sub cdu-num">' + (s.gece != null ? 'Bu gece en düşük ' + s.gece + '°C' : '') + '</div></div>' +
        '<div class="cdu-weather-stats">' +
          '<div class="cdu-stat-pill"><span class="cdu-stat-label">Rüzgâr</span><span class="cdu-stat-val cdu-num">' + esc(n.ruzgarKmh) + ' km/sa ' + esc(n.ruzgarYon || '') + '</span></div>' +
          '<div class="cdu-stat-pill"><span class="cdu-stat-label">Nem</span><span class="cdu-stat-val cdu-num">%' + esc(n.nem) + '</span></div>' +
          '<div class="cdu-stat-pill"><span class="cdu-stat-label">Bugün yağış</span><span class="cdu-stat-val cdu-num">' + esc(yagisMm(g0.yagis)) + '</span></div>' +
        '</div></div>' +
      '<div class="cdu-agro-alerts">' + al + '</div>' +
      '<div class="cdu-forecast-row">' + gunler + '</div>' +
      '<p class="cdu-meta cdu-kaynak">' + kaynakSatiri(s, veri) + '</p>';
  }

  function havaDar(root, veri, id) {
    var s = veri.sehirler.filter(function (x) { return x.id === id; })[0] || veri.sehirler[0];
    var n = s.simdi || {};
    var g0 = (s.gunler || [])[0] || {};
    var al = uyarilar(s).slice(0, 2).map(function (a) {
      var c = seviye(a);
      return '<div class="cdu-ws-alert' + c.card + '"><div class="cdu-ws-alert-row"><span class="cdu-ws-alert-name">' + esc(a.name) + '</span><span class="cdu-badge ' + c.badge + '">' + esc(a.label) + '</span></div><p>' + esc(a.desc) + '</p></div>';
    }).join('');
    var gunler = (s.gunler || []).map(function (d) {
      return '<div class="cdu-ws-day"><div class="cdu-ws-day-name">' + esc(tarihTr(d.tarih, GUN)) + '</div><div class="cdu-ws-day-ic">' + ICONS[ikon(d.durum)] + '</div><div class="cdu-ws-day-t cdu-num">' + (d.max == null ? '–' : d.max) + '°<span>' + (d.min == null ? '–' : d.min + '°') + '</span></div></div>';
    }).join('');
    root.innerHTML =
      '<div class="cdu-ws-now"><div class="cdu-ws-icon">' + ICONS[ikon(n.durum)] + '</div><div><div class="cdu-ws-temp cdu-num">' + Math.round(n.sicaklik) + '°C</div><div class="cdu-ws-cond">' + esc(s.ad) + ' · ' + esc(n.durum || '') + '</div></div></div>' +
      '<div class="cdu-ws-metrics"><div class="cdu-ws-metric"><span>Rüzgâr</span><strong class="cdu-num">' + esc(n.ruzgarKmh) + ' km/sa</strong></div><div class="cdu-ws-metric"><span>Nem</span><strong class="cdu-num">%' + esc(n.nem) + '</strong></div><div class="cdu-ws-metric"><span>Yağış</span><strong class="cdu-num">' + esc(yagisMm(g0.yagis)) + '</strong></div></div>' +
      '<div class="cdu-ws-alerts">' + al + '</div>' +
      '<div class="cdu-ws-days">' + gunler + '</div>' +
      '<p class="cdu-ws-kaynak">' + kaynakSatiri(s, veri) + ' <a href="/kategori/hava-ve-iklim.html">Ayrıntılı hava ve uyarılar</a></p>';
  }

  function havaKur() {
    var genis = document.getElementById('cdu-weather-content');
    var dar = document.getElementById('cdu-weather-sidebar-content');
    if (!genis && !dar) return;
    var secG = 'tarsus', secD = 'tarsus', sonVeri = null, son = 0, yukleniyor = false;
    function yukle() {
      if (yukleniyor) return;
      yukleniyor = true;
      getJson('/api/hava').then(function (veri) {
        if (!veri || !veri.sehirler || !veri.sehirler.length) throw new Error('boş');
        var ilkKez = !sonVeri;
        sonVeri = veri; son = Date.now();
        if (genis) havaGenis(genis, veri, secG);
        if (dar) havaDar(dar, veri, secD);
        if (ilkKez) {
          if (genis) bindTabs('weather', function (k) { secG = k; havaGenis(genis, sonVeri, k); });
          if (dar) bindTabs('weather-sidebar', function (k) { secD = k; havaDar(dar, sonVeri, k); });
        }
        /* Havalimanı ölçümü (METAR) yarım saatte bir gelir: en yeni ölçümün saati ayrıca yazılır. */
        var olc = veri.sehirler.map(function (x) { return x.simdi && x.simdi.kaynak === 'gozlem' ? x.simdi.zaman : null; }).filter(Boolean).sort().pop();
        var gun = document.querySelectorAll('[data-hava-guncel]');
        gun.forEach(function (e) {
          e.textContent = e.getAttribute('data-hava-guncel') === 'kisa' ? veri.saat : 'Güncelleme: ' + veri.saat + (olc ? ' · son ölçüm ' + olc : '') + (veri.eski ? ' (son veri)' : '');
        });
      }).catch(function () {
        if (sonVeri) return; /* tazeleme başarısızsa eldeki veri kalır */
        var yedek = '<p class="cdu-meta" style="padding:1rem">Hava verisi şu an alınamadı. <a href="https://www.mgm.gov.tr/tahmin/il-ve-ilceler.aspx?il=Mersin" target="_blank" rel="noopener">MGM tahminleri</a></p>';
        if (genis) genis.innerHTML = yedek;
        if (dar) dar.innerHTML = yedek;
      }).then(function () { yukleniyor = false; });
    }
    yukle();
    /* Açık sayfa 5 dakikada bir tazelenir; sekmeye dönünce veri 5 dakikadan eskiyse yeniden alınır. */
    setInterval(function () { if (!document.hidden && Date.now() - son > 3e5) yukle(); }, 6e4);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - son > 3e5) yukle(); });
  }

  /* ---------------- 2) BORSA ---------------- */
  var URUN_AD = { bugday: 'Buğday', misir: 'Mısır', arpa: 'Arpa', pamuk: 'Kütlü pamuk', soya: 'Soya' };

  function satir(r) {
    var a = sayilar(r.enAz), b = sayilar(r.enCok), o = sayilar(r.ort);
    if (!a.length && !b.length) return { yok: String(r.enAz || r.enCok || 'İşlem yok') };
    var min = a.length ? a[0] : b[0];
    var max = b.length ? b[b.length - 1] : a[a.length - 1];
    var ort = o.length ? o[0] : (min + max) / 2;
    return { min: min, max: max, ort: ort, ortGercek: !!o.length };
  }

  function borsaCiz(veri, idx) {
    var b = veri.borsa.borsalar[idx];
    var tbody = document.getElementById('cdu-borsa-tbody');
    var meta = document.getElementById('cdu-borsa-meta');
    if (meta) meta.innerHTML = esc(b.ad) + ' · ' + esc(b.tarih) + (b.kaynak ? ' · <a href="' + esc(b.kaynak) + '" target="_blank" rel="noopener">Bülten</a>' : '');
    tbody.innerHTML = b.satirlar.map(function (r) {
      var s = satir(r);
      if (s.yok) return '<tr><td><span class="cdu-prod-name">' + esc(r.urun) + '</span></td><td colspan="2" class="cdu-flat">' + esc(s.yok) + '</td></tr>';
      var pos = s.max > s.min ? ((s.ort - s.min) / (s.max - s.min)) * 100 : 50;
      pos = Math.max(6, Math.min(94, pos));
      return '<tr><td><span class="cdu-prod-name">' + esc(r.urun) + '</span></td>' +
        '<td><div class="cdu-range-wrap"><div class="cdu-range-labels cdu-num"><span>' + fmt(s.min) + '</span><span>' + fmt(s.max) + '</span></div>' +
        '<div class="cdu-range-track"><div class="cdu-range-fill" style="left:0;width:' + pos.toFixed(0) + '%"></div><div class="cdu-range-dot" style="left:' + pos.toFixed(0) + '%"></div></div></div></td>' +
        '<td class="is-right"><span class="cdu-price-avg cdu-num">' + fmt(s.ort) + ' ₺</span>' + (s.ortGercek ? '' : '<span class="cdu-prod-sub">aralık ortası</span>') + '</td></tr>';
    }).join('') + (b.not ? '<tr><td colspan="3" class="cdu-not">' + esc(b.not) + '</td></tr>' : '');
  }

  function sonFiyat(gecmis, urun) {
    for (var i = gecmis.length - 1; i >= 0; i--) {
      var u = gecmis[i].urunler && gecmis[i].urunler[urun];
      if (u) return { tarih: gecmis[i].tarih, en: u.en, ust: u.ust };
    }
    return null;
  }

  function tickerCiz(el, gecmis) {
    var h = ['bugday', 'misir', 'arpa', 'pamuk'].map(function (k) {
      var s = sonFiyat(gecmis, k);
      if (!s) return '';
      var deger = s.en === s.ust ? fmt(s.en) : fmt(s.en) + '–' + fmt(s.ust);
      return '<span class="cdu-ticker-item"><span>' + URUN_AD[k] + ':</span> <strong>' + deger + ' ₺</strong> <span class="cdu-flat">' + esc(tarihTr(s.tarih, KISA)) + '</span></span>';
    }).join('');
    if (h) el.innerHTML = h; else el.style.display = 'none';
  }

  function trendCiz(box, gecmis, urun) {
    var noktalar = gecmis.filter(function (k) { return k.urunler && k.urunler[urun]; }).map(function (k) { return { t: k.tarih, en: k.urunler[urun].en, ust: k.urunler[urun].ust }; });
    if (noktalar.length < 2) { box.innerHTML = '<p class="cdu-meta">' + URUN_AD[urun] + ' için grafik çizecek kadar geçmiş kayıt henüz yok; kayıtlar biriktikçe dolacak.</p>'; return; }
    var W = 760, H = 220, padL = 52, padR = 16, padT = 16, padB = 32, plotW = W - padL - padR, plotH = H - padT - padB;
    var tum = []; noktalar.forEach(function (p) { tum.push(p.en, p.ust); });
    var minV = Math.floor(Math.min.apply(null, tum) - 0.5), maxV = Math.ceil(Math.max.apply(null, tum) + 0.5);
    function x(i) { return padL + (noktalar.length === 1 ? plotW / 2 : (i / (noktalar.length - 1)) * plotW); }
    function y(v) { return padT + plotH - ((v - minV) / (maxV - minV || 1)) * plotH; }
    var grid = '';
    for (var t = 0; t <= 4; t++) {
      var val = minV + ((maxV - minV) * t) / 4, yy = y(val).toFixed(1);
      grid += '<line x1="' + padL + '" y1="' + yy + '" x2="' + (W - padR) + '" y2="' + yy + '" stroke="#E4DCCB" stroke-dasharray="3,3"/><text x="' + (padL - 8) + '" y="' + (parseFloat(yy) + 4) + '" text-anchor="end" font-size="11" fill="#5F5B52">' + fmt(val) + '</text>';
    }
    noktalar.forEach(function (p, i) { grid += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="#5F5B52">' + esc(tarihTr(p.t, KISA)) + '</text>'; });
    var seriler = [{ ad: 'En yüksek', renk: '#C6532D', k: 'ust' }, { ad: 'En düşük', renk: '#183E2F', k: 'en' }];
    var cizgi = '', lej = '<div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:8px;font-size:12.5px;color:#1C1B18;">';
    seriler.forEach(function (s) {
      cizgi += '<polyline fill="none" stroke="' + s.renk + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="' + noktalar.map(function (p, i) { return x(i).toFixed(1) + ',' + y(p[s.k]).toFixed(1); }).join(' ') + '"/>';
      noktalar.forEach(function (p, i) { cizgi += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p[s.k]).toFixed(1) + '" r="3" fill="' + s.renk + '"><title>' + esc(tarihTr(p.t, KISA)) + ': ' + fmt(p[s.k]) + ' ₺</title></circle>'; });
      lej += '<span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:12px;height:3px;background:' + s.renk + ';display:inline-block;border-radius:2px;"></i>' + s.ad + '</span>';
    });
    box.innerHTML = '<svg style="width:100%;height:auto;display:block;" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(URUN_AD[urun]) + ' borsa fiyat aralığı">' + grid + cizgi + '</svg>' + lej + '</div>';
  }

  function borsaKur(veri) {
    var kok = document.getElementById('cdu-borsa');
    if (!kok || !veri.borsa || !veri.borsa.borsalar) return;
    var liste = veri.borsa.borsalar.map(function (b, i) { return { key: String(i), ad: b.ad.replace(/ Ticaret Borsası$/, '') }; });
    var tabs = kok.querySelector('[data-group="borsa"]');
    tabs.innerHTML = tabsHtml('borsa', liste, '0');
    borsaCiz(veri, 0);
    bindTabs('borsa', function (k) { borsaCiz(veri, parseInt(k, 10)); });
    var tick = document.getElementById('cdu-borsa-ticker');
    if (tick) tickerCiz(tick, veri.gecmis || []);
    var box = document.getElementById('cdu-borsa-chart');
    if (box) {
      trendCiz(box, veri.gecmis || [], 'bugday');
      bindTabs('trend', function (k) { trendCiz(box, veri.gecmis || [], k); });
    }
  }

  /* ---------------- 3) HAL ---------------- */
  function kategori(ad) {
    var a = ad.toLocaleLowerCase('tr-TR');
    if (/limon|portakal|mandalina|greyfurt|turunç|altıntop/.test(a)) return 'narenciye';
    if (/muz|elma|armut|\bnar\b|^nar|çilek|kivi|avokado|üzüm|ayva|hurma|kavun|karpuz|şeftali|erik|kayısı|incir|trabzon|ananas|mango|kiraz|vişne|kestane/.test(a)) return 'meyve';
    return 'sebze';
  }

  function halKur(veri) {
    var kok = document.getElementById('cdu-hal');
    if (!kok || !veri.hal || !veri.hal.sehirler) return;
    var sehirler = veri.hal.sehirler;
    var durum = { i: 0, cat: 'tumu', q: '', acik: false };
    var grid = document.getElementById('cdu-hal-grid');
    var src = document.getElementById('cdu-hal-source');
    var btn = document.getElementById('cdu-hal-more');
    kok.querySelector('[data-group="hal-city"]').innerHTML = tabsHtml('hal-city', sehirler.map(function (s, i) { return { key: String(i), ad: s.ad + ' Hali' }; }), '0');

    function ciz() {
      var s = sehirler[durum.i];
      if (src) src.innerHTML = esc(s.kaynakAd || s.ad) + ' · ' + esc(s.tarih) + (s.kaynak ? ' · <a href="' + esc(s.kaynak) + '" target="_blank" rel="noopener">Kaynak</a>' : '');
      var q = durum.q.toLocaleLowerCase('tr-TR');
      var f = s.satirlar.filter(function (r) {
        return (durum.cat === 'tumu' || kategori(r.urun) === durum.cat) && (!q || r.urun.toLocaleLowerCase('tr-TR').indexOf(q) !== -1);
      });
      var gor = durum.acik ? f : f.slice(0, 6);
      grid.innerHTML = gor.length ? gor.map(function (r) {
        var x = satir(r);
        if (x.yok) return '<article class="cdu-hal-card"><div class="cdu-hal-card-top"><span class="cdu-prod-name">' + esc(r.urun) + '</span></div><div class="cdu-hal-minmax">' + esc(x.yok) + '</div></article>';
        return '<article class="cdu-hal-card"><div class="cdu-hal-card-top"><span class="cdu-prod-name">' + esc(r.urun) + '</span><span class="cdu-unit-tag">TL/kg</span></div>' +
          '<div class="cdu-hal-price-row"><span class="cdu-hal-mid cdu-num">' + fmt(x.min) + ' – ' + fmt(x.max) + ' ₺</span></div>' +
          '<div class="cdu-hal-minmax cdu-num">En düşük ve en yüksek toptan fiyat</div></article>';
      }).join('') : '<div style="grid-column:1/-1;color:#5F5B52;font-size:.9rem;">Aramanızla eşleşen ürün bulunamadı.</div>';
      if (btn) {
        btn.style.display = f.length > 6 ? 'inline-block' : 'none';
        btn.textContent = durum.acik ? 'Daha az göster' : 'Tüm ürünleri göster (+' + (f.length - 6) + ')';
      }
    }
    bindTabs('hal-city', function (k) { durum.i = parseInt(k, 10); durum.acik = false; ciz(); });
    var pills = kok.querySelectorAll('[data-group="hal-cat"] .cdu-pill');
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        pills.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        p.setAttribute('aria-pressed', 'true');
        durum.cat = p.getAttribute('data-cat'); durum.acik = false; ciz();
      });
    });
    var ara = document.getElementById('cdu-hal-search');
    if (ara) ara.addEventListener('input', function () { durum.q = ara.value; ciz(); });
    if (btn) btn.addEventListener('click', function () { durum.acik = !durum.acik; ciz(); });
    ciz();
  }

  function piyasaKur() {
    if (!document.getElementById('cdu-borsa') && !document.getElementById('cdu-hal')) return;
    getJson('/haber/piyasa.json').then(function (veri) {
      borsaKur(veri);
      halKur(veri);
    }).catch(function () {
      ['cdu-borsa', 'cdu-hal'].forEach(function (id) {
        var e = document.getElementById(id);
        if (e) e.style.display = 'none';
      });
    });
  }

  function init() { havaKur(); piyasaKur(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
