const fs=require('fs');
const core=fs.readFileSync(__dirname+'/apply-core.js','utf8');
const Y0=require('./yeni-kayit.js');
const MSG='Haber 3 Aralik: tarim ve hayvancilik gundemi (Turkiye ve dunya) yazisi, ana sayfa, kategori, konu, rss, llms';
function gen(DRY){return `async () => {
  const DRY=${DRY}; const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/deployments\`})).result.deployments[0];
  const applyHaber=(function(){ ${core}
    return applyHaber; })();
  const Y0=${JSON.stringify(Y0)};
  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/content/v2\`});
  if(typeof r!=='string') return {aborted:'icerik string degil'};
  const bnd=r.slice(2,r.indexOf('\\r\\n')); const parts=r.split('\\r\\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length};
  const p0=parts[0]; const src=p0.slice(p0.indexOf('\\r\\n\\r\\n')+4);
  const a=src.indexOf('var VARLIKLAR = '); const b=src.indexOf('\\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi'};
  const e=src.lastIndexOf('};',b)+1;
  const V=JSON.parse(src.slice(a+16,e));
  if(src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';\\n'+src.slice(b)!==src) return {aborted:'roundtrip tutmuyor'};
  const before={}; for(const k of Object.keys(V)) before[k]=JSON.stringify(V[k]);
  const liveSha=await sha(src);
  const res=applyHaber(V,Y0,'2026-12-03');
  const diff=Object.keys(V).filter(k=>before[k]!==JSON.stringify(V[k])||false).sort();
  const added=Object.keys(V).filter(k=>!(k in before));
  const expected=res.changed.slice().sort();
  const all=[...new Set([...diff])].sort();
  if(JSON.stringify(all)!==JSON.stringify(expected)) return {aborted:'degisen anahtarlar beklenenden farkli',all,expected};
  for(const k of ['/sitemap.xml','/robots.txt','/haber/haber-haritasi.xml','/haber/yazilar-sitemap.txt','/404.html']) if(all.includes(k)) return {aborted:'yasak anahtar '+k};
  const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()].join('|');
  for(const k of all){ if(k===res.newKey||!k.endsWith('.html')) continue; if(sig(JSON.parse(before[k]).s)!==sig(V[k].s)) return {aborted:'canonical/robots degisti '+k}; }
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';\\n'+src.slice(b);
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, created:dep0.created_on, liveSha, outSha, changed:all, added, adet:res.adet, dk:res.dk, kelime:res.kelime, srcLen:src.length, outLen:out.length};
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
  return {ok:put.success, errors:put.errors, bindings:set.bindings, newDeployment:d2.id, newVersions:d2.versions, created:d2.created_on, ...info};
}`;}
fs.mkdirSync('/workspace/haber-2026-12-03/deploy',{recursive:true});
fs.writeFileSync('/workspace/haber-2026-12-03/deploy/dry.js',gen(true));
fs.writeFileSync('/workspace/haber-2026-12-03/deploy/live.js',gen(false));
// yerel deneme: sahte cloudflare
if(process.argv[2]==='test'){
  const base=fs.readFileSync('/workspace/site-yedek/cloudflare-2026-12-03-bugday-baslik/cukurovadefteri/worker.sonra.js','utf8');
  let puts=[];
  global.cloudflare={request:async o=>{
    if(o.path.endsWith('/deployments')) return {result:{deployments:[{id:'X',versions:[{version_id:'v'}],created_on:'t'}]}};
    if(o.path.endsWith('/content/v2')) return '--BND\r\nContent-Disposition: form-data; name="worker.js"; filename="worker.js"\r\nContent-Type: application/javascript+module\r\n\r\n'+base+'\r\n--BND--\r\n';
    if(o.method==='PUT'){ puts.push(o.body); return {success:true,errors:[]}; }
    if(o.path.endsWith('/settings')) return {result:{bindings:[{name:'BREVO_API_KEY',type:'secret_text'}]}};
  }};
  (async()=>{
    for(const f of ['dry','live']){
      const fn=eval('('+fs.readFileSync('/workspace/haber-2026-12-03/deploy/'+f+'.js','utf8')+')');
      const res=await fn(); console.log(f,JSON.stringify(res).slice(0,900));
    }
    const w=puts[0].get('worker.js'); const txt=await w.text(); fs.writeFileSync('/tmp/mock-out.js',txt);
    console.log(puts[0].get('metadata') && await puts[0].get('metadata').text());
  })();
}
