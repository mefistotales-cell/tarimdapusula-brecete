/* Çukurova Defteri yazı sayfası: tek haber veya köşe yazısı, kaynakları ve diğer yazılarla.
 * İçerik haber/icerik.json dosyasından gelir. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  function tarih(t) { var p = String(t || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var KATAD = {'sorunlar':'Eleştirel Çalışmalar','yapilmasi-gerekenler':'Yapılması Gerekenler','destekler-ve-mevzuat':'Destekler ve Mevzuat','muhasebe-ve-vergi':'Muhasebe ve Vergi','b-recete':'B-Reçete','hava-ve-iklim':'Hava ve iklim','dunyadan':'Dünyadan','arastirma':'Araştırma','teknoloji':'Akıllı Tarla'};
  function link(y) { var S = window.CDStatik; return S && S.yazi[y.id] ? '/yazi/' + y.id + '.html' : '/yazi.html?id=' + encodeURIComponent(y.id); }
  function katAd(y) { return KATAD[y.kategori] || y.etiket || (y.tur === 'kose' ? 'Köşe yazısı' : 'Haber'); }
  function katUrl(id) { var S = window.CDStatik; return S && S.kategori[id] ? '/kategori/' + id + '.html' : '/kategori.html?id=' + encodeURIComponent(id); }
  function $(id) { return document.getElementById(id); }
  function okumaSuresi(y) { var k = (y.govde || []).join(' ').split(/\s+/).length; return Math.max(1, Math.round(k / 200)); }

  function ciz(d) {
    var id = new URLSearchParams(location.search).get('id');
    var hepsi = (d.yazilar || []).slice().sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0; });
    var y = hepsi.filter(function (x) { return x.id === id; })[0];
    var el = $('yazi');
    if (!y) {
      el.innerHTML = '<h1>Yazı bulunamadı</h1><p class="yazi-ozet">Aradığınız yazı kaldırılmış ya da adresi değişmiş olabilir.</p><p><a class="geri" href="/">Ana sayfaya dön</a></p>';
      return;
    }
    var kose = y.tur === 'kose';
    document.title = y.baslik + ' | Çukurova Defteri';
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', y.ozet || '');
    var kat = katAd(y);
    var bilgi = [y.kategori ? '<span class="etiket"><a href="/kategori.html?id=' + encodeURIComponent(y.kategori) + '">' + esc(kat) + '</a></span>' : '<span class="etiket">' + esc(kat) + '</span>', esc(tarih(y.tarih))];
    if (y.yer) bilgi.push(esc(y.yer));
    if (kose) bilgi.push(esc(y.yazar || 'Çukurova Defteri'));
    bilgi.push(okumaSuresi(y) + ' dk okuma');
    var video = y.video ? '<div class="yazi-video"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(y.video) + '" title="' + esc(y.baslik) + '" allowfullscreen loading="lazy"></iframe></div>' : '';
    var paylasUrl = encodeURIComponent(location.href);
    el.className = 'yazi' + (kose ? ' kose-yazisi' : '');
    el.innerHTML =
      (y.kategori ? '<p class="kırıntı"><a href="/">Ana sayfa</a> · <a href="/kategori.html?id=' + encodeURIComponent(y.kategori) + '">' + esc(kat) + '</a></p>' : '') +
      '<p class="ara">' + bilgi.join(' · ') + '</p>' +
      (y.dizi ? '<p class="dizi-etiket"><a href="/kategori.html?id=arastirma">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</a></p>' : '') +
      '<h1>' + esc(y.baslik) + '</h1>' +
      '<p class="yazi-ozet">' + esc(y.ozet) + '</p>' + video +
      '<div class="govde">' + (y.govde || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      ((y.kaynaklar || []).length ? '<aside class="kaynaklar" aria-labelledby="kaynak-baslik"><h2 id="kaynak-baslik">Kaynaklar</h2><ol>' + y.kaynaklar.map(function (k) { return '<li><a href="' + esc(k.url) + '" target="_blank" rel="noopener nofollow">' + esc(k.ad) + '</a></li>'; }).join('') + '</ol></aside>' : '') +
      '<div class="paylas"><span>Paylaş</span>' +
        '<a href="https://wa.me/?text=' + encodeURIComponent(y.baslik + ' ') + paylasUrl + '" target="_blank" rel="noopener">WhatsApp</a>' +
        '<a href="https://x.com/intent/post?text=' + encodeURIComponent(y.baslik) + '&url=' + paylasUrl + '" target="_blank" rel="noopener">X</a>' +
        '<button type="button" id="kopyala">Bağlantıyı kopyala</button>' +
      '</div>';
    var kb = $('kopyala');
    if (kb) kb.addEventListener('click', function () {
      try { navigator.clipboard.writeText(location.href).then(function () { kb.textContent = 'Kopyalandı'; }); } catch (e) { kb.textContent = 'Kopyalanamadı'; }
    });
    if (window.CD_REKLAM && typeof CD_REKLAM.yaziyaKoy === 'function') CD_REKLAM.yaziyaKoy();
    var ayni = y.dizi ? hepsi.filter(function (x) { return x.id !== y.id && x.dizi && x.dizi.ad === y.dizi.ad; }) : [];
    ayni = ayni.concat(hepsi.filter(function (x) { return x.id !== y.id && y.kategori && x.kategori === y.kategori && ayni.indexOf(x) < 0; }));
    var digerleri = ayni.concat(hepsi.filter(function (x) { return x.id !== y.id && ayni.indexOf(x) < 0; })).slice(0, 3);
    $('diger').innerHTML = digerleri.map(function (x) {
      return '<article class="haber"><h3><a href="' + link(x) + '">' + esc(x.baslik) + '</a></h3><p class="ozet">' + esc(x.ozet) + '</p><p class="ara"><span class="etiket">' + esc(x.etiket || '') + '</span> · ' + esc(tarih(x.tarih)) + '</p></article>';
    }).join('');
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

  (function () { var id = new URLSearchParams(location.search).get('id'); var S = window.CDStatik;
    if (id && S && S.yazi[id]) location.replace('/yazi/' + id + '.html' + location.hash); })();

  document.addEventListener('DOMContentLoaded', function () {
    cerezTurkce();
    fetch('/haber/icerik.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(ciz)
      .catch(function () { $('yazi').innerHTML = '<p class="yer-tutucu">Yazı şu an yüklenemedi. Sayfayı yenileyin.</p>'; });
  });
})();