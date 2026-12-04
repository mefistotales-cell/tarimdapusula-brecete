const fs=require('fs');
const {loadV}=require('/workspace/site-yedek/cloudflare-2026-12-03-seo/araclar/lib.js');
const applyHaber=new Function(fs.readFileSync(__dirname+'/apply-core.js','utf8')+';return applyHaber;')();
const {V}=loadV('/workspace/site-yedek/cloudflare-2026-12-03-hal-kaldir/cukurovadefteri/worker.sonra.js');
const V2=JSON.parse(JSON.stringify(V));
const ic=JSON.parse(V2['/haber/icerik.json'].s);
const id2='2026-12-02-adana-kuvvetli-saganak-uretici-tedbir';
const Y=ic.yazilar.find(y=>y.id===id2);
const orig=V['/yazi/'+id2+'.html'].s;
// derive O from the actual page
const konuBag=orig.match(/<p class="konu-bag">(.*?)<\/p>/)[1];
const ilgiliKonu=orig.match(/<p class="ilgili-konu">(.*?)<\/p>/)[1];
const rel=[...orig.slice(orig.indexOf('<!-- seo-ilgili -->'),orig.indexOf('<!-- /seo-ilgili -->')).matchAll(/href="\/yazi\/([^"]+)\.html"/g)].map(m=>m[1]);
const dig=[...orig.slice(orig.indexOf('id="diger"')).matchAll(/<h3><a href="\/yazi\/([^"]+)\.html"/g)].map(m=>m[1]);
ic.yazilar=ic.yazilar.filter(y=>y.tarih!=='2026-12-02');
V2['/haber/icerik.json'].s=JSON.stringify(ic,null,2)+'\n';
delete V2['/yazi/'+id2+'.html'];
for(const k of Object.keys(V2)) if(k.startsWith('/yazi/2026-12-02-')) delete V2[k];
// restore the ids that rel/dig need (they are not Dec 2 posts)
const Yfull=Object.assign({},Y,{_konuBag:konuBag,_ilgiliKonu:ilgiliKonu,_ilgili:rel,_diger:dig,_konular:[],_tpl:'2026-12-01-tzob-kasim-limon-fiyat-farki-mazot',_sadece:'sayfa'});
// title short for Dec 2 (not stored): take from page
Yfull.seoBaslik=orig.match(/<title>(.*?)<\/title>/)[1].replace(/&#x27;/g,"'");
Yfull._kisa=orig.match(/<meta name="description" content="([^"]*)"/)[1].replace(/&#39;/g,"'");console.log(rel,dig);
const r=applyHaber(V2,Yfull,'2026-12-02');
const a=r.page,b=orig;
console.log('IDENTICAL:',a===b,a.length,b.length);
if(a!==b){for(let i=0;i<Math.min(a.length,b.length);i++) if(a[i]!==b[i]){console.log(i,JSON.stringify(a.slice(i-200,i+200)),'\n----\n',JSON.stringify(b.slice(i-200,i+200)));break;}}
