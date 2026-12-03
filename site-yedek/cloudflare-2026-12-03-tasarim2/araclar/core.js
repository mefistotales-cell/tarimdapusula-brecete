/* Tasarım 2: kalan denetim puan kesintileri. Saf işlev: applyToParsed2(V) -> stats. */
function applyToParsed2(V) {
  var stats = { css: 0, js: 0, cerez: 0, html: 0, borsaH2: 0, tabloBolge: 0, hallerH2: 0, cssVer: 0, cerezVer: 0, jsVer: 0 };
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  function once(s, a, b, what) {
    var i = s.indexOf(a);
    must(i >= 0 && s.indexOf(a, i + 1) < 0, what + ' (tek eşleşme beklenir)');
    return s.slice(0, i) + b + s.slice(i + a.length);
  }
  function all(s, a, b, what, min) {
    var n = s.split(a).length - 1;
    must(n >= (min || 1), what + ' bulunamadı (' + n + ')');
    return s.split(a).join(b);
  }

  /* ---------------- CSS ---------------- */
  var cssK = '/haber/anasayfa.css';
  must(V[cssK], 'css yok');
  var css = V[cssK].s;
  must(css.indexOf('Tasarım 2 (3 Aralık') < 0, 'css zaten yamalı');
  // 1) Sabit renkleri belirteçlere bağla
  css = all(css, 'rgba(243, 238, 224, 0.18)', 'var(--cizgi-koyu)', 'cizgi-koyu .18');
  css = all(css, 'rgba(243, 238, 224, 0.35)', 'var(--cizgi-koyu-2)', 'cizgi-koyu .35');
  css = all(css, 'rgba(243, 238, 224, 0.5)', 'var(--cizgi-koyu-3)', 'cizgi-koyu .5');
  css = once(css, '.bant-ad:hover { color: #fff; }', '.bant-ad:hover { color: var(--uzerinde-koyu); }', 'bant-ad hover');
  css = once(css, '.bant-liste a:hover b { color: #fff;', '.bant-liste a:hover b { color: var(--uzerinde-koyu);', 'bant hover b');
  css = all(css, 'background: #0C140E;', 'background: var(--video-zemin);', 'video zemin', 2);
  // 2) Yazı gövdesi ölçüsü (okuma satırı)
  css = once(css, '.govde { margin-top: var(--b6); font-size: 1.2rem; line-height: 1.75; }',
    '.govde { margin-top: var(--b6); font-size: 1.2rem; line-height: 1.75; }', 'govde max-width');

  var blok = [
'',
'/* ===== Tasarım 2 (3 Aralık 2026): denetimde kalan kesintiler ===== */',
'/* Belirteçler: odak halkası açık zeminde 3:1 üstü, koyu yüzeylerde hasat sarısı; çizgiler ve video zemini belirteç */',
':root { color-scheme: light; --odak: #8A5A00; --cizgi-koyu: rgba(243, 238, 224, 0.18); --cizgi-koyu-2: rgba(243, 238, 224, 0.35); --cizgi-koyu-3: rgba(243, 238, 224, 0.5); --video-zemin: #0C140E; }',
'@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --odak: #E2B15A; --cizgi-koyu: rgba(236, 230, 214, 0.18); --cizgi-koyu-2: rgba(236, 230, 214, 0.35); --cizgi-koyu-3: rgba(236, 230, 214, 0.5); } }',
':root[data-theme="dark"] { --odak: #E2B15A; --cizgi-koyu: rgba(236, 230, 214, 0.18); --cizgi-koyu-2: rgba(236, 230, 214, 0.35); --cizgi-koyu-3: rgba(236, 230, 214, 0.5); }',
'a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, summary:focus-visible { outline-color: var(--odak); }',
'.bant a:focus-visible, .kose-serit a:focus-visible, .alt-bilgi a:focus-visible, .yazi-cagri a:focus-visible, .atla:focus, .atla:focus-visible { outline-color: var(--hasat); }',
'.vsec.secili { outline-color: var(--odak); }',
'',
'/* Dokunma hedefleri: en az 44 piksel. Satır içi düz yazı bağlantıları (cümle içindekiler) kapsam dışı. */',
'.atla { padding: 0.95rem 1.1rem; }',
'.menu a { display: inline-flex; align-items: center; min-height: 44px; padding-block: 0; }',
'.menu::after { content: ""; flex: 0 0 2.5rem; }',
'.bant .kap { min-height: 2.75rem; }',
'.bant-ad { display: inline-flex; align-items: center; min-height: 44px; }',
'.bant-liste a { align-items: center; min-height: 44px; padding-block: 0; }',
'.sosyal a { min-height: 44px; padding-inline: 2px; }',
'.etiket a { display: inline-block; padding-block: 14px; margin-block: -14px; }',
'.kırıntı a { display: inline-block; padding-block: 14px; margin-block: -14px; }',
'.haber h3 a { display: inline-block; padding-block: 11px; margin-block: -11px; }',
'/* Paragraf içindeki kısa bağlantılar: görünüm aynı kalır, dokunma alanı 44 piksele uzar */',
'.konu-bag a, .ilgili-konu a, p.ara a, .borsa-kaynak a, .borsa-kaynak + a, #borsa-guncel a, #hal-guncel a, .kat-ozet a, .sorun-izgara p.not a, .kunye-ust a { display: inline-block; padding: 15px 10px; margin: -15px -10px; }',
'.borsa-kart details > summary, details > summary { padding-block: 13px; cursor: pointer; }',
'.hal-git a, .paylas a { min-width: 44px; justify-content: center; }',
'form [aria-hidden="true"] input { width: 44px; height: 44px; }',
'.alt-bilgi ul { gap: 0; }',
'.alt-bilgi li a { display: flex; align-items: center; min-height: 44px; }',
'.kat-kutu ul { gap: 0; }',
'.kat-kutu li a { display: flex; align-items: center; min-height: 44px; }',
'@media (max-width: 760px) { .alt-bilgi ul, .kat-kutu ul { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: var(--b4); } }',
'nav.konular { align-items: center; }',
'nav.konular a { display: inline-flex; align-items: center; min-height: 44px; }',
'.arsiv-bag a { display: inline-flex; align-items: center; min-height: 44px; }',
'.abone-dugme, .cagri-dugme { display: inline-flex; align-items: center; min-height: 44px; }',
'.paylas a, .paylas button { min-height: 2.75rem; }',
'.kaynaklar a { display: inline-block; padding-block: 12px; margin-block: -12px; }',
'.hal-git { display: flex; flex-wrap: wrap; gap: 0 var(--b4); }',
'.hal-git a { display: inline-flex; align-items: center; min-height: 44px; }',
'',
'/* Mobil menü: sağda devam oku; sonuna gelince kaybolur (kaydırma zaman çizgisini destekleyen tarayıcılarda) */',
'@media (max-width: 860px) {',
'  .kunye-alt { timeline-scope: --menu-kay; }',
'  .menu { scroll-timeline: --menu-kay x; }',
'  .kunye-alt::after { content: ""; position: absolute; right: 12px; top: 50%; width: 9px; height: 9px; border-top: 2px solid var(--kiremit); border-right: 2px solid var(--kiremit); transform: translateY(-50%) rotate(45deg); pointer-events: none; }',
'}',
'@keyframes menu-ok { 0%, 92% { opacity: 1; } 100% { opacity: 0; } }',
'@supports (animation-timeline: scroll()) { @media (max-width: 860px) { .kunye-alt::after { animation: menu-ok linear both; animation-timeline: --menu-kay; } } }',
'',
'/* Satır uzunluğu */',
'.kat-ozet { max-width: 34rem; }',
'article.haber p.ozet { max-width: 36rem; }',
'.govde > p, .govde > ul, .govde > ol { max-width: 30rem; }',
'.borsa-kaynak, .yok-not { max-width: 26rem; }',
'',
'/* Shorts oynatıcısı dikey */',
'.oynatici.dikey { aspect-ratio: 9 / 16; max-width: 18rem; margin-inline: auto; }',
'',
'/* Fiyat kartı başlıkları (borsa ve hal sayfalarında h2) ve tablo bölgesi */',
'.borsa-kart h2 { font-size: 1.5rem; }',
'.tablo-kay:focus-visible { outline: 3px solid var(--odak); outline-offset: 2px; }',
'@media (max-width: 640px) {',
'  .borsa-kart table { min-width: 0; font-size: 0.875rem; }',
'  .borsa-kart td, .borsa-kart th { white-space: normal; }',
'  .borsa-kart .sayi { white-space: nowrap; padding-left: var(--b2); }',
'  .borsa-kart td:first-child { overflow-wrap: anywhere; }',
'}',
'',
'/* Ana sayfa uzunluğu: uzun listeler kısaltılır, düğmeyle açılır (içerik silinmez, JS yoksa hepsi görünür) */',
'.kisaltildi .fazla { display: none; }',
'.daha-var { display: inline-flex; align-items: center; min-height: 44px; margin-top: var(--b4); padding: 0 1.2rem; border: 1px solid var(--murekkep); border-radius: 99px; background: transparent; color: var(--murekkep); font: 700 0.875rem/1 var(--f-arayuz); cursor: pointer; transition: background-color 160ms ease; }',
'.daha-var:hover { background: var(--kagit-2); }',
'/* ===== /Tasarım 2 ===== */',
''].join('\n');
  css = css.replace(/\s*$/, '\n') + blok;
  V[cssK].s = css; stats.css = 1;

  /* ---------------- anasayfa.js ---------------- */
  var jsK = '/haber/anasayfa.js';
  must(V[jsK], 'anasayfa.js yok');
  var js = V[jsK].s;
  must(js.indexOf('function sinirla') < 0, 'js zaten yamalı');
  var yardim =
"  /* Uzun listeleri kısaltır; içerik silinmez, düğmeyle açılır. */\n" +
"  function kisaltDugme(yer, once, kap, ad, sayi) {\n" +
"    var b = document.createElement('button');\n" +
"    b.type = 'button'; b.className = 'daha-var'; b.setAttribute('aria-expanded', 'false');\n" +
"    var kapali = ad + ' (' + sayi + ' daha)';\n" +
"    b.textContent = kapali;\n" +
"    b.addEventListener('click', function () {\n" +
"      var ac = kap.classList.contains('kisaltildi');\n" +
"      kap.classList.toggle('kisaltildi', !ac);\n" +
"      b.setAttribute('aria-expanded', ac ? 'true' : 'false');\n" +
"      b.textContent = ac ? 'Daha az göster' : kapali;\n" +
"    });\n" +
"    yer.insertBefore(b, once);\n" +
"    return b;\n" +
"  }\n" +
"  function sinirla(kap, secici, n, ad) {\n" +
"    if (!kap || !kap.parentNode) return;\n" +
"    var eski = kap.nextElementSibling;\n" +
"    if (eski && eski.classList && eski.classList.contains('daha-var')) eski.parentNode.removeChild(eski);\n" +
"    kap.classList.remove('kisaltildi');\n" +
"    var l = [].slice.call(kap.querySelectorAll(secici));\n" +
"    l.forEach(function (e) { e.classList.remove('fazla'); });\n" +
"    if (l.length <= n + 1) return;\n" +
"    l.slice(n).forEach(function (e) { e.classList.add('fazla'); });\n" +
"    kap.classList.add('kisaltildi');\n" +
"    kisaltDugme(kap.parentNode, kap.nextSibling, kap, ad, l.length - n);\n" +
"  }\n" +
"  function tabloSinirla(kart, n, ad) {\n" +
"    var tablo = kart.querySelector('table'); if (!tablo || kart.querySelector('.daha-var')) return;\n" +
"    var satirlar = [].slice.call(tablo.querySelectorAll('tbody tr'));\n" +
"    if (satirlar.length <= n + 2) return;\n" +
"    satirlar.slice(n).forEach(function (e) { e.classList.add('fazla'); });\n" +
"    kart.classList.add('kisaltildi');\n" +
"    var yer = tablo.parentNode;\n" +
"    kisaltDugme(yer, tablo.nextSibling, kart, ad, satirlar.length - n);\n" +
"  }\n" +
"  function anaSayfaKisalt() {\n" +
"    sinirla(document.querySelector('#sik-sorulanlar .haber-izgara'), 'article.haber', 4, 'Tüm soruları göster');\n" +
"    [].slice.call(document.querySelectorAll('#borsa-tablolar .borsa-kart, #hal-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 6, 'Tüm satırları göster'); });\n" +
"  }\n\n";
  js = once(js, '  /* Bölümler ekrana girerken bir kez belirir */', yardim + '  /* Bölümler ekrana girerken bir kez belirir */', 'js ekleme yeri');
  // haber akışı: her çizimden sonra kısalt
  js = once(js, "      }).join('') || (bos ? '<p class=\"yer-tutucu\">' + bos + '</p>' : '');\n",
    "      }).join('') || (bos ? '<p class=\"yer-tutucu\">' + bos + '</p>' : '');\n      sinirla($('haber-listesi'), 'article.haber', 10, 'Daha fazla haber göster');\n", 'js haber akışı');
  js = once(js, "    if (window.CD_REKLAM && typeof CD_REKLAM.anasayfayaKoy === 'function') CD_REKLAM.anasayfayaKoy();\n",
    "    anaSayfaKisalt();\n    if (window.CD_REKLAM && typeof CD_REKLAM.anasayfayaKoy === 'function') CD_REKLAM.anasayfayaKoy();\n", 'js sayfa sonu');
  V[jsK].s = js; stats.js = 1;

  /* ---------------- çerez bandı ---------------- */
  var cK = '/cerez-bandi.js';
  must(V[cK] && V[cK].s.indexOf('cd_cerez_tercihi_v2') >= 0 && V[cK].s.indexOf('yerAc') >= 0, 'çerez betiği beklenen sürümde değil');
  var c = V[cK].s;
  must(c.indexOf('var(--yesil-koyu') < 0, 'çerez zaten yamalı');
  var cs = c.indexOf("  var stil = '' +");
  var ce = c.indexOf("  function yerAc(b) {");
  must(cs > 0 && ce > cs, 'çerez stil bloğu');
  var yeniStil =
"  var stil = '' +\n" +
"    '#cerez-bandi{position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--yesil-koyu,#12301C);color:var(--uzerinde-koyu,#F3EEE0);' +\n" +
"    'border-top:2px solid var(--hasat,#C8902E);box-shadow:0 -4px 16px rgba(0,0,0,.16);' +\n" +
"    'font:500 13px/1.35 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;' +\n" +
"    'padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px))}' +\n" +
"    '#cerez-bandi .cb-ic{max-width:76rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px}' +\n" +
"    '#cerez-bandi p{margin:0;flex:1 1 18rem;color:var(--uzerinde-koyu,#F3EEE0)}' +\n" +
"    '#cerez-bandi a{color:var(--uzerinde-koyu,#F3EEE0);text-decoration:underline;text-underline-offset:2px;font-weight:700;display:inline-block;padding-block:15px;margin-block:-15px}' +\n" +
"    '#cerez-bandi .cb-dugmeler{display:flex;flex-wrap:wrap;gap:8px}' +\n" +
"    '#cerez-bandi button{font:700 13px/1 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;cursor:pointer;' +\n" +
"    'border-radius:999px;padding:0 14px;border:2px solid var(--hasat,#C8902E);height:44px}' +\n" +
"    '#cerez-bandi .cb-kabul{background:var(--hasat,#C8902E);color:var(--yesil-koyu,#12301C)}' +\n" +
"    '#cerez-bandi .cb-gerekli{background:transparent;color:var(--uzerinde-koyu,#F3EEE0);border-color:var(--uzerinde-koyu-soluk,#B9C4B4)}' +\n" +
"    '#cerez-bandi button:focus-visible,#cerez-bandi a:focus-visible{outline:3px solid var(--uzerinde-koyu,#F3EEE0);outline-offset:2px}' +\n" +
"    '@media (max-width:600px){#cerez-bandi{font-size:12px;line-height:1.32;padding:6px 16px calc(6px + env(safe-area-inset-bottom,0px))}#cerez-bandi .cb-ic{gap:4px 0}#cerez-bandi p{flex:1 1 100%}#cerez-bandi .cb-dugmeler{width:100%;gap:6px}#cerez-bandi button{flex:1 1 auto;padding:0 8px}}';\n\n";
  V[cK].s = c.slice(0, cs) + yeniStil + c.slice(ce); stats.cerez = 1;

  /* ---------------- HTML ---------------- */
  Object.keys(V).forEach(function (k) {
    var e = V[k]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    var s = e.s, o = s;
    if (s.indexOf('anasayfa.css?v=duzen7') >= 0) { s = s.split('anasayfa.css?v=duzen7').join('anasayfa.css?v=duzen8'); stats.cssVer++; }
    if (s.indexOf('/cerez-bandi.js?v=4') >= 0) { s = s.split('/cerez-bandi.js?v=4').join('/cerez-bandi.js?v=5'); stats.cerezVer++; }
    if (s.indexOf('anasayfa.js?v=tasarim-20261203') >= 0) { s = s.split('anasayfa.js?v=tasarim-20261203').join('anasayfa.js?v=tasarim2-20261203'); stats.jsVer++; }
    if (k === '/borsa.html' || k === '/haller.html') {
      s = s.replace(/<div class="borsa-kart" id="([a-z]+)"><h3>([^<]*)<\/h3>/g, function (_, id, ad) { stats[k === '/borsa.html' ? 'borsaH2' : 'hallerH2']++; return '<div class="borsa-kart" id="' + id + '"><h2>' + ad + '</h2>'; });
      s = s.replace(/<div class="borsa-kart" id="([a-z]+)"><h2>([^<]*)<\/h2>([\s\S]*?)(?=<div class="borsa-kart"|<h2 style="grid-column|\n  <\/div>\n<\/main>)/g, function (m, id, ad, rest) {
        var sira = 0;
        function etiket(ek) { sira++; var x = ad + (ek ? ', ' + ek : '') + (sira > 1 && !ek ? ' ' + sira : '') + ' fiyat tablosu'; return x.replace(/"/g, '&quot;'); }
        var m2 = m.replace(/<summary>([^<]*?)(?: \(\d+\))?<\/summary><div class="tablo-kay">/g, function (_, kat) { stats.tabloBolge++; return '<summary>' + _.slice(9, _.indexOf('</summary>')) + '</summary><div class="tablo-kay" tabindex="0" role="region" aria-label="' + etiket(kat) + '">'; });
        return m2.replace(/<div class="tablo-kay">/g, function () { stats.tabloBolge++; return '<div class="tablo-kay" tabindex="0" role="region" aria-label="' + etiket('') + '">'; });
      });
    }
    if (s !== o) { e.s = s; stats.html++; }
  });
  must(stats.cssVer >= 180 && stats.cerezVer >= 180 && stats.jsVer === 1, 'sürüm sayaçları ' + JSON.stringify(stats));
  must(stats.borsaH2 === 4 && stats.hallerH2 === 3, 'kart başlığı sayısı ' + JSON.stringify(stats));
  must(stats.tabloBolge >= 7, 'tablo bölgesi sayısı ' + JSON.stringify(stats));
  return stats;
}
