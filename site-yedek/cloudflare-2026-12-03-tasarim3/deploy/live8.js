async () => {
  const DRY=false;
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP='fe2f163e-d910-4c75-b353-2b0c99cec360';
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
  const applyToParsed8=(function(){
/* Tasarım 4b (3 Aralık 2026): mobil hava kaynak satırı tek satıra (kesmeli) geri alındı, soğuk yüklemede CLS regresyonu düzeltildi. */
function applyToParsed8(V, tail) {
  var F = {"havaCssEski":"/* Kenardaki hava kutusu: masaüstünde manşetin sağ sütunu, telefonda üstte üç şehirlik şerit. */\n.hava{font-family:var(--f-arayuz);min-width:0}\n.hava-bas{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0.15rem 0.5rem;margin:0 0 0.4rem}\n.hava-bas h2{font-size:0.75rem;letter-spacing:0.08em;text-transform:uppercase;font-family:var(--f-arayuz);font-weight:700;margin:0}\n.hava-guncel{font:500 0.75rem/1.3 var(--f-arayuz);color:var(--soluk);margin:0}\n.hava-izgara{display:grid;gap:0.35rem}\n.hava-yedek{font:500 0.8125rem/1.4 var(--f-arayuz);color:var(--soluk);margin:0;grid-column:1/-1}\n.hava-yedek a{color:var(--yesil);font-weight:700}\n.hava-kart{display:grid;grid-template-columns:2rem minmax(0,1fr) auto;column-gap:0.45rem;align-items:center;min-width:0;text-decoration:none;color:inherit}\n.hava-ikon{width:2rem;height:2rem;flex:none;display:block}\n.hava-ad{font:700 0.9375rem/1.15 var(--f-arayuz);margin:0}\n.hava-aralik{font:500 0.8125rem/1.2 var(--f-arayuz);color:var(--soluk);font-variant-numeric:tabular-nums;margin:0.1rem 0 0}\n.hava-sic{font:700 1.35rem/1 var(--f-baslik);font-variant-numeric:tabular-nums;justify-self:end}\n/* ipucu artik .hava-uyari */\n.hava-uyari, .hava-ipucu{grid-column:2/-1;border-left:3px solid var(--kiremit);padding:0 0 0 0.4rem;margin:0.15rem 0 0;font:600 0.8125rem/1.3 var(--f-arayuz)}\n.hava-uyari,.hava-gunler,.hava-yedek{grid-column:1/-1}\n.hava-gunler{display:flex;flex-wrap:wrap;gap:0.35rem 0.6rem;margin:0.45rem 0 0;padding:0.4rem 0 0;border-top:1px solid var(--cizgi);list-style:none}\n.hava-gunler li{display:flex;align-items:center;gap:0.2rem;font:500 0.8125rem/1 var(--f-arayuz);color:var(--soluk);font-variant-numeric:tabular-nums}\n.hava-gunler .hava-ikon{width:1.15rem;height:1.15rem}\n.hava-kaynak{font:500 0.8125rem/1.4 var(--f-arayuz);color:var(--soluk);margin:0.45rem 0 0}\n.hava-kaynak a{color:var(--yesil);font-weight:600}\n\n/* Telefonda ve dar ekranda: manşetin üstünde tek şerit, yaklaşık 80–120 piksel. */\n@media (max-width:1099px){\n  .manset-izgara>.hava{order:-1;grid-column:1/-1;border-top:0;border-bottom:1px solid var(--cizgi);padding:0 0 0.55rem;margin:0 0 0.7rem}\n  .hava-izgara{grid-template-columns:repeat(3,minmax(0,1fr));gap:0.35rem 0.5rem;align-items:start}\n  .hava-kart{grid-template-columns:1.7rem minmax(0,1fr);column-gap:0.3rem;row-gap:0;align-items:start}\n  .hava-ikon{width:1.7rem;height:1.7rem;grid-row:1/span 3}\n  .hava-metin{display:contents}\n  .hava-sic{justify-self:start;font-size:1.15rem;grid-column:2;grid-row:1}\n  .hava-ad{grid-column:2;grid-row:2;font-size:0.8125rem;font-weight:600;margin:0}\n  .hava-aralik{grid-column:2;grid-row:3;margin:0;font-size:0.8125rem}\n  /* ipucu artik .hava-uyari */\n.hava-uyari, .hava-ipucu{grid-column:1/-1;margin-top:0.2rem}\n  .hava-gunler{display:none}\n  .hava-bas{margin-bottom:0.2rem}\n  .hava-kaynak{margin-top:0.25rem}\n}\n\n/* Masaüstünde manşetin sağ sütunu, ilk bakışta görünür. */\n@media (min-width:1100px){\n  .manset-izgara:has(>.hava){grid-template-columns:minmax(0,1.5fr) minmax(14rem,.8fr) 15rem}\n  .manset-izgara>.hava{grid-column:3;grid-row:1;border-left:1px solid var(--cizgi);padding:0 0 0 var(--b5);align-self:start}\n  .manset-izgara:has(>.hava)>.manset-yan{padding-left:var(--b5)}\n  .hava-kart+.hava-kart{border-top:1px solid var(--cizgi);padding-top:0.45rem;margin-top:0.15rem}\n}\n\n@media (prefers-reduced-motion:no-preference){\n  .hava-ikon{transition:transform 180ms ease}\n}\n\n/* Yerleşim kaymasını önlemek için veri gelmeden önce yer ayrılır (3 Aralık 2026). */\n.hava-izgara{min-height:15rem}\n@media (max-width:1099px){.hava-izgara{min-height:4.75rem}}\n","havaCssYeni":"/* Kenardaki hava kutusu: masaüstünde manşetin sağ sütunu, telefonda üstte üç şehirlik şerit. */\n.hava{font-family:var(--f-arayuz);min-width:0}\n.hava-bas{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0.15rem 0.5rem;margin:0 0 0.4rem}\n.hava-bas h2{font-size:0.75rem;letter-spacing:0.08em;text-transform:uppercase;font-family:var(--f-arayuz);font-weight:700;margin:0}\n.hava-guncel{font:500 0.75rem/1.3 var(--f-arayuz);color:var(--soluk);margin:0}\n.hava-izgara{display:grid;gap:0.35rem}\n.hava-yedek{font:500 0.8125rem/1.4 var(--f-arayuz);color:var(--soluk);margin:0;grid-column:1/-1}\n.hava-yedek a{color:var(--yesil);font-weight:700}\n.hava-kart{display:grid;grid-template-columns:2rem minmax(0,1fr) auto;column-gap:0.45rem;align-items:center;min-width:0;text-decoration:none;color:inherit}\n.hava-ikon{width:2rem;height:2rem;flex:none;display:block}\n.hava-ad{font:700 0.9375rem/1.15 var(--f-arayuz);margin:0}\n.hava-aralik{font:500 0.8125rem/1.2 var(--f-arayuz);color:var(--soluk);font-variant-numeric:tabular-nums;margin:0.1rem 0 0}\n.hava-sic{font:700 1.35rem/1 var(--f-baslik);font-variant-numeric:tabular-nums;justify-self:end}\n/* ipucu artik .hava-uyari */\n.hava-uyari, .hava-ipucu{grid-column:2/-1;border-left:3px solid var(--kiremit);padding:0 0 0 0.4rem;margin:0.15rem 0 0;font:600 0.8125rem/1.3 var(--f-arayuz)}\n.hava-uyari,.hava-gunler,.hava-yedek{grid-column:1/-1}\n.hava-gunler{display:flex;flex-wrap:wrap;gap:0.35rem 0.6rem;margin:0.45rem 0 0;padding:0.4rem 0 0;border-top:1px solid var(--cizgi);list-style:none}\n.hava-gunler li{display:flex;align-items:center;gap:0.2rem;font:500 0.8125rem/1 var(--f-arayuz);color:var(--soluk);font-variant-numeric:tabular-nums}\n.hava-gunler .hava-ikon{width:1.15rem;height:1.15rem}\n.hava-kaynak{font:500 0.8125rem/1.4 var(--f-arayuz);color:var(--soluk);margin:0.45rem 0 0}\n.hava-kaynak a{color:var(--yesil);font-weight:600}\n\n/* Telefonda ve dar ekranda: manşetin üstünde tek şerit, yaklaşık 80–120 piksel. */\n@media (max-width:1099px){\n  .manset-izgara>.hava{order:-1;grid-column:1/-1;border-top:0;border-bottom:1px solid var(--cizgi);padding:0 0 0.55rem;margin:0 0 0.7rem}\n  .hava-izgara{grid-template-columns:repeat(3,minmax(0,1fr));gap:0.35rem 0.5rem;align-items:start}\n  .hava-kart{grid-template-columns:1.7rem minmax(0,1fr);column-gap:0.3rem;row-gap:0;align-items:start}\n  .hava-ikon{width:1.7rem;height:1.7rem;grid-row:1/span 3}\n  .hava-metin{display:contents}\n  .hava-sic{justify-self:start;font-size:1.15rem;grid-column:2;grid-row:1}\n  .hava-ad{grid-column:2;grid-row:2;font-size:0.8125rem;font-weight:600;margin:0}\n  .hava-aralik{grid-column:2;grid-row:3;margin:0;font-size:0.8125rem}\n  /* ipucu artik .hava-uyari */\n.hava-uyari, .hava-ipucu{grid-column:1/-1;margin-top:0.2rem}\n  .hava-gunler{display:none}\n  .hava-bas{margin-bottom:0.2rem}\n  .hava-kaynak{margin-top:0.25rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n}\n\n/* Masaüstünde manşetin sağ sütunu, ilk bakışta görünür. */\n@media (min-width:1100px){\n  .manset-izgara:has(>.hava){grid-template-columns:minmax(0,1.5fr) minmax(14rem,.8fr) 15rem}\n  .manset-izgara>.hava{grid-column:3;grid-row:1;border-left:1px solid var(--cizgi);padding:0 0 0 var(--b5);align-self:start}\n  .manset-izgara:has(>.hava)>.manset-yan{padding-left:var(--b5)}\n  .hava-kart+.hava-kart{border-top:1px solid var(--cizgi);padding-top:0.45rem;margin-top:0.15rem}\n}\n\n@media (prefers-reduced-motion:no-preference){\n  .hava-ikon{transition:transform 180ms ease}\n}\n\n.hava-izgara{min-height:15rem}\n@media (max-width:1099px){.hava-izgara{min-height:4.75rem}}\n"};
  function must(c, m) { if (!c) throw new Error('ÖNKOŞUL: ' + m); }
  must(V['/haber/hava.css'] && V['/haber/hava.css'].s === F.havaCssEski, 'hava.css canlıda beklenen sürümde değil');
  V['/haber/hava.css'].s = F.havaCssYeni;
  var n = 0;
  Object.keys(V).forEach(function (p) {
    var e = V[p]; if (!e || typeof e.s !== 'string' || !/text\/html/.test(e.t || '')) return;
    if (e.s.indexOf('hava.css?v=3') >= 0) { e.s = e.s.split('hava.css?v=3').join('hava.css?v=4'); n++; }
  });
  must(n >= 1, 'hava.css?v=3 bulunamadı');
  return { stats: { havaCss: 1, ver: n }, tail: tail };
}

    return applyToParsed8;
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
  let tailNew=src.slice(b); try { const rr=applyToParsed8(V,tailNew); stats=rr.stats; tailNew=rr.tail; }
  catch (err) { return {aborted:'yama uygulanamadi', msg:String(err&&err.message||err), dep0:dep0.id, liveSha, newsPresent, halKeys}; }

  const afterKeys=Object.keys(V);
  const degisenDisi=afterKeys.filter(k=>!/.html$/.test(k)&&once0[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(degisenDisi)!==JSON.stringify(['/haber/hava.css'])) return {aborted:'beklenmeyen degisen anahtarlar', degisenDisi};
  const degisenHtml=afterKeys.filter(k=>/.html$/.test(k)&&once0[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(degisenHtml)!==JSON.stringify(['/index.html'])) return {aborted:'beklenmeyen degisen html', degisenHtml};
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

  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+tailNew;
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
    liveSha, outSha, stats, degisenDisi, degisenHtml,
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
    annotations:{'workers/message':"Tasarim 4b: hava kaynak satiri CLS duzeltmesi"}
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