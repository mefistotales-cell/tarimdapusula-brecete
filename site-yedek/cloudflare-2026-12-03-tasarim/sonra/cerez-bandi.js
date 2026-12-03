/* Çukurova Defteri çerez bandı. Seçim tarayıcıda saklanır, bir kez seçilince bant bir daha çıkmaz. */
(function () {
  'use strict';
  var ANAHTAR = 'cd_cerez_tercihi_v2';

  function oku() {
    try { return localStorage.getItem(ANAHTAR); } catch (e) { return null; }
  }
  function yaz(deger) {
    try { localStorage.setItem(ANAHTAR, deger); } catch (e) {}
  }

  var stil = '' +
    '#cerez-bandi{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#12301C;color:#F3EEE0;' +
    'border-top:2px solid #C8902E;box-shadow:0 -4px 16px rgba(0,0,0,.16);' +
    'font:500 13px/1.35 "Instrument Sans","Segoe UI",system-ui,sans-serif;' +
    'padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px))}' +
    '#cerez-bandi .cb-ic{max-width:76rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px}' +
    '#cerez-bandi p{margin:0;flex:1 1 18rem;color:#F3EEE0}' +
    '#cerez-bandi a{color:#F3EEE0;text-decoration:underline;text-underline-offset:2px;font-weight:700}' +
    '#cerez-bandi .cb-dugmeler{display:flex;flex-wrap:wrap;gap:8px}' +
    '#cerez-bandi button{font:700 13px/1 "Instrument Sans","Segoe UI",system-ui,sans-serif;cursor:pointer;' +
    'border-radius:999px;padding:10px 14px;border:2px solid #C8902E;min-height:44px}' +
    '#cerez-bandi .cb-kabul{background:#C8902E;color:#12301C}' +
    '#cerez-bandi .cb-gerekli{background:transparent;color:#F3EEE0;border-color:#B9C4B4}' +
    '#cerez-bandi button:focus-visible,#cerez-bandi a:focus-visible{outline:3px solid #F3EEE0;outline-offset:2px}' +
    '@media (max-width:600px){#cerez-bandi{font-size:12.5px;line-height:1.3}#cerez-bandi p{flex:1 1 100%}#cerez-bandi .cb-dugmeler{width:100%}#cerez-bandi button{flex:1 1 auto}}';

  function yerAc(b) {
    var h = b.offsetHeight || 0;
    document.body.style.paddingBottom = h + 'px';
    document.documentElement.style.scrollPaddingBottom = h + 'px';
  }

  function bandiGoster() {
    if (document.getElementById('cerez-bandi')) return;
    var s = document.createElement('style');
    s.textContent = stil;
    document.head.appendChild(s);
    var b = document.createElement('div');
    b.id = 'cerez-bandi';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Çerez bildirimi');
    b.innerHTML = '<div class="cb-ic"><p>Bu sitede Google AdSense reklamları yer alır. Google, reklam göstermek için çerez, web işaretçisi ve IP adresi gibi teknik bilgiler kullanabilir. Ziyaret istatistiğimiz çerez kullanmaz. <a href="/cerezler.html">Ayrıntılar</a></p>' +
      '<div class="cb-dugmeler"><button type="button" class="cb-gerekli">Yalnızca gerekli olanlar</button><button type="button" class="cb-kabul">Kabul et</button></div></div>';
    document.body.appendChild(b);
    document.body.classList.add('cerez-acik');
    yerAc(b);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function () { if (b.parentNode) yerAc(b); });
    }
    function sec(deger) {
      yaz(deger);
      b.parentNode && b.parentNode.removeChild(b);
      document.body.classList.remove('cerez-acik');
      document.body.style.paddingBottom = '';
      document.documentElement.style.scrollPaddingBottom = '';
    }
    b.querySelector('.cb-kabul').addEventListener('click', function () { sec('hepsi'); });
    b.querySelector('.cb-gerekli').addEventListener('click', function () { sec('gerekli'); });
  }

  var secim = oku();
  if (secim === 'hepsi' || secim === 'gerekli') return;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bandiGoster);
  } else {
    bandiGoster();
  }
})();
