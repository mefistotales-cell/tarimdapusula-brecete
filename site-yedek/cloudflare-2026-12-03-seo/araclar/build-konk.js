const {fs,loadV}=require('./lib.js');
const S=require('./seo.js');
const IN='/workspace/site-yedek/cloudflare-2026-12-03-seo/konkordatotakip/worker.original.js';
const OUT='/workspace/seo-uygula-2026-12-03/out/konkordatotakip.worker.js';
const {src,a,b,V}=loadV(IN);
const O=JSON.parse(JSON.stringify(V)); const stat={}; const changed=new Set();
for(const k of Object.keys(V)){ if(!k.endsWith('.html')||V[k].s===undefined) continue; let h=V[k].s; const o=h;
  h=S.twitterImage(h,stat); h=S.breadcrumb(h,stat); if(h!==o){V[k].s=h;changed.add(k);} }
const head=src.slice(0,a), tail=src.slice(b);
const out=head+'var VARLIKLAR = '+JSON.stringify(V)+';\n'+tail; fs.writeFileSync(OUT,out);
const chk=loadV(OUT); const C=chk.V; const diff=[];
for(const k of new Set([...Object.keys(O),...Object.keys(C)])) if(JSON.stringify(O[k])!==JSON.stringify(C[k])) diff.push(k);
if(JSON.stringify(diff.sort())!==JSON.stringify([...changed].sort())) throw new Error('diff');
if(chk.src.slice(0,chk.a)!==head||chk.src.slice(chk.b)!==tail) throw new Error('head/tail');
console.log(JSON.stringify({stat,changed:diff.length,keys:diff}), out.length);
