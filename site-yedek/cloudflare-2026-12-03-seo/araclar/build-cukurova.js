const {fs,loadV}=require('./lib.js');
const S=require('./seo.js');
const IN='/workspace/site-yedek/cloudflare-2026-12-03-seo/cukurovadefteri/worker.original.js';
const OUT='/workspace/seo-uygula-2026-12-03/out/cukurovadefteri.worker.js';
fs.mkdirSync('/workspace/seo-uygula-2026-12-03/out',{recursive:true});
const {src,a,b,V}=loadV(IN);
const O=JSON.parse(JSON.stringify(V));
const rows=fs.readFileSync('/workspace/seo-uygula-2026-12-03/kesik.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
const map=Object.fromEntries(fs.readFileSync('/workspace/seo-uygula-2026-12-03/basliklar.tsv','utf8').trim().split('\n').map(l=>{const [i,t]=l.split('\t'); return [+i,t]}));
const SUF=' | Çukurova Defteri';
const titles={}; // path -> new core
for(const [i,t] of Object.entries(map)){ const p=rows[i-1][0]; titles[p]=t; }
titles['/araclar/temel-destek-hesaplama.html']="Temel destek hesaplama 2026: dekar başına 367 lira";
const ogFix=['/hakkimizda.html','/hal/adana.html','/araclar/mustahsil-kesinti-hesaplama.html','/araclar/temel-destek-hesaplama.html'];
const stat={titleChanged:0,ogTitleFixed:0}; const examples=[];
const changed=new Set();
for(const k of Object.keys(V)){
  if(!k.endsWith('.html')||V[k].s===undefined) continue;
  let h=V[k].s; const o=h;
  if(titles[k]){
    const m=h.match(/<title>(.*?)<\/title>/s); if(!m) throw new Error('title '+k);
    if(!m[1].endsWith(SUF.replace(/'/g,'&#x27;'))&&!m[1].endsWith(SUF)) throw new Error('suffix '+k+m[1]);
    const nt='<title>'+S.esc(titles[k])+SUF+'</title>';
    h=h.replace(m[0],()=>nt); stat.titleChanged++;
    examples.push([k,S.dec(m[1]),S.dec(titles[k]+SUF)]);
  }
  if(ogFix.includes(k)){
    const t=h.match(/<title>(.*?)<\/title>/s)[1];
    const og='<meta property="og:title" content="Kategori | Çukurova Defteri">';
    if(h.split(og).length!==2) throw new Error('og '+k);
    h=h.replace(og,()=>'<meta property="og:title" content="'+t.replace(/&#x27;/g,'&#39;')+'">'); stat.ogTitleFixed++;
  }
  h=S.twitterImage(h,stat);
  h=S.breadcrumb(h,stat);
  if(h!==o){ V[k].s=h; changed.add(k); }
}
for(const k of ogFix) if(!changed.has(k)) throw new Error('og not changed '+k);
if(stat.titleChanged!==Object.keys(titles).length) throw new Error('titleChanged mismatch '+stat.titleChanged);
const head=src.slice(0,a), tail=src.slice(b);
const out=head+'var VARLIKLAR = '+JSON.stringify(V)+';\n'+tail;
fs.writeFileSync(OUT,out);
// dogrulama
const chk=loadV(OUT); const C=chk.V;
const diff=[]; for(const k of new Set([...Object.keys(O),...Object.keys(C)])){ if(JSON.stringify(O[k])!==JSON.stringify(C[k])) diff.push(k); }
if(JSON.stringify(diff.sort())!==JSON.stringify([...changed].sort())) throw new Error('diff set mismatch');
if(chk.src.slice(0,chk.a)!==head||chk.src.slice(chk.b)!==tail) throw new Error('head/tail');
const ic=JSON.parse(C['/haber/icerik.json'].s); if(ic.yazilar.length!==149) throw new Error('post count '+ic.yazilar.length);
if(C['/haber/icerik.json'].s!==O['/haber/icerik.json'].s) throw new Error('icerik changed');
for(const k of Object.keys(C)){ if(!k.endsWith('.html')) { if(JSON.stringify(O[k])!==JSON.stringify(C[k])) throw new Error('non-html changed '+k);} }
// canonical/robots/hreflang ve reklam etiketleri degismemis olmali
const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join(),(h.match(/<script[^>]*>/g)||[]).join('|'),(h.match(/<meta name="description"[^>]*>/g)||[]).join(),(h.match(/<meta property="og:(?!title)[^>]*>/g)||[]).join()];
for(const k of diff){ if(JSON.stringify(sig(O[k].s))!==JSON.stringify(sig(C[k].s))) throw new Error('sig '+k); }
const dump={stat,changedCount:diff.length,examples:examples.length};
fs.writeFileSync('/workspace/seo-uygula-2026-12-03/out/cukurova-ornekler.json',JSON.stringify(examples,null,1));
console.log(JSON.stringify(dump),out.length);
