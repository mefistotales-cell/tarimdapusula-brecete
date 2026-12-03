const fs=require('fs');
const {loadV}=require('/workspace/site-yedek/cloudflare-2026-12-03-seo/araclar/lib.js');
const applyHaber=new Function(fs.readFileSync(__dirname+'/apply-core.js','utf8')+';return applyHaber;')();
const Y0=require('./yeni-kayit.js');
const BASE=process.argv[2]||'/workspace/site-yedek/cloudflare-2026-12-03-hal-kaldir/cukurovadefteri/worker.sonra.js';
const OUT=process.argv[3]||'/workspace/haber-2026-12-03/out/cukurovadefteri.worker.js';
fs.mkdirSync(require('path').dirname(OUT),{recursive:true});
const {src,a,b,V}=loadV(BASE);
const O=JSON.parse(JSON.stringify(V));
// roundtrip kontrolü
const decl='var VARLIKLAR = '+JSON.stringify(V)+';\n';
if(src.slice(0,a)+decl+src.slice(b)!==src) throw new Error('roundtrip tutmuyor');
const r=applyHaber(V,Y0,'2026-12-03');
const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';\n'+src.slice(b);
fs.writeFileSync(OUT,out);
// doğrulama
const chk=loadV(OUT); const C=chk.V;
const diff=[]; for(const k of new Set([...Object.keys(O),...Object.keys(C)])) if(JSON.stringify(O[k])!==JSON.stringify(C[k])) diff.push(k);
console.log('changed keys:',diff.sort());
if(JSON.stringify(diff)!==JSON.stringify(r.changed)) throw new Error('diff set mismatch');
if(chk.src.slice(0,chk.a)!==src.slice(0,a)||chk.src.slice(chk.b)!==src.slice(b)) throw new Error('head/tail değişti');
const ic=JSON.parse(C['/haber/icerik.json'].s), ic0=JSON.parse(O['/haber/icerik.json'].s);
if(ic.yazilar.length!==150) throw new Error('adet');
if(JSON.stringify(ic.yazilar.slice(1))!==JSON.stringify(ic0.yazilar)) throw new Error('eski kayıtlar değişti');
const ny=ic.yazilar[0]; console.log(Object.keys(ny));
if(JSON.stringify(Object.keys(ic)) !== JSON.stringify(Object.keys(ic0))) throw new Error('icerik anahtarları');
for(const k of ['youtube','videolar','videoListeleri','borsa','guncelleme']) if(JSON.stringify(ic[k])!==JSON.stringify(ic0[k])) throw new Error('icerik '+k);
const page=C[r.newKey].s;
const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()];
console.log(sig(page));
for(const k of diff){ if(k===r.newKey||!k.endsWith('.html')) continue; const s0=O[k].s,s1=C[k].s; if(JSON.stringify(sig(s0))!==JSON.stringify(sig(s1))) throw new Error('canonical/robots değişti '+k); }
// yasak değişiklikler
for(const k of ['/sitemap.xml','/robots.txt','/haber/haber-haritasi.xml','/haber/yazilar-sitemap.txt','/404.html']) if(diff.includes(k)) throw new Error('yasak '+k);
console.log('ok', r.adet, r.dk,'dk',r.kelime,'kelime', r.kisa);
console.log(out.length);
