const fs = require('fs');
const path = require('path');
const dir = __dirname;
const A = {
  css: fs.readFileSync(path.join(dir, 'hava.css'), 'utf8'),
  js: fs.readFileSync(path.join(dir, 'hava.js'), 'utf8'),
  blok: fs.readFileSync(path.join(dir, 'blok.html'), 'utf8').trim(),
  worker: fs.readFileSync(path.join(dir, 'hava-worker.js'), 'utf8')
};
const MSG = 'Hava kutusu: manşetin yanında küçük ikonlu şerit (kenar düzeni)';

function gen(DRY) {
  return `async () => {
  const DRY=${DRY};
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const AS=${JSON.stringify(A)};
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/deployments\`})).result.deployments[0];
  const tasiHava=(h,blok)=>{
    h=h.replace(/<!-- hava-kutusu -->[\\s\\S]*?<!-- \\/hava-kutusu -->\\n?/g,'');
    const imza='<div class="manset-yan" id="manset-yan">';
    const i=h.indexOf(imza);
    if(i<0) throw new Error('manset-yan yok');
    if(h.indexOf(imza,i+1)>=0) throw new Error('manset-yan birden fazla');
    const kapanis='\\n    </div>\\n  </section>';
    const j=h.indexOf(kapanis,i);
    if(j<0) throw new Error('giris kapanisi yok');
    return h.slice(0,j)+'\\n'+blok+h.slice(j);
  };
  const baglantilar=(h)=>{
    if(h.indexOf('/haber/hava.css')<0){
      const m=h.match(/<link rel="stylesheet" href="\\/haber\\/anasayfa\\.css[^"]*">/);
      if(!m) throw new Error('anasayfa.css baglantisi yok');
      h=h.replace(m[0], m[0]+'\\n<link rel="stylesheet" href="/haber/hava.css?v=2">');
    } else {
      h=h.replace(/\\/haber\\/hava\\.css\\?v=[^"]+/g,'/haber/hava.css?v=2');
    }
    if(h.indexOf('/haber/hava.js')<0){
      const m=h.match(/<script src="\\/haber\\/anasayfa\\.js[^"]*" defer><\\/script>/);
      if(!m) throw new Error('anasayfa.js etiketi yok');
      h=h.replace(m[0], m[0]+'\\n<script src="/haber/hava.js?v=2" defer></script>');
    } else {
      h=h.replace(/\\/haber\\/hava\\.js\\?v=[^"]+/g,'/haber/hava.js?v=2');
    }
    return h;
  };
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
  try { V=JSON.parse(src.slice(a+16,e)); }
  catch (err) {
    try { V=new Function(src.slice(a,b)+'; return VARLIKLAR;')(); e=b; }
    catch (err2) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err), msg2:String(err2), dep0:dep0.id}; }
  }
  const liveSha=await sha(src);
  const keys0=Object.keys(V);
  const once0={}; for(const k of keys0) once0[k]=JSON.stringify(V[k]);

  const ix=V['/index.html'];
  if(!ix||typeof ix.s!=='string') return {aborted:'index.html yok'};
  let h;
  try { h=baglantilar(tasiHava(ix.s, AS.blok)); }
  catch (err) { return {aborted:'yama uygulanamadi', msg:String(err&&err.message||err), dep0:dep0.id, liveSha}; }
  if((h.match(/<!-- hava-kutusu -->/g)||[]).length!==1) return {aborted:'hava isareti sayisi bozuldu'};
  if(h.indexOf('id="manset-yan"')<0) return {aborted:'manset-yan kayboldu'};
  const havaIdx=h.indexOf('<!-- hava-kutusu -->');
  const yanIdx=h.indexOf('id="manset-yan"');
  const girisSon=h.indexOf('</section>', yanIdx);
  if(!(yanIdx<havaIdx && havaIdx<girisSon)) return {aborted:'hava kutusu giris bolumunde degil', yanIdx, havaIdx, girisSon};
  ix.s=h;
  V['/haber/hava.css']={s:AS.css,t:'text/css; charset=utf-8'};
  V['/haber/hava.js']={s:AS.js,t:'text/javascript; charset=utf-8'};

  const afterKeys=Object.keys(V);
  const degisen=afterKeys.filter(k=>once0[k]!==JSON.stringify(V[k])).sort();
  const beklenen=['/haber/hava.css','/haber/hava.js','/index.html'];
  if(JSON.stringify(degisen)!==JSON.stringify(beklenen)) return {aborted:'beklenmeyen degisen anahtarlar', degisen};
  for(const k of ['/sitemap.xml','/robots.txt','/haber/rss.xml','/haber/icerik.json','/borsa.html','/haller.html','/haber/anasayfa.css','/haber/anasayfa.js']) if(JSON.stringify(V[k])!==once0[k]) return {aborted:'dokunulmamasi gereken degisti', k};
  const eski=JSON.parse(once0['/index.html']).s;
  for(const id of ['id="borsa-tablolar"','id="hal-tablolar"','id="borsa-guncel"','id="hal-guncel"']) if(eski.indexOf(id)>=0 && h.indexOf(id)<0) return {aborted:'fiyat bolgesi kayboldu', id};
  if(h.indexOf('id="ciftcinin-sesi"')<0) return {aborted:'ciftcinin-sesi kayboldu'};

  let out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+src.slice(b);
  if(out.indexOf('// functions/api/hava.js')<0){
    const yer='\\n// yonlendirmeler.js';
    if(out.split(yer).length!==2) return {aborted:'yonlendirmeler isareti benzersiz degil'};
    out=out.replace(yer, ()=>AS.worker+yer);
    const kanca='    return onRequestPost({ request: istek, env });\\n  }\\n';
    if(out.split(kanca).length!==2) return {aborted:'sorun kancasi benzersiz degil'};
    out=out.replace(kanca, ()=>kanca+'  if (url.pathname === "/api/hava") {\\n    if (istek.method !== "GET" && istek.method !== "HEAD") return new Response("Yaln\\\\u0131zca GET", { status: 405 });\\n    return havaIstek(istek);\\n  }\\n');
  }
  for(const s of ['functions/api/sorun.js','functions/api/hava.js','havaIstek(istek)','export {\\n  Posta,','var Posta = class extends WorkerEntrypoint','IZINLI_ALICI','api.met.no']) if(out.indexOf(s)<0) return {aborted:'beklenen parca yok', s};
  if((V['/haber/anasayfa.js'].s||'').indexOf("fetch('/api/sorun'")<0) return {aborted:'form yolu kayboldu'};
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, liveMessage:dep0.annotations&&dep0.annotations['workers/message'], created:dep0.created_on, liveSha, outSha, degisen, srcLen:src.length, outLen:out.length, keys:keys0.length, keysSonra:afterKeys.length, havaYeri:'manset-yan sonrasi'};
  if(DRY) return {dry:true, ...info};

  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id, ...info};
  const metadata={main_module:'worker.js', compatibility_date:'2026-11-01', keep_bindings:['secret_text'], annotations:{'workers/message':${JSON.stringify(MSG)}}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:\`/accounts/\${A}/workers/scripts/\${W}\`,body:form});
  const set=(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/settings\`})).result;
  const d2=await getDep();
  return {ok:put.success, errors:put.errors, bindings:(set.bindings||[]).map(b=>({type:b.type,name:b.name})), compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, newCreated:d2.created_on, ...info};
}`;
}
const outDir = path.join(dir, '..', 'deploy');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'dry.js'), gen(true));
fs.writeFileSync(path.join(outDir, 'live.js'), gen(false));
console.log(fs.statSync(path.join(outDir, 'dry.js')).size, fs.statSync(path.join(outDir, 'live.js')).size);
