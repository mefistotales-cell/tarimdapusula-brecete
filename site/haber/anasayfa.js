/* Çukurova Defteri ana sayfası.
 * İçerik haber/icerik.json dosyasından gelir; yeni yazı için yalnızca o dosya değişir.
 * Yazı sayfası (yazi.html) haber.js'i kullanmaya devam eder. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  function tarih(t) { var p = String(t || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function link(y) { return '/yazi.html?id=' + encodeURIComponent(y.id); }
  function sirala(list) { return list.slice().sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0; }); }
  function $(id) { return document.getElementById(id); }
  function ara(y, varsayilan) {
    var parca = ['<span class="etiket">' + esc(y.etiket || varsayilan) + '</span>', esc(tarih(y.tarih))];
    if (y.yer) parca.push(esc(y.yer));
    if (y.yazar && y.tur === 'kose') parca.push(esc(y.yazar));
    return '<p class="ara">' + parca.join(' · ') + '</p>';
  }
  var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* Bugünün tarihi künyede */
  function bugun() {
    var el = $('bugun'); if (!el) return;
    var d = new Date();
    el.textContent = GUNLER[d.getDay()] + ', ' + d.getDate() + ' ' + AYLAR[d.getMonth()] + ' ' + d.getFullYear();
  }

  function anaSayfa(d) {
    var hepsi = sirala(d.yazilar || []);
    var haber = hepsi.filter(function (y) { return y.tur === 'haber'; });
    var kose = hepsi.filter(function (y) { return y.tur === 'kose'; });

    var bas = haber[0];
    if (bas) {
      $('manset').innerHTML = ara(bas, 'Haber') +
        '<h2><a href="' + link(bas) + '">' + esc(bas.baslik) + '</a></h2>' +
        '<p class="ozet">' + esc(bas.ozet) + '</p>' +
        '<a class="devam" href="' + link(bas) + '">Haberin tamamı ' + OK + '</a>';
    }

    var kalan = haber.slice(1);
    var etiketler = ['Tümü'];
    kalan.forEach(function (y) { if (y.etiket && etiketler.indexOf(y.etiket) < 0) etiketler.push(y.etiket); });
    var secili = 'Tümü';
    function ciz() {
      var liste = kalan.filter(function (y) { return secili === 'Tümü' || y.etiket === secili; });
      $('haber-listesi').innerHTML = liste.map(function (y, i) {
        return '<article class="haber' + (i === 0 ? ' buyuk' : '') + '">' +
          '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
          '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, 'Haber') + '</article>';
      }).join('') || '<p class="yer-tutucu">Bu konuda henüz haber yok.</p>';
      var k = $('konular');
      if (k) {
        k.innerHTML = etiketler.length > 2 ? etiketler.map(function (e) {
          return '<button type="button" class="konu" data-konu="' + esc(e) + '" aria-pressed="' + (e === secili) + '">' + esc(e) + '</button>';
        }).join('') : '';
      }
    }
    if ($('konular')) {
      $('konular').addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-konu]');
        if (b) { secili = b.getAttribute('data-konu'); ciz(); var y = document.querySelector('.konu[aria-pressed="true"]'); if (y) y.focus(); }
      });
    }
    ciz();

    $('koseler').innerHTML = kose.slice(0, 4).map(function (y) {
      return '<article class="kose"><span class="tirnak" aria-hidden="true">“</span>' +
        '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
        '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, 'Köşe yazısı') + '</article>';
    }).join('') || '<p class="yer-tutucu">Yakında.</p>';

    var v = d.videolar || [];
    var uzun = v.filter(function (x) { return x.tur !== 'shorts'; })[0];
    if (uzun && $('son-video')) {
      $('son-video').innerHTML = '<div class="oynatici"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(uzun.id) +
        '" title="' + esc(uzun.baslik) + '" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>' +
        '<p class="oynatici-alt"><span>Son bölüm</span>' + esc(uzun.baslik) + '</p>';
    }
    if ($('videolar')) {
      $('videolar').innerHTML = v.filter(function (x) { return x !== uzun; }).slice(0, 4).map(function (x) {
        var url = x.tur === 'shorts' ? 'https://www.youtube.com/shorts/' + x.id : 'https://www.youtube.com/watch?v=' + x.id;
        return '<li><a href="' + url + '" target="_blank" rel="noopener"><span class="kapak"><img loading="lazy" alt="" width="480" height="270" src="https://i.ytimg.com/vi/' +
          encodeURIComponent(x.id) + '/hqdefault.jpg"></span><span><span class="vbaslik">' + esc(x.baslik) + '</span><span class="tur">' + (x.tur === 'shorts' ? 'Shorts' : 'Video') + '</span></span></a></li>';
      }).join('');
    }
    if ($('guncel')) $('guncel').textContent = 'İçerik son güncelleme: ' + tarih(d.guncelleme);
  }

  /* Sorun bildirimi: sitedeki mevcut Wix formuna gönderilir (haber.js ile aynı form ve alanlar). */
  var CLIENT_ID = '4898efe8-c83c-4dac-8d3f-7ac7946e7be7';
  var FORM_ID = '065a0304-fd52-44f3-949e-c85ead078ad2';
  function sorunFormu() {
    var form = $('sorun-formu'); if (!form) return;
    var st = $('sorun-durum');
    var dugme = form.querySelector('button[type="submit"]');
    function durum(m, ok) { st.textContent = m; st.className = 'durum ' + (ok ? 'ok' : 'hata'); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var metin = 'SORUN BİLDİRİMİ | Konu: ' + f.konu.value + ' | Yer: ' + f.yer.value.trim() + ' | Sorun: ' + f.sorun.value.trim();
      var s = { ad_8a00: f.ad.value.trim(), eposta_c54b: f.eposta.value.trim(), telefon_a1af: f.telefon.value.trim(), isletme_b561: metin };
      Object.keys(s).forEach(function (k) { if (!s[k]) delete s[k]; });
      durum('Gönderiliyor…', true);
      dugme.disabled = true;
      fetch('https://www.wixapis.com/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: CLIENT_ID, grantType: 'anonymous' }) })
        .then(function (r) { return r.json(); })
        .then(function (t) {
          if (!t.access_token) throw new Error();
          return fetch('https://www.wixapis.com/form-submission-service/v4/submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t.access_token }, body: JSON.stringify({ submission: { formId: FORM_ID, submissions: s } }) });
        })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); durum('Teşekkürler, yazınız bize ulaştı. Seçtiğimiz sorunları haber yapıyoruz.', true); })
        .catch(function () { durum('Gönderim şu an tamamlanamadı. İnternet bağlantınızı kontrol edip biraz sonra yeniden deneyin.', false); })
        .then(function () { dugme.disabled = false; });
    });
  }

  /* Bölümler ekrana girerken bir kez belirir */
  function belirme() {
    var hedefler = [].slice.call(document.querySelectorAll('.belir, .rakam'));
    function goster(el) { el.classList.add('gorunur'); }
    if (!('IntersectionObserver' in window)) { hedefler.forEach(goster); return; }
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { goster(g.target); io.unobserve(g.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    hedefler.forEach(function (el) { io.observe(el); });
    setTimeout(function () { hedefler.forEach(goster); }, 4000);
  }

  document.addEventListener('DOMContentLoaded', function () {
    bugun();
    sorunFormu();
    belirme();
    fetch('/haber/icerik.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(anaSayfa)
      .catch(function () { var e = $('manset'); if (e) e.innerHTML = '<p class="yer-tutucu">İçerik şu an yüklenemedi. Sayfayı yenileyin.</p>'; });
  });
})();
