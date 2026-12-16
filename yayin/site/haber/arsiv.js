/* Çukurova Defteri arşiv sayfası. Yazılar haber/icerik.json dosyasından gelir;
 * arşiv raporu tarihten hesaplanır. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  var KATAD = {'sorunlar':'Eleştirel Çalışmalar','yapilmasi-gerekenler':'Yapılması Gerekenler','destekler-ve-mevzuat':'Destekler ve Mevzuat','muhasebe-ve-vergi':'Muhasebe ve Vergi','b-recete':'B-Reçete','hava-ve-iklim':'Hava ve iklim','dunyadan':'Dünyadan','arastirma':'Araştırma','teknoloji':'Akıllı Tarla'};
  function tarih(t) { var p = String(t || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function ayAd(t) { var p = String(t || '').split('-'); return p.length === 3 ? AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function link(y) { var S = window.CDStatik; return S && S.yazi[y.id] ? '/yazi/' + y.id + '.html' : '/yazi.html?id=' + encodeURIComponent(y.id); }
  function katAd(y) { return KATAD[y.kategori] || y.etiket || (y.tur === 'kose' ? 'Köşe yazısı' : 'Haber'); }
  function katUrl(id) { var S = window.CDStatik; return S && S.kategori[id] ? '/kategori/' + id + '.html' : '/kategori.html?id=' + encodeURIComponent(id); }
  function $(id) { return document.getElementById(id); }

  function kart(y) {
    return '<article class="haber">' +
      '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
      '<p class="ozet">' + esc(y.ozet) + '</p>' +
      '<p class="ara"><span class="etiket"><a href="/kategori.html?id=' + encodeURIComponent(y.kategori || '') + '">' + esc(katAd(y)) + '</a></span> · ' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p></article>';
  }

  function ciz(d) {
    var kural = window.CDArsiv;
    var hepsi = (kural ? kural.arsivYazilari(d.yazilar || []) : []);
    if ($('arsiv-ozet')) {
      $('arsiv-ozet').textContent = hepsi.length
        ? 'Her haber yayımlandığı günün ertesinde arşive geçer. Daha eski ' + hepsi.length + ' yazı burada, ay ay ve gün gün sıralıdır.'
        : 'Şu an arşive geçmiş yazı yok. Bugünün yazıları ana sayfada duruyor.';
    }
    var etiketler = ['Tümü'];
    hepsi.forEach(function (y) {
      var ad = katAd(y);
      if (etiketler.indexOf(ad) < 0) etiketler.push(ad);
    });
    var secili = 'Tümü';
    function listele() {
      var liste = hepsi.filter(function (y) { return secili === 'Tümü' || katAd(y) === secili; });
      var html = '';
      var filtreli = secili !== 'Tümü';
      var aylar = [];
      liste.forEach(function (y) {
        var ay = ayAd(y.tarih), gun = tarih(y.tarih);
        if (!aylar.length || aylar[aylar.length - 1].ad !== ay) aylar.push({ ad: ay, sayi: 0, gunler: [] });
        var A = aylar[aylar.length - 1];
        if (!A.gunler.length || A.gunler[A.gunler.length - 1].ad !== gun) A.gunler.push({ ad: gun, yazilar: [] });
        A.gunler[A.gunler.length - 1].yazilar.push(y);
        A.sayi += 1;
      });
      aylar.forEach(function (A, i) {
        html += '<details class="arsiv-ay-blok"' + (filtreli || i === 0 ? ' open' : '') + '><summary><h2 class="arsiv-ay">' + esc(A.ad) + '<span class="arsiv-say">' + A.sayi + ' yazı</span></h2></summary>';
        A.gunler.forEach(function (G, k) {
          html += '<details class="arsiv-gun"' + (filtreli || (i === 0 && k === 0) ? ' open' : '') + '><summary><span class="arsiv-gun-ad">' + esc(G.ad) + '<span class="arsiv-say">' + G.yazilar.length + ' yazı</span></span></summary>' + G.yazilar.map(kart).join('') + '</details>';
        });
        html += '</details>';
      });
      $('arsiv-liste').innerHTML = html || '<p class="yer-tutucu">Bu süzgeçte yazı yok.</p>';
      var k = $('arsiv-suzgec');
      if (k) {
        k.innerHTML = etiketler.length > 2 ? etiketler.map(function (e) {
          return '<button type="button" class="konu" data-konu="' + esc(e) + '" aria-pressed="' + (e === secili) + '">' + esc(e) + '</button>';
        }).join('') : '';
      }
    }
    if ($('arsiv-suzgec')) {
      $('arsiv-suzgec').addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-konu]');
        if (b) { secili = b.getAttribute('data-konu'); listele(); }
      });
    }
    listele();
    if ($('guncel')) $('guncel').textContent = 'İçerik son güncelleme: ' + tarih(d.guncelleme);
  }

  function cerezTurkce() {
    var n = 0;
    var t = setInterval(function () {
      n += 1;
      try {
        if (window.UC_UI && typeof window.UC_UI.updateLanguage === 'function') {
          window.UC_UI.updateLanguage('tr');
          clearInterval(t);
          return;
        }
      } catch (e) {}
      if (n > 80) clearInterval(t);
    }, 250);
  }

  document.addEventListener('DOMContentLoaded', function () {
    cerezTurkce();
    var el = $('bugun');
    if (el) { var d = new Date(); el.textContent = GUNLER[d.getDay()] + ', ' + d.getDate() + ' ' + AYLAR[d.getMonth()] + ' ' + d.getFullYear(); }
    fetch('/haber/icerik.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(ciz)
      .catch(function () { if ($('arsiv-liste')) $('arsiv-liste').innerHTML = '<p class="yer-tutucu">İçerik şu an yüklenemedi. Sayfayı yenileyin.</p>'; });
  });
})();