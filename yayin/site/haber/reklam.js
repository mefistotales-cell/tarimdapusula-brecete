/* Çukurova Defteri reklam yerleri.
   Otomatik reklamlar, sayfa başlığındaki AdSense koduyla çalışır.
   Elle birimler:
   yazı içi 9577345685 (in-article, fluid),
   yazı sonu 5829672365 (Multiplex, autorelaxed),
   ana sayfa bölüm arası ve geniş ekran yan sütun 4252866815 (görüntülü, auto).
   Boş numarayla kutu basılmaz. */
(function (g) {
  'use strict';
  var MUSTERI = 'ca-pub-1162439998965680';
  var SLOTLAR = {
    yaziIci: '9577345685',
    yaziSonu: '5829672365',
    anasayfaAralik: '4252866815',
    kenar: '4252866815'
  };

  function kutu(slot, extraClass, bicim) {
    if (!slot) return null;
    bicim = bicim || 'auto';
    var wrap = document.createElement('div');
    wrap.className = 'reklam-alani' + (extraClass ? ' ' + extraClass : '');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Reklam');
    if (bicim === 'autorelaxed') wrap.style.minHeight = '250px';
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.setAttribute('data-ad-client', MUSTERI);
    ins.setAttribute('data-ad-slot', slot);
    if (bicim === 'in-article') {
      ins.setAttribute('style', 'display:block; text-align:center;');
      ins.setAttribute('data-ad-layout', 'in-article');
      ins.setAttribute('data-ad-format', 'fluid');
    } else if (bicim === 'autorelaxed') {
      ins.setAttribute('style', 'display:block');
      ins.setAttribute('data-ad-format', 'autorelaxed');
    } else {
      ins.setAttribute('style', 'display:block');
      ins.setAttribute('data-ad-format', 'auto');
      ins.setAttribute('data-full-width-responsive', 'true');
    }
    wrap.appendChild(ins);
    return wrap;
  }

  function yerlestir(hedef, slot, konum, extraClass, bicim) {
    var el = kutu(slot, extraClass, bicim);
    if (!el || !hedef) return false;
    var ust = hedef.parentNode;
    if (!ust) return false;
    if (konum === 'before') ust.insertBefore(el, hedef);
    else if (konum === 'append') hedef.appendChild(el);
    else if (hedef.nextSibling) ust.insertBefore(el, hedef.nextSibling);
    else ust.appendChild(el);
    try { (g.adsbygoogle = g.adsbygoogle || []).push({}); } catch (e) {}
    return true;
  }

  /* Sayfada duran boş yuvayı doldurur; yoksa eski gibi yeni kutu basar. */
  function yuvayiDoldur(yer, slot, bicim) {
    if (!yer || !slot || yer.querySelector('ins.adsbygoogle')) return false;
    var el = kutu(slot, '', bicim);
    if (!el) return false;
    yer.innerHTML = el.innerHTML;
    try { (g.adsbygoogle = g.adsbygoogle || []).push({}); } catch (e) {}
    return true;
  }

  function yaziyaKoy() {
    var yazi = document.getElementById('yazi');
    if (!yazi) return;
    var govde = yazi.querySelector('.govde');
    if (govde && SLOTLAR.yaziIci) {
      var yer = yazi.querySelector('.reklam-yazi-ici');
      if (!yuvayiDoldur(yer, SLOTLAR.yaziIci, 'in-article')) {
        var ps = govde.querySelectorAll(':scope > p');
        var idx = ps.length >= 3 ? 2 : (ps.length >= 2 ? 1 : -1);
        if (idx >= 0) yerlestir(ps[idx], SLOTLAR.yaziIci, 'after', 'reklam-yazi-ici', 'in-article');
      }
    }
    if (SLOTLAR.yaziSonu) {
      var son = yazi.querySelector('.reklam-yazi-sonu');
      if (!yuvayiDoldur(son, SLOTLAR.yaziSonu, 'autorelaxed')) {
        var hedef = yazi.querySelector('.kaynaklar') || yazi.querySelector('.paylas');
        if (hedef) yerlestir(hedef, SLOTLAR.yaziSonu, 'before', 'reklam-yazi-sonu', 'autorelaxed');
      }
    }
    if (SLOTLAR.kenar && window.matchMedia && window.matchMedia('(min-width: 1200px)').matches) {
      var kap = yazi.closest('.kap') || yazi.parentNode;
      if (!kap) return;
      kap.classList.add('yazi-kap-kenarli');
      var kenar = kap.querySelector('.reklam-kenar');
      if (kenar) yuvayiDoldur(kenar, SLOTLAR.kenar, 'auto');
      else if (!kap.querySelector('.reklam-kenar')) {
        kenar = kutu(SLOTLAR.kenar, 'reklam-kenar');
        if (kenar) {
          kap.appendChild(kenar);
          try { (g.adsbygoogle = g.adsbygoogle || []).push({}); } catch (e) {}
        }
      }
    }
  }

  function anasayfayaKoy() {
    if (!SLOTLAR.anasayfaAralik) return;
    [
      { sonra: 'arsiv-bag', sinif: 'reklam-son-yazilar' },
      { sonraBolum: 'bolumlerden', sinif: 'reklam-dunya-sonu' },
      { sonraBolum: 'sik-sorulanlar', sinif: 'reklam-akilli-sonu' }
    ].forEach(function (y) {
      var hedef = y.sonra ? document.getElementById(y.sonra) : document.getElementById(y.sonraBolum);
      if (hedef) yerlestir(hedef, SLOTLAR.anasayfaAralik, 'after', y.sinif);
    });
  }

  /* Reklam betiği hiç yüklenmezse (engelleyici, izin yok, ağ hatası) yer tutan boş kutular kapanır;
     sonradan dolan birim yeniden görünür. */
  function bosuKapat() {
    document.querySelectorAll('.reklam-alani').forEach(function (k) {
      var ins = k.querySelector('ins.adsbygoogle');
      if (!ins) return;
      var bos = function () { return ins.getAttribute('data-ad-status') !== 'filled' && !ins.querySelector('iframe'); };
      if (bos()) k.classList.add('reklam-bos');
      if (window.MutationObserver) new MutationObserver(function () { if (!bos()) k.classList.remove('reklam-bos'); })
        .observe(ins, { attributes: true, childList: true, subtree: true });
    });
  }
  if (document.readyState === 'complete') setTimeout(bosuKapat, 9000);
  else g.addEventListener('load', function () { setTimeout(bosuKapat, 9000); });

  g.CD_REKLAM = {
    MUSTERI: MUSTERI,
    SLOTLAR: SLOTLAR,
    kutu: kutu,
    yerlestir: yerlestir,
    yaziyaKoy: yaziyaKoy,
    anasayfayaKoy: anasayfayaKoy
  };
})(window);