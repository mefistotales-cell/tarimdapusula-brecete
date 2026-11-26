/* Çukurova Defteri reklam yerleri.
   Otomatik reklamlar, sayfa başlığındaki AdSense koduyla çalışır.
   Elle birim ancak AdSense panelinde alınan yuva numarası (data-ad-slot) buraya yazılırsa eklenir.
   Boş numarayla kutu basılmaz; kırık boş birim durmaz. */
(function (g) {
  'use strict';
  var MUSTERI = 'ca-pub-1162439998965680';
  /* Mustafa AdSense'te reklam birimi oluşturunca aşağıdaki alanlara yuva numaralarını yazın. */
  var SLOTLAR = {
    yaziIci: '',
    yaziSonu: '',
    anasayfaAralik: '',
    kenar: ''
  };

  function kutu(slot, extraClass) {
    if (!slot) return null;
    var wrap = document.createElement('div');
    wrap.className = 'reklam-alani' + (extraClass ? ' ' + extraClass : '');
    wrap.setAttribute('aria-label', 'Reklam');
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.setAttribute('style', 'display:block');
    ins.setAttribute('data-ad-client', MUSTERI);
    ins.setAttribute('data-ad-slot', slot);
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    wrap.appendChild(ins);
    return wrap;
  }

  function yerlestir(hedef, slot, konum, extraClass) {
    var el = kutu(slot, extraClass);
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

  function yaziyaKoy() {
    var yazi = document.getElementById('yazi');
    if (!yazi) return;
    var govde = yazi.querySelector('.govde');
    if (govde && SLOTLAR.yaziIci) {
      var ps = govde.querySelectorAll(':scope > p');
      var idx = ps.length >= 3 ? 2 : (ps.length >= 2 ? 1 : -1);
      if (idx >= 0) yerlestir(ps[idx], SLOTLAR.yaziIci, 'after', 'reklam-yazi-ici');
    }
    if (SLOTLAR.yaziSonu) {
      var hedef = yazi.querySelector('.kaynaklar') || yazi.querySelector('.paylas');
      if (hedef) yerlestir(hedef, SLOTLAR.yaziSonu, 'before', 'reklam-yazi-sonu');
    }
    if (SLOTLAR.kenar && window.matchMedia && window.matchMedia('(min-width: 1200px)').matches) {
      var kap = yazi.closest('.kap') || yazi.parentNode;
      if (kap && !kap.querySelector('.reklam-kenar')) {
        var kenar = kutu(SLOTLAR.kenar, 'reklam-kenar');
        if (kenar) {
          kap.classList.add('yazi-kap-kenarli');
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
      { sonraBolum: 'dunyadan', sinif: 'reklam-dunya-sonu' },
      { sonraBolum: 'akilli-tarla', sinif: 'reklam-akilli-sonu' }
    ].forEach(function (y) {
      var hedef = y.sonra ? document.getElementById(y.sonra) : document.getElementById(y.sonraBolum);
      if (hedef) yerlestir(hedef, SLOTLAR.anasayfaAralik, 'after', y.sinif);
    });
  }

  g.CD_REKLAM = {
    MUSTERI: MUSTERI,
    SLOTLAR: SLOTLAR,
    kutu: kutu,
    yerlestir: yerlestir,
    yaziyaKoy: yaziyaKoy,
    anasayfayaKoy: anasayfayaKoy
  };
})(window);
