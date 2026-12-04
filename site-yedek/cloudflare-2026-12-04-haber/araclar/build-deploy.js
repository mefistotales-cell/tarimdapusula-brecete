const fs=require('fs');
const core=fs.readFileSync(__dirname+'/apply-core.js','utf8');
const Y0=require('./yeni-kayit.js');
const MSG='Haber 4 Aralik: tarim gundemi (narenciye onerisi, ihracat, TMO, dunya) yazisi, ana sayfa, kategori, konu, rss, llms';
const OUTD='/workspace/haber-2026-12-04/deploy';
const EXPECTED_DEP=process.env.EXPECTED_DEP||'1338bf0a-6434-407b-8e0f-18ac82f7b80a';
function gen(DRY){return `async () => {
  const DRY=${DRY}; const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP=${JSON.stringify(EXPECTED_DEP)};
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/deployments\`})).result.deployments[0];
  const applyHaber=(function(){ ${core}
    return applyHaber; })();
  const Y0=${JSON.stringify(Y0)};
  const KORUNAN=["/sitemap.xml","/robots.txt","/haber/haber-haritasi.xml","/haber/yazilar-sitemap.txt","/404.html","/borsa.html","/haller.html","/haber/sablon.js","/haber/anasayfa.js","/haber/anasayfa.css","/haber/reklam.js","/cerez-bandi.js","/arsiv.html"];
  const dep0=await getDep();
  if(dep0.id!==EXPECTED_DEP) return {aborted:'canli dagitim beklenen degil', dep0:dep0.id, EXPECTED_DEP};
  const r=await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/content/v2\`});
  if(typeof r!=='string') return {aborted:'icerik string degil'};
  const bnd=r.slice(2,r.indexOf('\\r\\n')); const parts=r.split('\\r\\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length};
  const p0=parts[0]; const src=p0.slice(p0.indexOf('\\r\\n\\r\\n')+4);
  const a=src.indexOf('var VARLIKLAR = '); const b=src.indexOf('\\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi'};
  let e=src.lastIndexOf('};',b)+1; let V;
  try { V=JSON.parse(src.slice(a+16,e)); }
  catch (err) { try { V=new Function(src.slice(a,b)+'; return VARLIKLAR;')(); } catch (err2) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err), msg2:String(err2)}; } }
  const tail=src.slice(b);
  if(tail.indexOf('export {')<0 || tail.indexOf('Posta')<0 || tail.indexOf('worker_default as default')<0) return {aborted:'Posta export kayboldu (kaynak kuyruk)'};
  const beforeKeys=Object.keys(V); const before={}; for(const k of beforeKeys) before[k]=JSON.stringify(V[k]);
  const korunan0={}; for(const k of KORUNAN) korunan0[k]=V[k] && V[k].s;
  const liveSha=await sha(src);
  const res=applyHaber(V,Y0,'2026-12-04');
  const afterKeys=Object.keys(V);
  const added=afterKeys.filter(k=>!(k in before));
  if(afterKeys.length!==beforeKeys.length+1 || added.length!==1 || added[0]!==res.newKey) return {aborted:'anahtar sayisi beklenmedik', added};
  const diff=afterKeys.filter(k=>k in before && before[k]!==JSON.stringify(V[k])).sort();
  const expected=res.changed.filter(k=>k!==res.newKey).sort();
  if(JSON.stringify(diff)!==JSON.stringify(expected)) return {aborted:'degisen anahtarlar beklenenden farkli',diff,expected};
  for(const k of KORUNAN) if((V[k] && V[k].s)!==korunan0[k]) return {aborted:k+' degisti'};
  const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()].join('|');
  for(const k of diff){ if(!k.endsWith('.html')) continue; if(sig(JSON.parse(before[k]).s)!==sig(V[k].s)) return {aborted:'canonical/robots degisti '+k}; }
  const ic=JSON.parse(V['/haber/icerik.json'].s);
  const ic0=JSON.parse(JSON.parse(before['/haber/icerik.json']).s);
  if(ic.yazilar.length!==ic0.yazilar.length+1) return {aborted:'yazi adedi'};
  if(JSON.stringify(ic.yazilar.slice(1))!==JSON.stringify(ic0.yazilar)) return {aborted:'eski kayitlar degisti'};
  for(const k of Object.keys(ic0)) if(k!=='yazilar' && JSON.stringify(ic[k])!==JSON.stringify(ic0[k])) return {aborted:'icerik anahtari degisti '+k};
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+tail;
  if(out.indexOf("fetch('/api/sorun'")<0 || out.indexOf('functions/api/sorun.js')<0 || out.indexOf('export {')<0 || out.indexOf('Posta')<0) return {aborted:'worker govdesi eksik'};
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, liveMessage:dep0.annotations&&dep0.annotations['workers/message'], created:dep0.created_on, liveSha, outSha, changed:diff, added, adet:res.adet, dk:res.dk, kelime:res.kelime, srcLen:src.length, outLen:out.length, keys:beforeKeys.length};
  if(DRY) return {dry:true,...info};
  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id};
  const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',keep_bindings:['secret_text'],annotations:{'workers/message':${JSON.stringify(MSG)}}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:\`/accounts/\${A}/workers/scripts/\${W}\`,body:form});
  const set=(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/settings\`})).result;
  const d2=await getDep();
  return {ok:put.success, errors:put.errors, bindings:(set.bindings||[]).map(x=>({type:x.type,name:x.name})), compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, newMessage:d2.annotations&&d2.annotations['workers/message'], created:d2.created_on, ...info};
}`;}
fs.mkdirSync(OUTD,{recursive:true});
fs.writeFileSync(OUTD+'/dry.js',gen(true));
fs.writeFileSync(OUTD+'/live.js',gen(false));
if(process.argv[2]==='test'){
  const base=fs.readFileSync(process.argv[3]||'/workspace/site-yedek/cloudflare-2026-12-03-mersin-teslim/once/worker.js','utf8');
  let puts=[];
  global.cloudflare={request:async o=>{
    if(o.path.endsWith('/deployments')) return {result:{deployments:[{id:EXPECTED_DEP,versions:[{version_id:'v'}],created_on:'t'}]}};
    if(o.path.endsWith('/content/v2')) return '--BND\r\nContent-Disposition: form-data; name="worker.js"; filename="worker.js"\r\nContent-Type: application/javascript+module\r\n\r\n'+base+'\r\n--BND--\r\n';
    if(o.method==='PUT'){ puts.push(o.body); return {success:true,errors:[]}; }
    if(o.path.endsWith('/settings')) return {result:{bindings:[{name:'BREVO_API_KEY',type:'secret_text'}],compatibility_date:'2026-11-01'}};
  }};
  (async()=>{
    for(const f of ['dry','live']){
      const fn=eval('('+fs.readFileSync(OUTD+'/'+f+'.js','utf8')+')');
      const res=await fn(); console.log(f,JSON.stringify(res).slice(0,1200));
    }
    if(puts[0]){const w=puts[0].get('worker.js'); const txt=await w.text(); fs.writeFileSync('/tmp/mock-out.js',txt);
    console.log(await puts[0].get('metadata').text());}
  })();
}
