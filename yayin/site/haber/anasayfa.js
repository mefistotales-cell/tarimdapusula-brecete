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
  var KATAD = {'sorunlar':'Eleştirel Çalışmalar','yapilmasi-gerekenler':'Yapılması Gerekenler','destekler-ve-mevzuat':'Destekler ve Mevzuat','muhasebe-ve-vergi':'Muhasebe ve Vergi','b-recete':'B-Reçete','hava-ve-iklim':'Hava ve iklim','dunyadan':'Dünyadan','arastirma':'Araştırma','teknoloji':'Akıllı Tarla'};
  function link(y) { var S = window.CDStatik; return S && S.yazi[y.id] ? '/yazi/' + y.id + '.html' : '/yazi.html?id=' + encodeURIComponent(y.id); }
  function katLink(y) { return y.kategori ? katUrl(y.kategori) : '/#haberler'; }
  function katAd(y) { return KATAD[y.kategori] || y.etiket || 'Yazı'; }
  function sirala(list) { return list.slice().sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0; }); }
  function katUrl(id) { var S = window.CDStatik; return S && S.kategori[id] ? '/kategori/' + id + '.html' : '/kategori.html?id=' + encodeURIComponent(id); }
  function $(id) { return document.getElementById(id); }
  function ara(y, varsayilan) {
    var parca = ['<span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y) || varsayilan) + '</a></span>', esc(tarih(y.tarih))];
    if (y.yer) parca.push(esc(y.yer));
    if (y.tur === 'kose') parca.push(esc(y.yazar || 'Çukurova Defteri'));
    return '<p class="ara">' + parca.join(' · ') + '</p>';
  }
  var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* Bugünün tarihi künyede */
  function bugun() {
    var el = $('bugun'); if (!el) return;
    var d = new Date();
    el.textContent = GUNLER[d.getDay()] + ', ' + d.getDate() + ' ' + AYLAR[d.getMonth()] + ' ' + d.getFullYear();
  }

  /* Dünyadan bloğu: arşive düşmemiş en fazla 4 haber. Taze haber yoksa son 3 haber gösterilir. */
  function dunyaCiz(dunya) {
    var el = $('dunya-listesi'); if (!el) return;
    var taze = window.CDArsiv ? dunya.filter(function (y) { return !CDArsiv.arsivdeMi(y); }) : dunya;
    var liste = (taze.length ? taze : dunya.slice(0, 3)).slice(0, 4);
    el.innerHTML = liste.map(function (y, i) {
      return '<article class="haber' + (i === 0 ? ' buyuk' : '') + '">' +
        '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
        '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, 'Dünyadan') + '</article>';
    }).join('') || '<p class="yer-tutucu">Bu bölümde yakında haber olacak.</p>';
  }

  /* Araştırma bloğu: arşiv kuralından bağımsız, en yeni 4 dosya bölümü. */
  function arastirmaCiz(list) {
    var el = $('arastirma-listesi'); if (!el) return;
    el.innerHTML = list.slice(0, 4).map(function (y, i) {
      return '<article class="haber' + (i === 0 ? ' buyuk' : '') + '">' +
        (y.dizi ? '<p class="dizi-etiket">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</p>' : '') +
        '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
        '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, 'Araştırma') + '</article>';
    }).join('') || '<p class="yer-tutucu">Bu bölümde yakında yazı olacak.</p>';
  }

    /* Akıllı Tarla bloğu: arşiv kuralından bağımsız, en yeni 4 yazı. */
  function akilliTarlaCiz(list) {
    var el = $('akilli-tarla-listesi'); if (!el) return;
    el.innerHTML = list.slice(0, 4).map(function (y, i) {
      return '<article class="haber' + (i === 0 ? ' buyuk' : '') + '">' +
        '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
        '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, 'Akıllı Tarla') + '</article>';
    }).join('') || '<p class="yer-tutucu">Bu bölümde yakında yazı olacak.</p>';
  }

  function anaSayfa(d) {
    var hepsi = sirala(d.yazilar || []);
    /* Dünyadan haberleri kendi bloğunda gösterilir; manşet ve Türkiye akışı onlarsız kurulur. */
    var dunya = hepsi.filter(function (y) { return y.kategori === 'dunyadan'; });
    var arastirma = hepsi.filter(function (y) { return y.kategori === 'arastirma'; });
    var teknoloji = hepsi.filter(function (y) { return y.kategori === 'teknoloji'; });
    var yurt = hepsi.filter(function (y) { return y.kategori !== 'dunyadan' && y.kategori !== 'arastirma' && y.kategori !== 'teknoloji'; });
    var ana = (window.CDArsiv && CDArsiv.anaSayfaYazilari) ? CDArsiv.anaSayfaYazilari(yurt) : yurt;
    dunyaCiz(dunya);
    arastirmaCiz(arastirma);
    akilliTarlaCiz(teknoloji);
    var haber = ana.filter(function (y) { return y.tur === 'haber'; });
    var kose = ana.filter(function (y) { return y.tur === 'kose'; });

    var mansetAdaylari = haber.filter(function (y) { return !y.sonYazilar; });
    /* "manset": "YYYY-AA-GG" alanı olan yazı o tarihe kadar (dahil) manşette kalır. */
    var bugunIso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
    var pin = function (y) { return y.manset && y.manset >= bugunIso ? 1 : 0; };
    mansetAdaylari = mansetAdaylari.map(function (y, i) { return [y, i]; }).sort(function (a, b) { return pin(b[0]) - pin(a[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    var bas = mansetAdaylari[0];
    /* Manşet sayfanın ham HTML'inde (haber-seo/uret.js) zaten hazırsa yeniden çizme: aynı içeriği
       ikinci kez çizmek, Google'ın ölçtüğü "en büyük içerik görünme" süresini saniyelerce geciktiriyordu. */
    var mansetHazir = bas && $('manset') && $('manset').querySelector('h2 a[href="' + link(bas) + '"]');
    if (bas && !mansetHazir) {
      $('manset').innerHTML = ara(bas, 'Haber') +
        '<h2><a href="' + link(bas) + '">' + esc(bas.baslik) + '</a></h2>' +
        '<p class="ozet">' + esc(bas.ozet) + '</p>' +
        '<a class="devam" href="' + link(bas) + '">Yazının tamamı ' + OK + '</a>';
    }
    if ($('manset-yan') && !mansetHazir) {
      $('manset-yan').innerHTML = mansetAdaylari.slice(1, 3).map(function (y) {
        return '<article class="yan-haber">' + ara(y, 'Haber') +
          '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
          '<p class="ozet">' + esc(y.ozet) + '</p></article>';
      }).join('');
    }

    var secilenler = haber.filter(function (y) { return y.sonYazilar; });
    /* Sık sorulanlar ve kalıcı rehberlerde zaten duran yazılar akışta ikinci kez görünmesin. */
    var sabit = {};
    [].slice.call(document.querySelectorAll('#sik-sorulanlar a[href^="/yazi/"], #kalici-rehberler a[href^="/yazi/"]')).forEach(function (a) { sabit[a.getAttribute('href')] = 1; });
    var kalan = sirala(secilenler.concat(mansetAdaylari.slice(3))).filter(function (y) { return !sabit[link(y)]; });
    var etiketler = ['Tümü'];
    kalan.forEach(function (y) { if (y.etiket && etiketler.indexOf(y.etiket) < 0) etiketler.push(y.etiket); });
    var secili = 'Tümü';
    function ciz() {
      var liste = kalan.filter(function (y) { return secili === 'Tümü' || y.etiket === secili; });
      var bos = 'Bu konuda henüz haber yok.';
      if (!liste.length && secili === 'Tümü' && window.CDArsiv && CDArsiv.arsivYazilari(hepsi).length) {
        bos = '';
      }
      $('haber-listesi').innerHTML = liste.map(function (y, i) {
        return '<article class="haber' + (i === 0 ? ' buyuk' : '') + '">' +
          '<h3><a href="' + link(y) + '">' + esc(y.baslik) + '</a></h3>' +
          '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, 'Haber') + '</article>';
      }).join('') || (bos ? '<p class="yer-tutucu">' + bos + '</p>' : '');
      sinirla($('haber-listesi'), 'article.haber', 10, 'Daha fazla haber göster');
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
    }).join('');
    /* Köşe yazısı yoksa başlık da görünmez ("Yakında" boşluğu kalmaz). */
    if ($('kose-baslik')) $('kose-baslik').hidden = !kose.length;

    if ($('arsiv-bag') && window.CDArsiv) {
      var arsiv = CDArsiv.arsivYazilari(hepsi);
      $('arsiv-bag').innerHTML = arsiv.length
        ? '<a href="/arsiv.html">Daha eski ' + arsiv.length + ' yazı Arşiv\'de</a>'
        : '';
    }

    // Video bölümü: oynatma listesi sekmeleri (icerik.json → videoListeleri); yoksa eski "videolar" listesi.
    var listeler = (d.videoListeleri && d.videoListeleri.length) ? d.videoListeleri : [{ ad: 'Videolar', videolar: d.videolar || [] }];
    var secL = 0, secV = 0;
    function oynat() {
      var L = listeler[secL], x = (L.videolar || [])[secV];
      if (!x || !$('son-video')) return;
      $('son-video').innerHTML = '<div class="oynatici' + (x.tur === 'shorts' ? ' dikey' : '') + '"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(x.id) +
        '" title="' + esc(x.baslik) + '" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>' +
        '<p class="oynatici-alt"><span>' + esc(L.ad) + '</span>' + esc(x.baslik) + '</p>';
    }
    function videoCiz() {
      var L = listeler[secL];
      var sekmeler = $('video-sekmeler');
      if (sekmeler) {
        sekmeler.innerHTML = listeler.length > 1 ? listeler.map(function (l, i) {
          return '<button type="button" role="tab" class="konu" id="video-sekme-' + i + '" aria-controls="video-panel" aria-selected="' + (i === secL) + '" tabindex="' + (i === secL ? '0' : '-1') + '" data-liste="' + i + '">' + esc(l.ad) + ' <small>' + (l.videolar || []).length + '</small></button>';
        }).join('') : '';
      }
      var panel = document.querySelector('.video-izgara');
      if (panel) {
        panel.id = 'video-panel';
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', 'video-sekme-' + secL);
      }
      if ($('videolar')) {
        $('videolar').innerHTML = (L.videolar || []).map(function (x, i) {
          return '<li><button type="button" class="vsec' + (i === secV ? ' secili' : '') + '" data-video="' + i + '"><span class="kapak"><img loading="lazy" alt="" width="480" height="270" src="https://i.ytimg.com/vi/' +
            encodeURIComponent(x.id) + '/hqdefault.jpg"></span><span><span class="vbaslik">' + esc(x.baslik) + '</span><span class="tur">' + (x.tur === 'shorts' ? 'Shorts' : 'Video') + '</span></span></button></li>';
        }).join('') + (L.aciklama ? '<li class="liste-not">' + esc(L.aciklama) + '</li>' : '');
      }
      oynat();
      if (sekmeler && document.activeElement && sekmeler.contains(document.activeElement)) {
        var secili = sekmeler.querySelector('[aria-selected="true"]');
        if (secili) secili.focus();
      }
    }
    if ($('video-sekmeler')) {
      $('video-sekmeler').addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-liste]'); if (!b) return;
        secL = +b.getAttribute('data-liste'); secV = 0; videoCiz();
      });
      $('video-sekmeler').addEventListener('keydown', function (ev) {
        var tabs = Array.prototype.slice.call(this.querySelectorAll('[role="tab"]'));
        if (!tabs.length) return;
        var i = tabs.indexOf(document.activeElement);
        if (i < 0) return;
        var next = -1;
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (ev.key === 'Home') next = 0;
        else if (ev.key === 'End') next = tabs.length - 1;
        if (next < 0) return;
        ev.preventDefault();
        secL = next; secV = 0; videoCiz();
      });
    }
    if ($('videolar')) {
      $('videolar').addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-video]'); if (!b) return;
        secV = +b.getAttribute('data-video'); videoCiz();
        var o = $('son-video'); if (o && o.getBoundingClientRect().top < 0) o.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    videoCiz();
    // Borsa fiyatları (icerik.json → borsa): her borsa için ürün, en düşük, en yüksek, ortalama.
    var bo = d.borsa;
    if (bo && $('borsa-tablolar')) {
      var tl = function (v) { return v == null || v === '' ? '–' : esc(v); };
      $('borsa-tablolar').innerHTML = (bo.borsalar || []).map(function (b) {
        var ortVar = (b.satirlar || []).some(function (s) { return s.ort; });
        return '<div class="borsa-kart"><h3>' + esc(b.ad) + '</h3><p class="ara">' + esc(b.tarih || '') + '</p>' +
          '<table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th>' + (ortVar ? '<th scope="col" class="sayi">Ortalama</th>' : '') + '</tr></thead><tbody>' +
          (b.satirlar || []).map(function (s) {
            return '<tr><td>' + esc(s.urun) + '</td><td class="sayi">' + tl(s.enAz) + '</td><td class="sayi">' + tl(s.enCok) + '</td>' + (ortVar ? '<td class="sayi"><b>' + tl(s.ort) + '</b></td>' : '') + '</tr>';
          }).join('') + '</tbody></table>' +
          '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(b.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(b.ad) + '</a>' + (b.not ? ' · ' + esc(b.not) : '') + '</p></div>';
      }).join('');
      if ($('borsa-guncel')) $('borsa-guncel').innerHTML = 'Güncelleme: ' + tarih(bo.guncelleme) + ' · <a href="/borsa.html">Tüm borsa fiyatları</a>';
    }
    // Hal fiyatları (icerik.json → hal): her şehir için seçili ürünler.
    var hl = d.hal;
    if (hl && $('hal-tablolar') && !$('hal-tablolar').querySelector('.hal-kart')) {
      var tlh = function (v) { return v == null || v === '' ? '–' : esc(v); };
      $('hal-tablolar').innerHTML = (hl.sehirler || []).map(function (c) {
        var id = c.ad === 'Mersin' ? 'mersin' : c.ad === 'Adana' ? 'adana' : 'antalya';
        return '<div class="borsa-kart"><h3>' + esc(c.ad) + ' hali</h3><p class="ara">' + esc(c.tarih || '') + '</p>' +
          ((c.satirlar || []).length ? '<table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th></tr></thead><tbody>' +
          c.satirlar.map(function (s) { return '<tr><td>' + esc(s.urun) + '</td><td class="sayi">' + tlh(s.enAz) + '</td><td class="sayi">' + tlh(s.enCok) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p class="yok-not"><b>Bu gün alınamadı.</b></p>') +
          '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(c.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(c.kaynakAd) + '</a>' + (c.not ? ' · ' + esc(c.not) : '') + ' · <a href="/haller.html#' + id + '">Tüm liste</a></p></div>';
      }).join('');
      if ($('hal-guncel')) $('hal-guncel').innerHTML = 'Güncelleme: ' + tarih(hl.guncelleme) + ' · <a href="/haller.html">Tüm hal fiyatları</a>';
    }
    if ($('guncel')) $('guncel').textContent = 'İçerik son güncelleme: ' + tarih(d.guncelleme);
    anaSayfaKisalt();
    if (window.CD_REKLAM && typeof CD_REKLAM.anasayfayaKoy === 'function') CD_REKLAM.anasayfayaKoy();
  }

  /* Sorun bildirimi: /api/sorun işlevine gider (yayin/functions/api/sorun.js), oradan bilgi@ adresine e-posta olarak iletilir. */
  function sorunFormu() {
    var form = $('sorun-formu'); if (!form) return;
    var st = $('sorun-durum');
    var dugme = form.querySelector('button[type="submit"]');
    function durum(m, ok) { st.textContent = m; st.className = 'durum ' + (ok ? 'ok' : 'hata'); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var veri = { ad: f.ad.value.trim(), yer: f.yer.value.trim(), eposta: f.eposta.value.trim(), telefon: f.telefon.value.trim(), konu: f.konu.value, sorun: f.sorun.value.trim(), web: f.web ? f.web.value : '' };
      durum('Gönderiliyor…', true);
      dugme.disabled = true;
      fetch('/api/sorun', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(veri) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.hata || ''); }); })
        .then(function () { form.reset(); durum('Teşekkürler, yazınız bize ulaştı. Seçtiğimiz sorunları haber yapıyoruz.', true); })
        .catch(function (e) { durum(e && e.message === 'sik' ? 'Kısa sürede çok gönderim yapıldı. Biraz sonra yeniden deneyin.' : 'Gönderim şu an tamamlanamadı. İnternet bağlantınızı kontrol edip biraz sonra yeniden deneyin.', false); })
        .then(function () { dugme.disabled = false; });
    });
  }

  /* Uzun listeleri kısaltır; içerik silinmez, düğmeyle açılır. */
  function kisaltDugme(yer, once, kap, ad, sayi) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'daha-var'; b.setAttribute('aria-expanded', 'false');
    var kapali = ad + ' (' + sayi + ' daha)';
    b.textContent = kapali;
    b.addEventListener('click', function () {
      var ac = kap.classList.contains('kisaltildi');
      kap.classList.toggle('kisaltildi', !ac);
      b.setAttribute('aria-expanded', ac ? 'true' : 'false');
      b.textContent = ac ? 'Daha az göster' : kapali;
    });
    yer.insertBefore(b, once);
    return b;
  }
  function sinirla(kap, secici, n, ad) {
    if (!kap || !kap.parentNode) return;
    var eski = kap.nextElementSibling;
    if (eski && eski.classList && eski.classList.contains('daha-var')) eski.parentNode.removeChild(eski);
    kap.classList.remove('kisaltildi');
    var l = [].slice.call(kap.querySelectorAll(secici));
    l.forEach(function (e) { e.classList.remove('fazla'); });
    if (l.length <= n + 1) return;
    l.slice(n).forEach(function (e) { e.classList.add('fazla'); });
    kap.classList.add('kisaltildi');
    kisaltDugme(kap.parentNode, kap.nextSibling, kap, ad, l.length - n);
  }
  function tabloSinirla(kart, n, ad) {
    var tablo = kart.querySelector('table'); if (!tablo || kart.querySelector('.daha-var')) return;
    var satirlar = [].slice.call(tablo.querySelectorAll('tbody tr'));
    if (satirlar.length <= n + 2) return;
    satirlar.slice(n).forEach(function (e) { e.classList.add('fazla'); });
    kart.classList.add('kisaltildi');
    var yer = tablo.parentNode;
    kisaltDugme(yer, tablo.nextSibling, kart, ad, satirlar.length - n);
  }
  function anaSayfaKisalt() {
    sinirla(document.querySelector('#sik-sorulanlar .haber-izgara'), 'article.haber', 4, 'Tüm soruları göster');
    [].slice.call(document.querySelectorAll('#borsa-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 6, 'Tüm satırları göster'); });
    [].slice.call(document.querySelectorAll('#hal-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 6, 'Tüm satırları göster'); });
    piyasaPanel();
  }

  /* Piyasa paneli: bütün borsa ve hal tabloları sayfada kalır, aynı anda biri görünür.
     Borsa | Hal düğmesi grubu, sekmeler borsayı ya da hali seçer. JavaScript yoksa hepsi alt alta görünür. */
  var PY = { tur: null, secim: { borsa: 0, hal: 0 }, bagli: false };
  function piyasaKartlari(g) { return [].slice.call(document.querySelectorAll('#' + g + '-tablolar > .borsa-kart')); }
  function piyasaKisaAd(k) { var h = k.querySelector('h3'); return (h ? h.textContent : '').replace(/ Ticaret Borsası$/, '').replace(/ hali$/i, '').trim(); }
  function piyasaCiz(odak) {
    var panel = $('piyasa-panel'), sek = $('piyasa-sekmeler'), tur = PY.tur;
    var l = piyasaKartlari(tur);
    if (PY.secim[tur] >= l.length) PY.secim[tur] = 0;
    var s = PY.secim[tur];
    panel.setAttribute('data-tur', tur);
    [].forEach.call(panel.querySelectorAll('.piyasa-tur [data-tur]'), function (b) {
      var g = b.getAttribute('data-tur'), on = g === tur;
      b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; b.disabled = !piyasaKartlari(g).length;
    });
    sek.innerHTML = l.map(function (k, i) {
      return '<button type="button" role="tab" data-i="' + i + '" aria-selected="' + (i === s) + '" tabindex="' + (i === s ? 0 : -1) + '">' + esc(piyasaKisaAd(k)) + '</button>';
    }).join('');
    ['borsa', 'hal'].forEach(function (g) { piyasaKartlari(g).forEach(function (k, i) { k.classList.toggle('secili', g === tur && i === PY.secim[g]); }); });
    var b = sek.querySelector('[aria-selected="true"]');
    if (b) { if (odak) b.focus(); if (b.offsetLeft < sek.scrollLeft || b.offsetLeft + b.offsetWidth > sek.scrollLeft + sek.clientWidth) sek.scrollLeft = b.offsetLeft - 8; }
  }
  function piyasaPanel() {
    var panel = $('piyasa-panel'); if (!panel) return;
    if (!piyasaKartlari('borsa').length && !piyasaKartlari('hal').length) return;
    if (!PY.tur) PY.tur = location.hash === '#hal' || !piyasaKartlari('borsa').length ? 'hal' : 'borsa';
    var tk = panel.querySelector('.piyasa-tur'), sek = $('piyasa-sekmeler');
    tk.hidden = false; sek.hidden = false;
    panel.classList.add('hazir');
    if (!PY.bagli) {
      PY.bagli = true;
      tk.addEventListener('click', function (ev) { var b = ev.target.closest('[data-tur]'); if (!b || b.disabled) return; PY.tur = b.getAttribute('data-tur'); piyasaCiz(); });
      tk.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
        var d = PY.tur === 'borsa' ? 'hal' : 'borsa'; if (!piyasaKartlari(d).length) return;
        ev.preventDefault(); PY.tur = d; piyasaCiz(); var b = tk.querySelector('[data-tur="' + d + '"]'); if (b) b.focus();
      });
      sek.addEventListener('click', function (ev) { var b = ev.target.closest('[data-i]'); if (!b) return; PY.secim[PY.tur] = +b.getAttribute('data-i'); piyasaCiz(); });
      sek.addEventListener('keydown', function (ev) {
        var n = piyasaKartlari(PY.tur).length, i = PY.secim[PY.tur];
        var y = ev.key === 'ArrowRight' ? (i + 1) % n : ev.key === 'ArrowLeft' ? (i - 1 + n) % n : ev.key === 'Home' ? 0 : ev.key === 'End' ? n - 1 : -1;
        if (y < 0) return; ev.preventDefault(); PY.secim[PY.tur] = y; piyasaCiz(true);
      });
    }
    piyasaCiz();
  }

  /* Bölümler ekrana girerken bir kez belirir */
  function belirme() {
    var hedefler = [].slice.call(document.querySelectorAll('.belir, .rakam'));
    function goster(el) { el.classList.remove('belir-bekler'); el.classList.add('gorunur'); }
    var azalt = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (azalt || !('IntersectionObserver' in window)) { hedefler.forEach(goster); return; }
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { goster(g.target); io.unobserve(g.target); } });
    }, { rootMargin: '0px' });
    hedefler.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) { goster(el); return; }
      el.classList.add('belir-bekler');
      io.observe(el);
    });
    setTimeout(function () { hedefler.forEach(goster); }, 2000);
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
    bugun();
    sorunFormu();
    belirme();
    fetch('/haber/icerik.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(anaSayfa)
      .catch(function () { var e = $('manset'); if (e) e.innerHTML = '<p class="yer-tutucu">İçerik şu an yüklenemedi. Sayfayı yenileyin.</p>'; piyasaPanel(); });
  });
})();