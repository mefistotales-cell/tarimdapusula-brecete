/* Çukurova Defteri çerez bandı. Seçim tarayıcıda saklanır, bir kez seçilince bant bir daha çıkmaz. */
(function () {
  'use strict';
  var ANAHTAR = 'cd_cerez_tercihi_v2';
  var CLARITY_ID = 'zne6b1qm0f';

  function oku() {
    try { return localStorage.getItem(ANAHTAR); } catch (e) { return null; }
  }
  function yaz(deger) {
    try { localStorage.setItem(ANAHTAR, deger); } catch (e) {}
  }

  function clarityYukle() {
    if (window.__cdClarity) return;
    window.__cdClarity = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0];
      if (y && y.parentNode) y.parentNode.insertBefore(t, y);
      else (l.head || l.documentElement).appendChild(t);
    })(window, document, 'clarity', 'script', CLARITY_ID);
    try { window.clarity('consent'); } catch (e) {}
  }

  var stil = '' +
    '#cerez-bandi{position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--yesil-koyu,#12301C);color:var(--uzerinde-koyu,#F3EEE0);' +
    'border-top:2px solid var(--hasat,#C8902E);box-shadow:0 -4px 16px rgba(0,0,0,.16);' +
    'font:500 13px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
    'padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px))}' +
    '#cerez-bandi .cb-ic{max-width:76rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px}' +
    '#cerez-bandi p{margin:0;flex:1 1 18rem;color:var(--uzerinde-koyu,#F3EEE0)}' +
    '#cerez-bandi a{color:var(--uzerinde-koyu,#F3EEE0);text-decoration:underline;text-underline-offset:2px;font-weight:700;display:inline-block;padding-block:15px;margin-block:-15px}' +
    '#cerez-bandi .cb-dugmeler{display:flex;flex-wrap:wrap;gap:8px}' +
    '#cerez-bandi button{font:700 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer;' +
    'border-radius:999px;padding:0 14px;border:2px solid var(--hasat,#C8902E);height:44px}' +
    '#cerez-bandi .cb-kabul{background:var(--hasat,#C8902E);color:var(--yesil-koyu,#12301C)}' +
    '#cerez-bandi .cb-gerekli{background:transparent;color:var(--uzerinde-koyu,#F3EEE0);border-color:var(--uzerinde-koyu-soluk,#B9C4B4)}' +
    '#cerez-bandi button:focus-visible,#cerez-bandi a:focus-visible{outline:3px solid var(--uzerinde-koyu,#F3EEE0);outline-offset:2px}' +
    '@media (max-width:600px){#cerez-bandi{font-size:12px;line-height:1.32;padding:6px 16px calc(6px + env(safe-area-inset-bottom,0px))}#cerez-bandi .cb-ic{gap:4px 0}#cerez-bandi p{flex:1 1 100%}#cerez-bandi .cb-dugmeler{width:100%;gap:6px}#cerez-bandi button{flex:1 1 auto;padding:0 8px}}';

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
    b.innerHTML = '<div class="cb-ic"><p>Bu sitede Google AdSense reklamları yer alır. Google, reklam göstermek için çerez, web işaretçisi ve IP adresi gibi teknik bilgiler kullanabilir. "Kabul et" derseniz Microsoft Clarity istatistik çerezleri de çalışır. "Yalnızca gerekli olanlar" derseniz istatistik kapalı kalır. <a href="/cerezler.html">Ayrıntılar</a></p>' +
      '<div class="cb-dugmeler"><button type="button" class="cb-gerekli">Yalnızca gerekli olanlar</button><button type="button" class="cb-kabul">Kabul et</button></div></div>';
    document.body.appendChild(b);
    document.body.classList.add('cerez-acik');
    yerAc(b);
    function odakGorunur(ev) {
      var e = ev.target;
      if (!b.parentNode || !e || !e.getBoundingClientRect || b.contains(e)) return;
      var r = e.getBoundingClientRect(), t = b.getBoundingClientRect().top;
      if (r.bottom > t && r.top < window.innerHeight) window.scrollBy(0, r.bottom - t + 16);
    }
    document.addEventListener('focusin', odakGorunur);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function () { if (b.parentNode) yerAc(b); });
    }
    function sec(deger) {
      yaz(deger);
      if (deger === 'hepsi') clarityYukle();
      b.parentNode && b.parentNode.removeChild(b);
      document.body.classList.remove('cerez-acik');
      document.removeEventListener('focusin', odakGorunur);
      document.body.style.paddingBottom = '';
      document.documentElement.style.scrollPaddingBottom = '';
    }
    b.querySelector('.cb-kabul').addEventListener('click', function () { sec('hepsi'); });
    b.querySelector('.cb-gerekli').addEventListener('click', function () { sec('gerekli'); });
  }

  var secim = oku();
  if (secim === 'hepsi') {
    clarityYukle();
    return;
  }
  if (secim === 'gerekli') return;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bandiGoster);
  } else {
    bandiGoster();
  }
})();
