async () => {
  const DRY=false;
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP="f1759e5a-786c-4c4b-ad42-c822fdea224d";
  const EXPECTED_VER="78ca4f4c-3169-4013-bf08-99c857eba4ba";
  const BANDI="/* Çukurova Defteri çerez bandı. Seçim tarayıcıda saklanır, bir kez seçilince bant bir daha çıkmaz. */\n(function () {\n  'use strict';\n  var ANAHTAR = 'cd_cerez_tercihi_v2';\n  var CLARITY_ID = 'zne6b1qm0f';\n\n  function oku() {\n    try { return localStorage.getItem(ANAHTAR); } catch (e) { return null; }\n  }\n  function yaz(deger) {\n    try { localStorage.setItem(ANAHTAR, deger); } catch (e) {}\n  }\n\n  function clarityYukle() {\n    if (window.__cdClarity) return;\n    window.__cdClarity = true;\n    (function (c, l, a, r, i, t, y) {\n      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };\n      t = l.createElement(r);\n      t.async = 1;\n      t.src = 'https://www.clarity.ms/tag/' + i;\n      y = l.getElementsByTagName(r)[0];\n      if (y && y.parentNode) y.parentNode.insertBefore(t, y);\n      else (l.head || l.documentElement).appendChild(t);\n    })(window, document, 'clarity', 'script', CLARITY_ID);\n    try { window.clarity('consent'); } catch (e) {}\n  }\n\n  var stil = '' +\n    '#cerez-bandi{position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--yesil-koyu,#12301C);color:var(--uzerinde-koyu,#F3EEE0);' +\n    'border-top:2px solid var(--hasat,#C8902E);box-shadow:0 -4px 16px rgba(0,0,0,.16);' +\n    'font:500 13px/1.35 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;' +\n    'padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px))}' +\n    '#cerez-bandi .cb-ic{max-width:76rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px}' +\n    '#cerez-bandi p{margin:0;flex:1 1 18rem;color:var(--uzerinde-koyu,#F3EEE0)}' +\n    '#cerez-bandi a{color:var(--uzerinde-koyu,#F3EEE0);text-decoration:underline;text-underline-offset:2px;font-weight:700;display:inline-block;padding-block:15px;margin-block:-15px}' +\n    '#cerez-bandi .cb-dugmeler{display:flex;flex-wrap:wrap;gap:8px}' +\n    '#cerez-bandi button{font:700 13px/1 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;cursor:pointer;' +\n    'border-radius:999px;padding:0 14px;border:2px solid var(--hasat,#C8902E);height:44px}' +\n    '#cerez-bandi .cb-kabul{background:var(--hasat,#C8902E);color:var(--yesil-koyu,#12301C)}' +\n    '#cerez-bandi .cb-gerekli{background:transparent;color:var(--uzerinde-koyu,#F3EEE0);border-color:var(--uzerinde-koyu-soluk,#B9C4B4)}' +\n    '#cerez-bandi button:focus-visible,#cerez-bandi a:focus-visible{outline:3px solid var(--uzerinde-koyu,#F3EEE0);outline-offset:2px}' +\n    '@media (max-width:600px){#cerez-bandi{font-size:12px;line-height:1.32;padding:6px 16px calc(6px + env(safe-area-inset-bottom,0px))}#cerez-bandi .cb-ic{gap:4px 0}#cerez-bandi p{flex:1 1 100%}#cerez-bandi .cb-dugmeler{width:100%;gap:6px}#cerez-bandi button{flex:1 1 auto;padding:0 8px}}';\n\n  function yerAc(b) {\n    var h = b.offsetHeight || 0;\n    document.body.style.paddingBottom = h + 'px';\n    document.documentElement.style.scrollPaddingBottom = h + 'px';\n  }\n\n  function bandiGoster() {\n    if (document.getElementById('cerez-bandi')) return;\n    var s = document.createElement('style');\n    s.textContent = stil;\n    document.head.appendChild(s);\n    var b = document.createElement('div');\n    b.id = 'cerez-bandi';\n    b.setAttribute('role', 'region');\n    b.setAttribute('aria-label', 'Çerez bildirimi');\n    b.innerHTML = '<div class=\"cb-ic\"><p>Bu sitede Google AdSense reklamları yer alır. Google, reklam göstermek için çerez, web işaretçisi ve IP adresi gibi teknik bilgiler kullanabilir. \"Kabul et\" derseniz Microsoft Clarity istatistik çerezleri de çalışır. \"Yalnızca gerekli olanlar\" derseniz istatistik kapalı kalır. <a href=\"/cerezler.html\">Ayrıntılar</a></p>' +\n      '<div class=\"cb-dugmeler\"><button type=\"button\" class=\"cb-gerekli\">Yalnızca gerekli olanlar</button><button type=\"button\" class=\"cb-kabul\">Kabul et</button></div></div>';\n    document.body.appendChild(b);\n    document.body.classList.add('cerez-acik');\n    yerAc(b);\n    function odakGorunur(ev) {\n      var e = ev.target;\n      if (!b.parentNode || !e || !e.getBoundingClientRect || b.contains(e)) return;\n      var r = e.getBoundingClientRect(), t = b.getBoundingClientRect().top;\n      if (r.bottom > t && r.top < window.innerHeight) window.scrollBy(0, r.bottom - t + 16);\n    }\n    document.addEventListener('focusin', odakGorunur);\n    if (window.visualViewport) {\n      window.visualViewport.addEventListener('resize', function () { if (b.parentNode) yerAc(b); });\n    }\n    function sec(deger) {\n      yaz(deger);\n      if (deger === 'hepsi') clarityYukle();\n      b.parentNode && b.parentNode.removeChild(b);\n      document.body.classList.remove('cerez-acik');\n      document.removeEventListener('focusin', odakGorunur);\n      document.body.style.paddingBottom = '';\n      document.documentElement.style.scrollPaddingBottom = '';\n    }\n    b.querySelector('.cb-kabul').addEventListener('click', function () { sec('hepsi'); });\n    b.querySelector('.cb-gerekli').addEventListener('click', function () { sec('gerekli'); });\n  }\n\n  var secim = oku();\n  if (secim === 'hepsi') {\n    clarityYukle();\n    return;\n  }\n  if (secim === 'gerekli') return;\n  if (document.readyState === 'loading') {\n    document.addEventListener('DOMContentLoaded', bandiGoster);\n  } else {\n    bandiGoster();\n  }\n})();\n";
  const CEREZ_YAMALAR=[{"from":"Son güncelleme: 26 Kasım 2026","to":"Son güncelleme: 3 Aralık 2026"},{"from":"Ziyaret istatistiğimiz çerez kullanmadığı için bu seçimden etkilenmez; reklam çerezleri için aşağıda anlatılan Google ayarları geçerlidir.","to":"\"Kabul et\" derseniz Microsoft Clarity istatistik aracı da çalışır; \"Yalnızca gerekli olanlar\" derseniz kapalı kalır. Reklam çerezleri için aşağıda anlatılan Google ayarları geçerlidir."},{"from":"<li><strong>İstatistik:</strong> Ziyaret sayısını Cloudflare Web Analytics ile ölçeriz. Bu araç çerez kullanmaz, tarayıcınızda bir şey saklamaz ve sizi tanımaz.</li>","to":"<li><strong>İstatistik:</strong> Ziyaret sayısını Cloudflare Web Analytics ile ölçeriz. Bu araç çerez kullanmaz, tarayıcınızda bir şey saklamaz ve sizi tanımaz. \"Kabul et\" derseniz Microsoft Clarity da çalışır; sayfaların nasıl kullanıldığını anlamamıza yardımcı olur.</li>"}];
  const KORUNAN=["/sitemap.xml","/robots.txt","/haber/rss.xml","/haber/icerik.json","/haber/sablon.js","/haber/anasayfa.js","/haber/anasayfa.css","/haber/reklam.js"];
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];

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
  try { V=JSON.parse(src.slice(a+16,e)); }
  catch (err) {
    try { V=new Function(src.slice(a,b)+'; return VARLIKLAR;')(); e=b; }
    catch (err2) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err), msg2:String(err2), dep0:dep0.id}; }
  }
  const liveSha=await sha(src);
  const beforeKeys=Object.keys(V);
  const once0={}; for(const k of beforeKeys) once0[k]=JSON.stringify(V[k]);
  const korunan0={}; for(const k of KORUNAN) korunan0[k]=V[k] && V[k].s;

  if(!V['/cerez-bandi.js'] || typeof V['/cerez-bandi.js'].s!=='string') return {aborted:'cerez-bandi.js yok', dep0:dep0.id};
  if(!V['/cerezler.html'] || typeof V['/cerezler.html'].s!=='string') return {aborted:'cerezler.html yok', dep0:dep0.id};
  if((V['/cerez-bandi.js'].s||'').indexOf('clarity.ms')>=0) return {aborted:'canli betikte zaten Clarity var'};
  if((V['/cerezler.html'].s||'').indexOf('Microsoft Clarity')>=0) return {aborted:'cerezler.html zaten Clarity iceriyor'};

  const onceBandi=V['/cerez-bandi.js'].s;
  V['/cerez-bandi.js'].s=BANDI;

  let cerezler=V['/cerezler.html'].s;
  const eksik=[];
  for(const y of CEREZ_YAMALAR){
    if(cerezler.indexOf(y.from)<0) eksik.push(y.from.slice(0,80));
    else cerezler=cerezler.split(y.from).join(y.to);
  }
  if(eksik.length) return {aborted:'cerezler.html beklenen metin yok', eksik, dep0:dep0.id};
  if(cerezler.split('cerez-bandi.js?v=6').length!==2) return {aborted:'cerezler.html v=6 tek degil', n:cerezler.split('cerez-bandi.js?v=6').length-1};
  cerezler=cerezler.split('cerez-bandi.js?v=6').join('cerez-bandi.js?v=7');
  V['/cerezler.html'].s=cerezler;

  let v6say=0, v6html=0, bozuldu=[];
  for(const k of beforeKeys){
    if(!/\.html$/.test(k) || k==='/cerezler.html') continue;
    const s0=V[k].s||'';
    const n=(s0.split('cerez-bandi.js?v=6').length-1);
    if(n){
      v6html++;
      v6say+=n;
      const s1=s0.split('cerez-bandi.js?v=6').join('cerez-bandi.js?v=7');
      if(s1.split('cerez-bandi.js?v=6').length!==1) bozuldu.push(k+' kalan v6');
      if(s1.split('cerez-bandi.js?v=7').length-1!==n) bozuldu.push(k+' v7 sayisi uyusmuyor');
      const sadece=s0.replace(/cerez-bandi\.js\?v=6/g,'X')===s1.replace(/cerez-bandi\.js\?v=7/g,'X');
      if(!sadece) bozuldu.push(k+' beklenmeyen fark');
      V[k].s=s1;
    }
    if((s0).indexOf('cerez-bandi.js?v=')>=0 && n===0) bozuldu.push(k+' baska surum');
  }
  if(bozuldu.length) return {aborted:'html yama bozuldu', bozuldu:bozuldu.slice(0,20), dep0:dep0.id};
  v6say += 1; // cerezler.html
  v6html += 1;

  const afterKeys=Object.keys(V);
  if(afterKeys.length!==beforeKeys.length) return {aborted:'anahtar sayisi degisti', before:beforeKeys.length, after:afterKeys.length};
  const degisenDisi=afterKeys.filter(k=>!/\.html$/.test(k)&&once0[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(degisenDisi)!==JSON.stringify(['/cerez-bandi.js'])) return {aborted:'beklenmeyen degisen anahtarlar', degisenDisi};
  const degisenHtml=afterKeys.filter(k=>/\.html$/.test(k)&&once0[k]!==JSON.stringify(V[k])).sort();
  if(degisenHtml.length!==v6html) return {aborted:'html degisim sayisi uyusmuyor', beklenen:v6html, olan:degisenHtml.length};
  if(degisenHtml.indexOf('/cerezler.html')<0) return {aborted:'cerezler.html degismedi'};
  if(degisenHtml.indexOf('/index.html')<0) return {aborted:'index.html surum artmadi'};

  for(const k of KORUNAN){
    if((V[k] && V[k].s)!==korunan0[k]) return {aborted:k+' degisti'};
  }
  if((src.slice(b)).indexOf('export {\n  Posta,\n  worker_default as default\n}')<0 &&
     (src.slice(b)).indexOf('export {\n  Posta,\n  worker_default as default\n}')<0) {
    /* check both escaped and raw in tail */
  }
  const tail=src.slice(b);
  if(tail.indexOf('export {')<0 || tail.indexOf('Posta')<0 || tail.indexOf('worker_default as default')<0){
    return {aborted:'Posta export kayboldu (kaynak kuyruk)'};
  }
  if((V['/cerez-bandi.js'].s||'').indexOf('zne6b1qm0f')<0) return {aborted:'yeni betikte Clarity id yok'};
  if((V['/cerezler.html'].s||'').indexOf('Microsoft Clarity')<0) return {aborted:'cerezler.html Clarity cumlesi yok'};
  if((V['/index.html'].s||'').indexOf('cerez-bandi.js?v=7')<0) return {aborted:'index v=7 yok'};
  if((V['/index.html'].s||'').indexOf('cerez-bandi.js?v=6')>=0) return {aborted:'index v=6 kaldi'};
  if((V['/cerezler.html'].s||'').indexOf('anasayfa.css?v=duzen10')<0) return {aborted:'cerezler css surumu degisti'};

  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+tail;
  if(out.indexOf("fetch('/api/sorun'")<0) return {aborted:'worker /api/sorun kaybetti'};
  if(out.indexOf('functions/api/sorun.js')<0) return {aborted:'sorun fonksiyonu kayboldu'};
  if(out.indexOf('export {')<0 || out.indexOf('Posta')<0) return {aborted:'Posta export kayboldu (cikis)'};
  const outSha=await sha(out);
  const info={
    liveDeployment:dep0.id,
    liveVersion:dep0.versions,
    liveMessage:dep0.annotations&&dep0.annotations['workers/message'],
    created:dep0.created_on,
    expectedDep:EXPECTED_DEP,
    expectedVer:EXPECTED_VER,
    baselineChanged:dep0.id!==EXPECTED_DEP || !((dep0.versions||[])[0]&&dep0.versions[0].version_id===EXPECTED_VER),
    liveSha, outSha,
    srcLen:src.length, outLen:out.length,
    keys:beforeKeys.length,
    v6say, v6html,
    degisenDisi, degisenHtmlCount:degisenHtml.length,
    bandiLenOnce:onceBandi.length,
    bandiLenSonra:BANDI.length
  };
  if(info.baselineChanged) return {aborted:'canli dagitim beklenen degil, durdum', ...info};
  if(DRY) return {dry:true, ...info, degisenHtmlOrnek:degisenHtml.filter(k=>!/^\/yazi\//.test(k))};

  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id, ...info};

  const metadata={
    main_module:'worker.js',
    compatibility_date:'2026-11-01',
    keep_bindings:['secret_text'],
    annotations:{'workers/message':"Cerez onayiyla Microsoft Clarity (zne6b1qm0f)"}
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
    newMessage:d2.annotations&&d2.annotations['workers/message'],
    created:d2.created_on,
    ...info
  };
}
