/* Çukurova Defteri – haber ve köşe yazıları.
 * İçerik /haber/icerik.json dosyasından gelir. Yeni yazı eklemek için yalnızca o dosya değişir. */
(function () {
  'use strict';
  var AYLAR = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  function tarih(t) { var p = String(t || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function link(y) { return '/yazi.html?id=' + encodeURIComponent(y.id); }
  function meta(y) { return '<div class="meta">' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + (y.yazar ? ' · ' + esc(y.yazar) : '') + '</div>'; }
  function sirala(list) { return list.slice().sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0; }); }
  function $(id) { return document.getElementById(id); }

  function yukle() {
    return fetch('/haber/icerik.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('İçerik alınamadı');
      return r.json();
    });
  }

  var secili = 'Tümü';
  function haberKart(y) {
    return '<div class="card"><span class="kicker">' + esc(y.etiket || 'Haber') + '</span><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p>' + esc(y.ozet) + '</p>' + meta(y) + '</div>';
  }
  function anaSayfa(d) {
    var hepsi = sirala(d.yazilar || []);
    var haber = hepsi.filter(function (y) { return y.tur === 'haber'; });
    var kose = hepsi.filter(function (y) { return y.tur === 'kose'; });
    var bas = haber[0];
    if (bas) {
      $('manset').innerHTML = '<div class="lead"><span class="kicker red">' + esc(bas.etiket || 'Haber') + '</span><h3><a href="' + link(bas) + '">' + esc(bas.baslik) + '</a></h3><p>' + esc(bas.ozet) + '</p>' + meta(bas) + '</div>';
    }
    var etiketler = ['Tümü'];
    haber.slice(1).forEach(function (y) { if (y.etiket && etiketler.indexOf(y.etiket) < 0) etiketler.push(y.etiket); });
    function ciz() {
      var liste = haber.slice(1).filter(function (y) { return secili === 'Tümü' || y.etiket === secili; });
      $('haberler').innerHTML = liste.map(haberKart).join('') || '<p class="meta">Bu konuda henüz haber yok.</p>';
      if ($('konular')) $('konular').innerHTML = etiketler.length > 2 ? etiketler.map(function (e) { return '<button type="button" class="chip' + (e === secili ? ' on' : '') + '" data-konu="' + esc(e) + '">' + esc(e) + '</button>'; }).join('') : '';
    }
    if ($('konular')) $('konular').addEventListener('click', function (ev) { var b = ev.target.closest('[data-konu]'); if (b) { secili = b.getAttribute('data-konu'); ciz(); } });
    ciz();
    $('koseler').innerHTML = kose.map(function (y) {
      return '<div class="kose"><span class="kicker">' + esc(y.etiket || 'Köşe yazısı') + '</span><h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3><p class="meta" style="margin-bottom:8px">' + esc(y.ozet) + '</p>' + meta(y) + '<p></p></div>';
    }).join('') || '<p class="meta">Yakında.</p>';
    var v = d.videolar || [];
    var uzun = v.filter(function (x) { return x.tur !== 'shorts'; })[0];
    if ($('son-video') && uzun) {
      $('son-video').innerHTML = '<div class="ytframe"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(uzun.id) + '" title="' + esc(uzun.baslik) + '" allowfullscreen loading="lazy"></iframe></div><p class="meta" style="margin-top:8px"><b>Son bölüm:</b> ' + esc(uzun.baslik) + '</p>';
    }
    if ($('videolar')) {
      $('videolar').innerHTML = v.filter(function (x) { return x !== uzun; }).slice(0, 8).map(function (x) {
        var url = x.tur === 'shorts' ? 'https://www.youtube.com/shorts/' + x.id : 'https://www.youtube.com/watch?v=' + x.id;
        return '<a href="' + url + '" target="_blank" rel="noopener"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + encodeURIComponent(x.id) + '/hqdefault.jpg">' + esc(x.baslik) + '</a>';
      }).join('');
    }
    if ($('guncel')) $('guncel').textContent = 'Son güncelleme: ' + tarih(d.guncelleme);
  }

  function yaziSayfasi(d) {
    var id = new URLSearchParams(location.search).get('id');
    var y = (d.yazilar || []).filter(function (x) { return x.id === id; })[0];
    var el = $('yazi');
    if (!y) { el.innerHTML = '<h1>Yazı bulunamadı</h1><p><a href="/">Ana sayfaya dön</a></p>'; return; }
    document.title = y.baslik + ' | Çukurova Defteri';
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', y.ozet || '');
    var video = y.video ? '<div style="aspect-ratio:16/9;margin:18px 0"><iframe style="width:100%;height:100%;border:0" src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(y.video) + '" title="' + esc(y.baslik) + '" allowfullscreen loading="lazy"></iframe></div>' : '';
    el.innerHTML = '<span class="kicker' + (y.tur === 'haber' ? ' red' : '') + '">' + esc(y.etiket || (y.tur === 'kose' ? 'Köşe yazısı' : 'Haber')) + '</span>' +
      '<h1>' + esc(y.baslik) + '</h1><p class="ozet">' + esc(y.ozet) + '</p>' + meta(y) + video +
      '<div class="govde" style="margin-top:18px">' + (y.govde || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      ((y.kaynaklar || []).length ? '<div class="kaynak"><b>Kaynaklar</b><ul>' + y.kaynaklar.map(function (k) { return '<li><a href="' + esc(k.url) + '" target="_blank" rel="noopener nofollow">' + esc(k.ad) + '</a></li>'; }).join('') + '</ul></div>' : '') +
      '<div class="paylas"><b>Paylaş:</b> <a class="btn g" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(y.baslik + ' ' + location.href) + '">WhatsApp</a> <a class="btn" style="background:#333" target="_blank" rel="noopener" href="https://x.com/intent/post?text=' + encodeURIComponent(y.baslik) + '&url=' + encodeURIComponent(location.href) + '">X</a> <a class="btn" style="background:#1877f2" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(location.href) + '">Facebook</a></div>';
  }

  /* Sorun bildirimi: sitedeki mevcut Wix formuna gönderilir. */
  var CLIENT_ID = '4898efe8-c83c-4dac-8d3f-7ac7946e7be7';
  var FORM_ID = '065a0304-fd52-44f3-949e-c85ead078ad2';
  function sorunFormu() {
    var form = $('sorun-formu'); if (!form) return;
    var st = $('sorun-durum');
    function durum(m, ok) { st.textContent = m; st.className = 'status ' + (ok ? 'ok' : 'err'); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var metin = 'SORUN BİLDİRİMİ | Konu: ' + f.konu.value + ' | Yer: ' + f.yer.value.trim() + ' | Sorun: ' + f.sorun.value.trim();
      var s = {
        ad_8a00: f.ad.value.trim(),
        eposta_c54b: f.eposta.value.trim(),
        telefon_a1af: f.telefon.value.trim(),
        isletme_b561: metin
      };
      Object.keys(s).forEach(function (k) { if (!s[k]) delete s[k]; });
      durum('Gönderiliyor…', true);
      fetch('https://www.wixapis.com/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: CLIENT_ID, grantType: 'anonymous' }) })
        .then(function (r) { return r.json(); })
        .then(function (t) {
          if (!t.access_token) throw new Error();
          return fetch('https://www.wixapis.com/form-submission-service/v4/submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t.access_token }, body: JSON.stringify({ submission: { formId: FORM_ID, submissions: s } }) });
        })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); durum('Teşekkürler, yazınız bize ulaştı. Seçilen sorunları haber yapıyoruz.', true); })
        .catch(function () { durum('Gönderim şu an tamamlanamadı. Lütfen biraz sonra yeniden deneyin.', false); });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    sorunFormu();
    yukle().then(function (d) { if ($('yazi')) yaziSayfasi(d); else anaSayfa(d); })
      .catch(function () { var e = $('yazi') || $('manset'); if (e) e.innerHTML = '<p class="meta">İçerik şu an yüklenemedi. Sayfayı yenileyin.</p>'; });
  });
})();
