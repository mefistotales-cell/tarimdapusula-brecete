/* Çukurova Defteri çerez bandı. Seçim tarayıcıda saklanır, bir kez seçilince bant bir daha çıkmaz.
   İstatistik izni Wix'in belgelenmiş consentPolicyManager arayüzüyle iletilir. */
(function () {
  'use strict';
  var ANAHTAR = 'cd_cerez_tercihi_v2';
  var POLITIKA = {
    hepsi: { functional: true, analytics: true, advertising: true, dataToThirdParty: true },
    gerekli: { functional: false, analytics: false, advertising: false, dataToThirdParty: false }
  };

  function oku() {
    try { return localStorage.getItem(ANAHTAR); } catch (e) { return null; }
  }
  function yaz(deger) {
    try { localStorage.setItem(ANAHTAR, deger); } catch (e) {}
  }

  /* Wix'in izin yöneticisi sayfaya biraz geç gelebilir; on saniye kadar bekler. */
  function wixIzniUygula(secim) {
    var hedef = POLITIKA[secim] || POLITIKA.gerekli;
    var n = 0;
    (function dene() {
      var m = window.consentPolicyManager;
      if (m && typeof m.setConsentPolicy === 'function' && typeof m.getCurrentConsentPolicy === 'function') {
        try {
          var simdiki = (m.getCurrentConsentPolicy() || {}).policy || {};
          if (simdiki.analytics !== hedef.analytics || simdiki.functional !== hedef.functional ||
              simdiki.advertising !== hedef.advertising || simdiki.dataToThirdParty !== hedef.dataToThirdParty) {
            m.setConsentPolicy(hedef);
          }
        } catch (e) {}
        return;
      }
      if (++n < 40) setTimeout(dene, 250);
    })();
  }

  var stil = '' +
    '#cerez-bandi{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#12301C;color:#F3EEE0;' +
    'border-top:3px solid #C8902E;box-shadow:0 -6px 24px rgba(0,0,0,.18);' +
    'font:500 15px/1.5 "Instrument Sans","Segoe UI",system-ui,sans-serif;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}' +
    '#cerez-bandi .cb-ic{max-width:76rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}' +
    '#cerez-bandi p{margin:0;flex:1 1 28rem;color:#F3EEE0}' +
    '#cerez-bandi a{color:#F3EEE0;text-decoration:underline;text-underline-offset:2px;font-weight:700}' +
    '#cerez-bandi .cb-dugmeler{display:flex;flex-wrap:wrap;gap:8px}' +
    '#cerez-bandi button{font:700 14px/1 "Instrument Sans","Segoe UI",system-ui,sans-serif;cursor:pointer;' +
    'border-radius:999px;padding:11px 18px;border:2px solid #C8902E;min-height:44px}' +
    '#cerez-bandi .cb-kabul{background:#C8902E;color:#12301C}' +
    '#cerez-bandi .cb-gerekli{background:transparent;color:#F3EEE0;border-color:#B9C4B4}' +
    '#cerez-bandi button:focus-visible,#cerez-bandi a:focus-visible{outline:3px solid #F3EEE0;outline-offset:2px}' +
    '@media (max-width:600px){#cerez-bandi{font-size:14px}#cerez-bandi .cb-dugmeler{width:100%}#cerez-bandi button{flex:1 1 auto}}';

  function bandiGoster() {
    if (document.getElementById('cerez-bandi')) return;
    var s = document.createElement('style');
    s.textContent = stil;
    document.head.appendChild(s);
    var b = document.createElement('div');
    b.id = 'cerez-bandi';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Çerez bildirimi');
    b.innerHTML = '<div class="cb-ic"><p>Bu sitede Google AdSense reklamları yer alır. Google, reklam göstermek için çerez, web işaretçisi ve IP adresi gibi teknik bilgiler kullanabilir. "Kabul et" derseniz istatistik çerezleri de çalışır. "Yalnızca gerekli olanlar" derseniz istatistik kapalı kalır. <a href="/cerezler.html">Ayrıntılar</a></p>' +
      '<div class="cb-dugmeler"><button type="button" class="cb-gerekli">Yalnızca gerekli olanlar</button><button type="button" class="cb-kabul">Kabul et</button></div></div>';
    document.body.appendChild(b);
    var eskiBosluk = document.body.style.paddingBottom;
    document.body.style.paddingBottom = b.offsetHeight + 'px';
    function sec(deger) {
      yaz(deger);
      wixIzniUygula(deger);
      b.parentNode && b.parentNode.removeChild(b);
      document.body.style.paddingBottom = eskiBosluk;
    }
    b.querySelector('.cb-kabul').addEventListener('click', function () { sec('hepsi'); });
    b.querySelector('.cb-gerekli').addEventListener('click', function () { sec('gerekli'); });
  }

  var secim = oku();
  if (secim === 'hepsi' || secim === 'gerekli') {
    wixIzniUygula(secim);
    return;
  }
  /* Seçim yapılana kadar yalnızca gerekli olanlar geçerli. */
  wixIzniUygula('gerekli');
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bandiGoster);
  } else {
    bandiGoster();
  }
})();