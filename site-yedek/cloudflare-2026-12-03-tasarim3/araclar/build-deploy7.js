const fs = require('fs');
const path = require('path');
const dir = __dirname;
let core = require('fs').readFileSync(path.join(dir,'core7.gen.js'),'utf8');
if (!core.includes('function applyToParsed7')) throw new Error('core missing applyToParsed7');
if (core.includes('require(') || core.includes('module.exports') || core.includes('process.argv')) {
  throw new Error('core still has node-only bits');
}

const MSG = 'Tasarim 4: arsiv ay-gun katlama, /haberler/ 301, hava kutusu CLS ve 13px';

function gen(DRY) {
  const head = `async () => {
  const DRY=${DRY};
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP='76e2111b-98e0-4243-982e-110c8a3e3b7f';
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/deployments\`})).result.deployments[0];
  const applyToParsed7=(function(){
`;
  const tail = `
    return applyToParsed7;
  })();

  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/content/v2\`});
  if(typeof r!=='string') return {aborted:'icerik string degil', dep0:dep0.id};
  const bnd=r.slice(2,r.indexOf('\\r\\n'));
  const parts=r.split('\\r\\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length, dep0:dep0.id};
  const p0=parts[0];
  const src=p0.slice(p0.indexOf('\\r\\n\\r\\n')+4);
  const a=src.indexOf('var VARLIKLAR = ');
  const b=src.indexOf('\\n// functions/api/sorun.js');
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
  let tailNew=src.slice(b); try { const rr=applyToParsed7(V,tailNew); stats=rr.stats; tailNew=rr.tail; }
  catch (err) { return {aborted:'yama uygulanamadi', msg:String(err&&err.message||err), dep0:dep0.id, liveSha, newsPresent, halKeys}; }

  const afterKeys=Object.keys(V);
  const degisenDisi=afterKeys.filter(k=>!/\.html$/.test(k)&&once0[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(degisenDisi)!==JSON.stringify(['/haber/arsiv.js','/haber/hava.css'])) return {aborted:'beklenmeyen degisen anahtarlar', degisenDisi};
  const degisenHtml=afterKeys.filter(k=>/\.html$/.test(k)&&once0[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(degisenHtml)!==JSON.stringify(['/arsiv.html','/index.html'])) return {aborted:'beklenmeyen degisen html', degisenHtml};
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
    annotations:{'workers/message':${JSON.stringify(MSG)}}
  };
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:\`/accounts/\${A}/workers/scripts/\${W}\`,body:form});
  const set=(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/settings\`})).result;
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
}`;
  return head + core + tail;
}

const outDir = path.join(dir, '..', 'deploy');
fs.mkdirSync(outDir, {recursive:true});
fs.writeFileSync(path.join(outDir, 'dry7.js'), gen(true));
fs.writeFileSync(path.join(outDir, 'live7.js'), gen(false));
console.log(JSON.stringify({
  coreLen: core.length,
  dry: fs.statSync(path.join(outDir,'dry7.js')).size,
  live: fs.statSync(path.join(outDir,'live7.js')).size
}, null, 2));
