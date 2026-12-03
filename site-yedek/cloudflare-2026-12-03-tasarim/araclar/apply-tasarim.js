const fs = require('fs');
const { loadV } = require('./lib.js');

const SKIP = '<a class="atla" href="#icerik">İçeriğe geç</a>';

const CEREZ = `/* Çukurova Defteri çerez bandı. Seçim tarayıcıda saklanır, bir kez seçilince bant bir daha çıkmaz. */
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
`;

function mustReplace(hay, find, repl, label, expected) {
  const n = hay.split(find).length - 1;
  if (expected != null && n !== expected) {
    throw new Error(label + ': expected ' + expected + ' got ' + n);
  }
  if (n === 0) throw new Error(label + ': not found');
  return hay.split(find).join(repl);
}

function patchCss(css) {
  let s = css;

  const skipCss =
    '/* Atla bağlantısı: ilk odak içeriğe gider */\n' +
    '.atla{position:absolute;left:-9999px;top:0;z-index:100;background:var(--yesil-koyu);color:var(--uzerinde-koyu);padding:0.75rem 1rem;font:700 0.9375rem/1 var(--f-arayuz);text-decoration:none;border-radius:3px}\n' +
    '.atla:focus,.atla:focus-visible{position:fixed;left:var(--b4);top:var(--b4);outline:3px solid var(--hasat);outline-offset:3px}\n';

  if (s.includes('.atla{')) throw new Error('css already has .atla');
  s = '/* ---------- Atla ---------- */\n' + skipCss + s;

  s = mustReplace(s,
    '.haber .ozet { color: var(--soluk); }',
    '.haber .ozet { color: var(--soluk); max-width: 65ch; }',
    'ozet max-width', 1);

  s = mustReplace(s,
    `html.js .belir { opacity: 0; transform: translateY(14px); }
html.js .belir.gorunur { opacity: 1; transform: none; transition: opacity 700ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1); }
@media (prefers-reduced-motion: reduce) {
  html.js .belir { opacity: 1; transform: none; }
  html.js .cubuk .dolu { transform: none; }
}`,
    `html.js .belir { opacity: 1; transform: none; }
@media (prefers-reduced-motion: no-preference) {
  html.js .belir.belir-bekler { opacity: 0; transform: translateY(14px); }
  html.js .belir.gorunur { opacity: 1; transform: none; transition: opacity 700ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1); }
}
@media (prefers-reduced-motion: reduce) {
  html.js .belir, html.js .belir.belir-bekler { opacity: 1; transform: none; }
  html.js .cubuk .dolu { transform: none; }
}`,
    'belir css', 1);

  s = mustReplace(s,
    '.konu { border: 1px solid var(--murekkep); background: transparent; color: var(--murekkep); border-radius: 99px; padding: 0.55rem 0.95rem; font: 600 0.8125rem/1 var(--f-arayuz); cursor: pointer; min-height: 2.25rem; transition: background-color 160ms ease, color 160ms ease; }',
    '.konu { border: 1px solid var(--murekkep); background: transparent; color: var(--murekkep); border-radius: 99px; padding: 0.55rem 0.95rem; font: 600 0.8125rem/1 var(--f-arayuz); cursor: pointer; min-height: 44px; transition: background-color 160ms ease, color 160ms ease; }',
    'konu min-height', 1);

  s = mustReplace(s,
    '.video-sekmeler .konu small { font-weight: 500; opacity: 0.7; margin-left: 2px; }',
    '.video-sekmeler .konu small { font-weight: 500; font-size: 0.75rem; line-height: 1; opacity: 0.8; margin-left: 2px; }',
    'konu small', 1);

  // tighter homepage spacing, sections stay
  s = mustReplace(s,
    '.isim { display: block; text-align: center; text-decoration: none; padding: var(--b5) 0 var(--b4); }',
    '.isim { display: block; text-align: center; text-decoration: none; padding: var(--b4) 0 var(--b3); }',
    'isim padding', 1);

  s = mustReplace(s,
    '.giris { padding-block: var(--b7) var(--b8); }',
    '.giris { padding-block: var(--b6) var(--b7); }',
    'giris padding', 1);

  s = mustReplace(s,
    '.sade-giris { padding-block: var(--b7) var(--b7); }',
    '.sade-giris { padding-block: var(--b6) var(--b6); }',
    'sade-giris padding', 1);

  s = mustReplace(s,
    '.bolum { padding-block: var(--b8); border-top: 1px solid var(--murekkep); }',
    '.bolum { padding-block: var(--b7); border-top: 1px solid var(--murekkep); }',
    'bolum padding', 1);

  s = mustReplace(s,
    '.bolum-bas { display: flex; justify-content: space-between; align-items: end; gap: var(--b4); flex-wrap: wrap; margin-bottom: var(--b6); }',
    '.bolum-bas { display: flex; justify-content: space-between; align-items: end; gap: var(--b4); flex-wrap: wrap; margin-bottom: var(--b5); }',
    'bolum-bas margin', 1);

  s = mustReplace(s,
    '/* Çerez bandı içeriği kapatmasın; dil JS ile Türkçeye çekilir. */\nbody { padding-bottom: 8.5rem; }\n@media (max-width: 640px) { body { padding-bottom: 12rem; } }\nhtml.js body.cerez-bosluk { scroll-padding-bottom: 8.5rem; }',
    '/* Çerez bandı yüksekliği JS ile yazılır; kabul edilince yalnızca güvenli alan kalır. */\nbody { padding-bottom: env(safe-area-inset-bottom, 0px); }\n@media (max-width: 640px) {\n  .isim { padding: var(--b3) 0 var(--b2); }\n  .giris, .sade-giris { padding-block: var(--b5) var(--b6); }\n  .bolum { padding-block: var(--b6); }\n}',
    'cerez fallback padding', 1);

  return s;
}

function patchAnasayfaJs(js) {
  let s = js;

  const oldBelir =
    `  function belirme() {
    var hedefler = [].slice.call(document.querySelectorAll('.belir, .rakam'));
    function goster(el) { el.classList.add('gorunur'); }
    if (!('IntersectionObserver' in window)) { hedefler.forEach(goster); return; }
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { goster(g.target); io.unobserve(g.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    hedefler.forEach(function (el) { io.observe(el); });
    setTimeout(function () { hedefler.forEach(goster); }, 4000);
  }`;

  const newBelir =
    `  function belirme() {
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
  }`;

  s = mustReplace(s, oldBelir, newBelir, 'belirme js', 1);

  const oldVideo =
    `    function videoCiz() {
      var L = listeler[secL];
      if ($('video-sekmeler')) {
        $('video-sekmeler').innerHTML = listeler.length > 1 ? listeler.map(function (l, i) {
          return '<button type="button" role="tab" class="konu" aria-selected="' + (i === secL) + '" data-liste="' + i + '">' + esc(l.ad) + ' <small>' + (l.videolar || []).length + '</small></button>';
        }).join('') : '';
      }
      if ($('videolar')) {
        $('videolar').innerHTML = (L.videolar || []).map(function (x, i) {
          return '<li><button type="button" class="vsec' + (i === secV ? ' secili' : '') + '" data-video="' + i + '"><span class="kapak"><img loading="lazy" alt="" width="480" height="270" src="https://i.ytimg.com/vi/' +
            encodeURIComponent(x.id) + '/hqdefault.jpg"></span><span><span class="vbaslik">' + esc(x.baslik) + '</span><span class="tur">' + (x.tur === 'shorts' ? 'Shorts' : 'Video') + '</span></span></button></li>';
        }).join('') + (L.aciklama ? '<li class="liste-not">' + esc(L.aciklama) + '</li>' : '');
      }
      oynat();
    }
    if ($('video-sekmeler')) {
      $('video-sekmeler').addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-liste]'); if (!b) return;
        secL = +b.getAttribute('data-liste'); secV = 0; videoCiz();
      });
    }`;

  const newVideo =
    `    function videoCiz() {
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
    }`;

  s = mustReplace(s, oldVideo, newVideo, 'video tabs js', 1);

  if (s.indexOf("fetch('/api/sorun'") < 0) throw new Error('form fetch path lost');
  return s;
}

function patchHtml(s, key, stats) {
  if (key === '/googleb5dda50f119fbc0d.html') return s;

  if (s.includes('class="atla"') || s.includes('İçeriğe geç')) {
    stats.skipAlready++;
  } else if (s.includes('<body id="top">')) {
    s = s.replace('<body id="top">', '<body id="top">\n' + SKIP);
    stats.skip++;
  } else if (s.includes('<body>')) {
    s = s.replace('<body>', '<body>\n' + SKIP);
    stats.skip++;
  } else {
    stats.skipMiss++;
  }

  if (/<main id="icerik"/.test(s)) {
    stats.mainAlready++;
  } else if (s.includes('<main>')) {
    s = s.replace('<main>', '<main id="icerik">');
    stats.main++;
  } else if (s.includes('<main class="rehber">')) {
    s = s.replace('<main class="rehber">', '<main id="icerik" class="rehber">');
    stats.main++;
  } else if (s.includes('<main class="reklam">')) {
    s = s.replace('<main class="reklam">', '<main id="icerik" class="reklam">');
    stats.main++;
  } else {
    stats.mainMiss++;
  }

  const cssOld = '/haber/anasayfa.css?v=duzen5';
  const cssNew = '/haber/anasayfa.css?v=duzen7';
  if (s.includes(cssOld)) {
    s = s.split(cssOld).join(cssNew);
    stats.cssVer++;
  }

  const jsCerezOld = '/cerez-bandi.js?v=3';
  const jsCerezNew = '/cerez-bandi.js?v=4';
  if (s.includes(jsCerezOld)) {
    s = s.split(jsCerezOld).join(jsCerezNew);
    stats.cerezVer++;
  }

  const jsAnaOld = '/haber/anasayfa.js?v=statik-20261201';
  const jsAnaNew = '/haber/anasayfa.js?v=tasarim-20261203';
  if (s.includes(jsAnaOld)) {
    s = s.split(jsAnaOld).join(jsAnaNew);
    stats.anaJsVer++;
  }

  if (s.includes('Bu alanı boş bırakın')) {
    const inp = s.match(/Bu alanı boş bırakın[\s\S]{0,200}/)[0];
    if (!/tabindex="-1"/.test(inp) || !/autocomplete="off"/.test(inp)) {
      throw new Error('honeypot missing tabindex/autocomplete on ' + key + ': ' + inp);
    }
    if (!/aria-hidden="true"/.test(s.slice(s.indexOf('Bu alanı boş bırakın')-200, s.indexOf('Bu alanı boş bırakın')))) {
      throw new Error('honeypot missing aria-hidden on ' + key);
    }
    stats.honeypotOk++;
  }

  return s;
}

function applyToParsed(V) {
  const stats = {
    css: false, js: false, cerez: false,
    skip: 0, skipAlready: 0, skipMiss: 0,
    main: 0, mainAlready: 0, mainMiss: 0,
    cssVer: 0, cerezVer: 0, anaJsVer: 0, honeypotOk: 0,
    html: 0
  };

  if (!V['/haber/anasayfa.css']) throw new Error('missing css');
  if (V['/haber/anasayfa.css'].s.includes('.atla{')) throw new Error('css already has .atla — already patched?');
  V['/haber/anasayfa.css'].s = patchCss(V['/haber/anasayfa.css'].s);
  stats.css = true;

  if (!V['/haber/anasayfa.js']) throw new Error('missing anasayfa.js');
  V['/haber/anasayfa.js'].s = patchAnasayfaJs(V['/haber/anasayfa.js'].s);
  stats.js = true;

  if (!V['/cerez-bandi.js']) throw new Error('missing cerez');
  V['/cerez-bandi.js'].s = CEREZ;
  stats.cerez = true;

  for (const k of Object.keys(V)) {
    if (!(V[k].t || '').includes('text/html')) continue;
    const before = V[k].s;
    V[k].s = patchHtml(V[k].s, k, stats);
    if (V[k].s !== before) stats.html++;
  }

  if (stats.skipMiss > 1) throw new Error('too many skip misses: ' + stats.skipMiss);
  if (stats.mainMiss > 1) throw new Error('too many main misses: ' + stats.mainMiss);
  if (stats.honeypotOk !== 1) throw new Error('honeypot count ' + stats.honeypotOk);
  if (stats.cssVer < 180) throw new Error('css ver bump too few: ' + stats.cssVer);
  return stats;
}

function apply(file) {
  const { src, a, b, V } = loadV(file);
  const stats = applyToParsed(V);
  const json = JSON.stringify(V);
  const out = src.slice(0, a) + 'var VARLIKLAR = ' + json + ';' + src.slice(b);
  if (out.indexOf("fetch('/api/sorun'") < 0) throw new Error('worker lost /api/sorun');
  if (out.indexOf('functions/api/sorun.js') < 0) throw new Error('worker lost sorun function');
  return { out, stats, V };
}

module.exports = { apply, applyToParsed };

if (require.main === module) {
  const srcFile = process.argv[2];
  const destFile = process.argv[3];
  const { out, stats } = apply(srcFile);
  fs.writeFileSync(destFile, out);
  console.log(JSON.stringify({ bytes: out.length, stats }, null, 2));
}
