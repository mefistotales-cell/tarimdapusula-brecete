/* Çukurova Defteri kategori sayfası. İçerik haber/icerik.json dosyasından gelir. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  var KATAD = {'sorunlar':'Eleştirel Çalışmalar','yapilmasi-gerekenler':'Yapılması Gerekenler','destekler-ve-mevzuat':'Destekler ve Mevzuat','muhasebe-ve-vergi':'Muhasebe ve Vergi','b-recete':'B-Reçete','hava-ve-iklim':'Hava ve iklim','dunyadan':'Dünyadan','arastirma':'Araştırma','teknoloji':'Akıllı Tarla'};
  var KATOZET = {
    'sorunlar': 'Tarlada, piyasada ve kurum kapısında yaşanan somut sorunlar.',
    'yapilmasi-gerekenler': 'Mevzuatta yazan, sahada tutulmayan veya tutulması gereken işler.',
    'destekler-ve-mevzuat': 'Resmî kararlar, destek tutarları ve kayıt şartları.',
    'muhasebe-ve-vergi': 'Makbuz, kesinti, Katma Değer Vergisi ve defter işleri. Eğitim yazısıdır; mali müşavirlik değildir.',
    'b-recete': 'Bitki koruma ürünü satışı, reçete ve üretici kaydı.',
    'hava-ve-iklim': 'Meteoroloji uyarıları, yağış ve tarımı etkileyen iklim haberleri.',
    'teknoloji': 'Tarım ve hayvancılıkta iş gücünden tasarruf sağlayan, Türkiye\'ye katma değer katan teknolojiler. Dron, sürü izleme ve sulama: dünyada ne işe yarıyor, Türkiye\'de kural ne, Çukurova\'da nerede tutulur.',
    'arastirma': 'Bir konuyu bölüm bölüm, kaynağıyla birlikte inceleyen dosyalar. Şu an yayımlanan dizi: Pestisit Dosyası. Dünyadaki programlar ve destekler, Türkiye\'deki çalışmalar ve Çukurova\'daki üreticinin uygulayabileceği örnekler.',
    'dunyadan': 'Amerika, Güney Amerika, Avrupa ve Çin\'de tarım ve hayvancılıktaki yeni teknolojiler, planlar ve araştırmalar. Haberler yayımlandığı günün ertesinde Arşiv\'e geçer ama burada listelenmeye devam eder.'
  };
  function tarih(t) { var p = String(t || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function link(y) { var S = window.CDStatik; return S && S.yazi[y.id] ? '/yazi/' + y.id + '.html' : '/yazi.html?id=' + encodeURIComponent(y.id); }
  function katUrl(id) { var S = window.CDStatik; return S && S.kategori[id] ? '/kategori/' + id + '.html' : '/kategori.html?id=' + encodeURIComponent(id); }
  function $(id) { return document.getElementById(id); }

  function ciz(d) {
    var id = new URLSearchParams(location.search).get('id') || '';
    var ad = KATAD[id] || 'Kategori';
    document.title = ad + ' | Çukurova Defteri';
    if ($('kat-baslik')) $('kat-baslik').textContent = ad;
    if ($('kat-yol')) $('kat-yol').innerHTML = '<a href="/">Ana sayfa</a> · ' + esc(ad);
    if ($('kat-ozet')) $('kat-ozet').textContent = KATOZET[id] || '';
    var liste = (d.yazilar || []).filter(function (y) { return y.kategori === id || (y.ekKategoriler || []).indexOf(id) >= 0; })
      .sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0; });
    $('kat-liste').innerHTML = liste.map(function (y) {
      return '<article class="haber">' +
        (y.dizi ? '<p class="dizi-etiket">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</p>' : '') +
        '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
        '<p class="ozet">' + esc(y.ozet) + '</p>' +
        '<p class="ara">' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + (y.yazar ? ' · ' + esc(y.yazar) : '') + '</p></article>';
    }).join('') || '<p class="yer-tutucu">Bu kategoride henüz yazı yok.</p>';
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

  (function () { var id = new URLSearchParams(location.search).get('id'); var S = window.CDStatik;
    if (id && S && S.kategori[id]) location.replace('/kategori/' + id + '.html' + location.hash); })();

  document.addEventListener('DOMContentLoaded', function () {
    cerezTurkce();
    var el = $('bugun');
    if (el) { var d = new Date(); el.textContent = GUNLER[d.getDay()] + ', ' + d.getDate() + ' ' + AYLAR[d.getMonth()] + ' ' + d.getFullYear(); }
    fetch('/haber/icerik.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(ciz)
      .catch(function () { if ($('kat-liste')) $('kat-liste').innerHTML = '<p class="yer-tutucu">İçerik şu an yüklenemedi. Sayfayı yenileyin.</p>'; });
  });
})();