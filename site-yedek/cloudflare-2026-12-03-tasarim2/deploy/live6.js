async () => {
  const DRY=false;
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP='b4149dd0-460d-4e60-8ade-1fb92d09c0b8';
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
  const applyToParsed6=(function(){
/* Tasarım 3 (3 Aralık 2026, 14:50): hal fiyatları sıkı görünüm. CSS metni /workspace/fiyatlar/build/sablon.js (HAL_CSS) içinden gelir. */
function applyToParsed6(V) {
  var HAL_CSS = "/* ===== Tasarım 3 (3 Aralık 2026): hal fiyatları sıkı görünüm ===== */\n.oku-sadece { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n.hal-tek:has(> .hal-kart), #hal-tablolar:has(> .hal-kart) { grid-template-columns: minmax(0, 1fr); gap: var(--b6); align-items: start; }\n@media (min-width: 1000px) { .hal-tek:has(> .hal-kart), #hal-tablolar:has(> .hal-kart) { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--b6) var(--b5); } }\n.hal-kart h2, .hal-kart h3 { font-size: 1.3rem; line-height: 1.15; }\n.hal-kart .hal-ozet { font-size: 0.8125rem; line-height: 1.35; margin-top: var(--b1); }\n.hal-kart table.kisa { margin-top: var(--b2); font: 500 0.8125rem/1.25 var(--f-arayuz); font-variant-numeric: tabular-nums; }\n.hal-kart table.kisa th { padding: 0 0 0.3rem; font-size: 0.75rem; }\n.hal-kart table.kisa td { padding: 0.24rem 0; }\n.hal-kart table.kisa th + th, .hal-kart table.kisa td + td { padding-left: var(--b2); }\n.hal-kart table.kisa tr.grup th { padding: 0.55rem 0 0.15rem; }\n.hal-kart table.kisa .sayi { white-space: nowrap; text-align: right; }\n.hal-kart table.kisa td:first-child { overflow-wrap: anywhere; }\n.hal-kart details.hal-rest { margin: var(--b3) 0 0; border-top: 1px solid var(--cizgi); }\n.hal-kart details.hal-rest > summary { font: 700 0.875rem var(--f-arayuz); padding-block: 13px; }\n.hal-rest .tablo-kay { max-height: 26rem; overflow: auto; overscroll-behavior: contain; }\n.hal-rest thead th { position: sticky; top: 0; z-index: 1; background: var(--kagit); }\n.hal-kart .borsa-kaynak { font-size: 0.75rem; line-height: 1.4; margin-top: var(--b3); }\n.hal-kart .yok-not { font-size: 0.8125rem; line-height: 1.4; margin-top: var(--b2); }\n@media (max-width: 640px) { .hal-kart table.kisa { font-size: 0.84375rem; } .borsa-kart.hal-kart { overflow-x: visible; } }\n/* ===== /Tasarım 3 ===== */";
  var stats = { css: 0, js: 0, haller: 0, cssVer: 0, jsVer: 0, html: 0 };
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  function once(s, a, b, w) { var i = s.indexOf(a); must(i >= 0 && s.indexOf(a, i + 1) < 0, w); return s.slice(0, i) + b + s.slice(i + a.length); }

  var ck = '/haber/anasayfa.css';
  var css = V[ck].s;
  must(css.indexOf('Tasarım 3 (3 Aralık') < 0, 'css zaten yamalı');
  V[ck].s = css.replace(/\s*$/, '\n') + '\n' + HAL_CSS + '\n'; stats.css = 1;

  var jk = '/haber/anasayfa.js';
  var js = V[jk].s;
  must(js.indexOf('hal-kart') < 0, 'js zaten yamalı');
  js = once(js, "if (hl && $('hal-tablolar')) {", "if (hl && $('hal-tablolar') && !$('hal-tablolar').querySelector('.hal-kart')) {", 'hal çizici koruması');
  js = once(js, "[].slice.call(document.querySelectorAll('#borsa-tablolar .borsa-kart, #hal-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 6, 'Tüm satırları göster'); });",
    "[].slice.call(document.querySelectorAll('#borsa-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 6, 'Tüm satırları göster'); });\n    [].slice.call(document.querySelectorAll('#hal-tablolar .borsa-kart')).forEach(function (k) { tabloSinirla(k, 4, 'Tüm satırları göster'); });", 'tablo sınırı');
  V[jk].s = js; stats.js = 1;

  var hk = '/haller.html';
  must(V[hk] && V[hk].s, 'haller yok');
  var hs = V[hk].s;
  var eski = '.hal-tek{grid-template-columns:1fr!important}';
  must(hs.split(eski).length === 2, 'haller STIL kalıbı');
  V[hk].s = hs.replace(eski, ''); stats.haller = 1;

  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    var s = e.s, o = s;
    if (s.indexOf('anasayfa.css?v=duzen9') >= 0) { s = s.split('anasayfa.css?v=duzen9').join('anasayfa.css?v=duzen10'); stats.cssVer++; }
    if (s.indexOf('anasayfa.js?v=tasarim2-20261203') >= 0) { s = s.split('anasayfa.js?v=tasarim2-20261203').join('anasayfa.js?v=tasarim3-20261203'); stats.jsVer++; }
    if (s !== o) { e.s = s; stats.html++; }
  });
  must(stats.cssVer >= 180 && stats.jsVer === 1, 'sürüm sayaçları ' + JSON.stringify(stats));
  return stats;
}

    return applyToParsed6;
  })();

  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/content/v2`});
  if(typeof r!=='string') return {aborted:'icerik string degil', dep0:dep0.id};
  const bnd=r.slice(2,r.indexOf('\r\n'));
  const parts=r.split('\r\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length, dep0:dep0.id};
  const p0=parts[0];
  const src=p0.slice(p0.indexOf('\r\n\r\n')+4);
  const a=src.indexOf('var VARLIKLAR = ');
  const b=src.indexOf('\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi', dep0:dep0.id};
  let e=src.lastIndexOf('};',b)+1;
  let V;
  try {
    V=JSON.parse(src.slice(a+16,e));
  } catch (err) {
    try {
      const decl=src.slice(a,b);
      V=new Function(decl+'; return VARLIKLAR;')();
      e=b; // Function path: keep original slice end at comment
    } catch (err2) {
      return {aborted:'VARLIKLAR parse edilemedi', msg:String(err), msg2:String(err2), dep0:dep0.id};
    }
  }
  const liveSha=await sha(src);
  const beforeKeys=Object.keys(V);
  const once0={}; for(const k of beforeKeys) once0[k]=JSON.stringify(V[k]);
  const sitemap0=V['/sitemap.xml']&&V['/sitemap.xml'].s;
  const robots0=V['/robots.txt']&&V['/robots.txt'].s;
  const rss0=V['/haber/rss.xml']&&V['/haber/rss.xml'].s;
  const icerik0=V['/haber/icerik.json']&&V['/haber/icerik.json'].s;
  const newsKey='/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html';
  const newsPresent=!!V[newsKey];
  const halKeys=beforeKeys.filter(k=>k.indexOf('/hal/')===0);

  let stats;
  try { stats=applyToParsed6(V); }
  catch (err) { return {aborted:'yama uygulanamadi', msg:String(err&&err.message||err), dep0:dep0.id, liveSha, newsPresent, halKeys}; }

  const afterKeys=Object.keys(V);
  const degisenDisi=afterKeys.filter(k=>!/.html$/.test(k)&&once0[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(degisenDisi)!==JSON.stringify(['/haber/anasayfa.css','/haber/anasayfa.js'])) return {aborted:'beklenmeyen degisen anahtarlar', degisenDisi};
  if(afterKeys.length!==beforeKeys.length) return {aborted:'anahtar sayisi degisti', before:beforeKeys.length, after:afterKeys.length};
  if(V['/sitemap.xml'].s!==sitemap0) return {aborted:'sitemap degisti'};
  if(V['/robots.txt'].s!==robots0) return {aborted:'robots degisti'};
  if(V['/haber/rss.xml'].s!==rss0) return {aborted:'rss degisti'};
  if(V['/haber/icerik.json'].s!==icerik0) return {aborted:'icerik.json degisti'};
  if(!V[newsKey]) return {aborted:'yeni haber yazisi kayboldu'};
  if(afterKeys.some(k=>k.indexOf('/hal/')===0) && halKeys.length===0) return {aborted:'hal sayfasi geri geldi'};
  if((V['/index.html'].s||'').indexOf('class="atla"')<0) return {aborted:'atla yok'};
  if(!V['/borsa.html']||!V['/haller.html']) return {aborted:'fiyat sayfalari yok'};
  
  if((V['/haber/anasayfa.js'].s||'').indexOf("fetch('/api/sorun'")<0) return {aborted:'form yolu kayboldu'};

  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+src.slice(b);
  if(out.indexOf("fetch('/api/sorun'")<0) return {aborted:'worker /api/sorun kaybetti'};
  if(out.indexOf('functions/api/sorun.js')<0) return {aborted:'sorun fonksiyonu kayboldu'};
  const outSha=await sha(out);
  const info={
    liveDeployment:dep0.id,
    liveVersion:dep0.versions,
    liveMessage:dep0.annotations&&dep0.annotations['workers/message'],
    created:dep0.created_on,
    expectedDep:EXPECTED_DEP,
    baselineChanged:dep0.id!==EXPECTED_DEP,
    liveSha, outSha, stats, degisenDisi,
    srcLen:src.length, outLen:out.length,
    newsPresent, halCount:halKeys.length,
    keys:beforeKeys.length
  };
  if(DRY) return {dry:true, ...info};

  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id, ...info};

  const metadata={
    main_module:'worker.js',
    compatibility_date:'2026-11-01',
    keep_bindings:['secret_text'],
    annotations:{'workers/message':"Tasarim 3: hal fiyatlari sik gorunum (CSS+JS, ilk 8 urun)"}
  };
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  return {
    ok:put.success,
    errors:put.errors,
    bindings:(set.bindings||[]).map(b=>({type:b.type,name:b.name})),
    compatibility_date:set.compatibility_date,
    newDeployment:d2.id,
    newVersions:d2.versions,
    newCreated:d2.created_on,
    ...info
  };
}