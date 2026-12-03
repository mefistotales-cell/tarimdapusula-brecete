async () => {
  const DRY=false;
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];

  const oldPad = '/* Çerez bandı ölçüsü JS ile yazılır; burası JS öncesi yedek boşluk. */\nbody { padding-bottom: 5.5rem; }\n@media (max-width: 640px) { body { padding-bottom: 7.5rem; } }\nhtml.js body.cerez-acik { }';
  const newPad = '/* Çerez bandı yüksekliği JS ile yazılır; kabul edilince yalnızca güvenli alan kalır. */\nbody { padding-bottom: env(safe-area-inset-bottom, 0px); }';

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
  const e=src.lastIndexOf('};',b)+1;
  let V;
  try { V=JSON.parse(src.slice(a+16,e)); }
  catch(err){ return {aborted:'parse', msg:String(err), dep0:dep0.id}; }
  const liveSha=await sha(src);
  const css=V['/haber/anasayfa.css'] && V['/haber/anasayfa.css'].s;
  if(!css) return {aborted:'css yok', dep0:dep0.id};
  const alreadyAtla=css.indexOf('.atla{')>=0;
  const hasOld=css.indexOf(oldPad)>=0;
  const hasNew=css.indexOf('env(safe-area-inset-bottom, 0px)')>=0;
  const info={dep0:dep0.id, versions:dep0.versions, created:dep0.created_on, message:dep0.annotations&&dep0.annotations['workers/message'], liveSha, alreadyAtla, hasOld, hasNew, srcLen:src.length};
  if(!alreadyAtla) return {aborted:'tasarim yamasi yok, tam yama gerekir', ...info};
  if(hasNew && !hasOld) return {ok:true, skipped:'padding zaten duzeltilmis', ...info};
  if(!hasOld) return {aborted:'beklenen eski padding blogu yok', ...info};

  V['/haber/anasayfa.css'].s=css.split(oldPad).join(newPad);
  let htmlBump=0;
  for(const k of Object.keys(V)){
    if(!(V[k].t||'').includes('text/html')) continue;
    if(V[k].s.indexOf('/haber/anasayfa.css?v=duzen6')>=0){
      V[k].s=V[k].s.split('/haber/anasayfa.css?v=duzen6').join('/haber/anasayfa.css?v=duzen7');
      htmlBump++;
    }
  }
  if((V['/haber/anasayfa.css'].s.indexOf(oldPad)>=0) || (V['/haber/anasayfa.css'].s.indexOf('padding-bottom: 5.5rem')>=0))
    return {aborted:'padding degismedi', ...info};
  if(htmlBump<180) return {aborted:'css surum artisi az', htmlBump, ...info};
  if((V['/haber/anasayfa.js'].s||'').indexOf("fetch('/api/sorun'")<0) return {aborted:'form yolu kayboldu', ...info};
  if(!V['/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html']) return {aborted:'haber kayboldu'};
  if(V['/sitemap.xml'] && src.indexOf(JSON.stringify(V['/sitemap.xml'].s))<0){
    // sitemap should be unchanged; compare by re-extracting is hard; skip
  }

  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+src.slice(b);
  if(out.indexOf("fetch('/api/sorun'")<0) return {aborted:'worker /api/sorun kaybetti'};
  const outSha=await sha(out);
  info.htmlBump=htmlBump; info.outSha=outSha; info.outLen=out.length;
  if(DRY) return {dry:true, ...info};

  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep1:dep1.id, ...info};

  const metadata={
    main_module:'worker.js',
    compatibility_date:'2026-11-01',
    keep_bindings:['secret_text'],
    annotations:{'workers/message':'Tasarim: cerez bandi kabul sonrasi kalici bosluk kaldirildi (padding hotfix)'}
  };
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  return {
    ok:put.success, errors:put.errors,
    bindings:(set.bindings||[]).map(b=>({type:b.type,name:b.name})),
    compatibility_date:set.compatibility_date,
    newDeployment:d2.id, newVersions:d2.versions, newCreated:d2.created_on,
    ...info
  };
}
