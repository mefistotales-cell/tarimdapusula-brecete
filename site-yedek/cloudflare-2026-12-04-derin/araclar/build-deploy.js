const fs=require('fs');
const path=require('path');
const core=fs.readFileSync(path.join(__dirname,'apply-multi.js'),'utf8');
const kayitlar=JSON.parse(fs.readFileSync(path.join(__dirname,'kayitlar.json'),'utf8'));
const MSG='Haber 4 Aralik: dort derin yazi (Meclis narenciye, TIM yas meyve, Rusya bugday, FAO gubre) ve sitemap';
const OUTD='/workspace/haber-2026-12-04-derin/deploy';
const EXPECTED_DEP=process.env.EXPECTED_DEP||'1136c6a3-f7c4-4d51-ad6d-e54bf50f9bfd';
const AGENDA='2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat';
function gen(DRY){return `async () => {
  const DRY=${DRY}; const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP=${JSON.stringify(EXPECTED_DEP)};
  const AGENDA=${JSON.stringify(AGENDA)};
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/deployments\`})).result.deployments[0];
  const applyCoklu=(function(){ ${core}
    return applyCoklu; })();
  const kayitlar=${JSON.stringify(kayitlar)};
  const KORUNAN=["/robots.txt","/haber/haber-haritasi.xml","/404.html","/borsa.html","/haller.html","/haber/sablon.js","/haber/anasayfa.js","/haber/anasayfa.css","/haber/reklam.js","/cerez-bandi.js","/arsiv.html"];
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
  catch (err) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err)}; }
  const tail=src.slice(b);
  if(tail.indexOf('export {')<0 || tail.indexOf('Posta')<0 || tail.indexOf('worker_default as default')<0) return {aborted:'Posta export kayboldu (kaynak kuyruk)'};
  const beforeKeys=Object.keys(V); const before={}; for(const k of beforeKeys) before[k]=JSON.stringify(V[k]);
  const korunan0={}; for(const k of KORUNAN) korunan0[k]=V[k] && V[k].s;
  const ic0=JSON.parse(V['/haber/icerik.json'].s);
  const liveSha=await sha(src);
  let res;
  try { res=applyCoklu(V,kayitlar,'2026-12-04'); }
  catch (err) { return {aborted:'uygulama hatasi', msg:String(err && err.stack || err)}; }
  const afterKeys=Object.keys(V);
  const added=afterKeys.filter(k=>!(k in before)).sort();
  const expectedAdded=res.added.slice().sort();
  if(JSON.stringify(added)!==JSON.stringify(expectedAdded) || added.length!==4) return {aborted:'eklenen anahtarlar beklenmedik', added, expectedAdded};
  const diff=afterKeys.filter(k=>k in before && before[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(diff)!==JSON.stringify(res.changed)) return {aborted:'degisen anahtarlar beklenenden farkli',diff, expected:res.changed};
  for(const k of KORUNAN) if((V[k] && V[k].s)!==korunan0[k]) return {aborted:k+' degisti'};
  const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()].join('|');
  for(const k of diff){ if(!k.endsWith('.html')) continue; if(k==='/index.html') continue; if(!(k in before)) continue; if(sig(JSON.parse(before[k]).s)!==sig(V[k].s)) return {aborted:'canonical/robots degisti '+k}; }
  const ic=JSON.parse(V['/haber/icerik.json'].s);
  if(ic.yazilar.length!==ic0.yazilar.length+4) return {aborted:'yazi adedi'};
  if(ic.yazilar[0].id!==AGENDA) return {aborted:'gundem basta degil'};
  if(JSON.stringify(ic.yazilar.slice(5))!==JSON.stringify(ic0.yazilar.slice(1))) return {aborted:'eski kayitlar degisti'};
  for(const k of Object.keys(ic0)) if(k!=='yazilar' && JSON.stringify(ic[k])!==JSON.stringify(ic0[k])) return {aborted:'icerik anahtari degisti '+k};
  const sm=V['/sitemap.xml'].s;
  if((sm.match(/<url>/g)||[]).length!==((JSON.parse(before['/sitemap.xml']).s.match(/<url>/g)||[]).length+4)) return {aborted:'sitemap url sayisi'};
  if(!sm.includes('2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi')) return {aborted:'3 Aralik sitemap kayboldu'};
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+tail;
  if(out.indexOf("fetch('/api/sorun'")<0 || out.indexOf('functions/api/sorun.js')<0 || out.indexOf('export {')<0 || out.indexOf('Posta')<0) return {aborted:'worker govdesi eksik'};
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, liveMessage:dep0.annotations&&dep0.annotations['workers/message'], created:dep0.created_on, liveSha, outSha, changed:diff, added, adet:res.adet, kelime:res.kelime, ids:res.ids, srcLen:src.length, outLen:out.length, keys:beforeKeys.length};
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
console.log('wrote', OUTD+'/dry.js', fs.statSync(OUTD+'/dry.js').size);
