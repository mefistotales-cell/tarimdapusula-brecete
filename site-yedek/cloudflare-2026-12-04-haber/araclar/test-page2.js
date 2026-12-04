const fs=require('fs');
const {loadV}=require('/workspace/site-yedek/cloudflare-2026-12-03-seo/araclar/lib.js');
const applyHaber=new Function(fs.readFileSync(__dirname+'/apply-core.js','utf8')+';return applyHaber;')();
const {V}=loadV('/workspace/site-yedek/cloudflare-2026-12-03-mersin-teslim/once/worker.js');
const V2=JSON.parse(JSON.stringify(V));
const ic=JSON.parse(V2['/haber/icerik.json'].s);
const id='2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi';
const Y=ic.yazilar.find(y=>y.id===id);
const orig=V['/yazi/'+id+'.html'].s;
const konuBag=orig.match(/<p class="konu-bag">(.*?)<\/p>/)[1];
const ilgiliKonu=orig.match(/<p class="ilgili-konu">(.*?)<\/p>/)[1];
const rel=[...orig.slice(orig.indexOf('<!-- seo-ilgili -->'),orig.indexOf('<!-- /seo-ilgili -->')).matchAll(/href="\/yazi\/([^"]+)\.html"/g)].map(m=>m[1]);
const dig=[...orig.slice(orig.indexOf('id="diger"')).matchAll(/<h3><a href="\/yazi\/([^"]+)\.html"/g)].map(m=>m[1]);
ic.yazilar=ic.yazilar.filter(y=>y.id!==id);
V2['/haber/icerik.json'].s=JSON.stringify(ic,null,2)+'\n';
const tplId='2026-12-02-adana-kuvvetli-saganak-uretici-tedbir';
// template = live Dec-3 page copied under a fake id so the real one can be removed
V2['/yazi/ZZ-tpl.html']={t:V2['/yazi/'+id+'.html'].t,s:orig.split(id).join('ZZ-tpl')};
delete V2['/yazi/'+id+'.html'];
const Yfull=Object.assign({},Y,{_konuBag:konuBag,_ilgiliKonu:ilgiliKonu,_ilgili:rel,_diger:dig,_konular:[],_tpl:'ZZ-tpl',_sadece:'sayfa'});
Yfull.seoBaslik=orig.match(/<title>(.*?)<\/title>/)[1].replace(/&#x27;/g,"'");
Yfull._kisa=orig.match(/<meta name="description" content="([^"]*)"/)[1].replace(/&#39;/g,"'");
const r=applyHaber(V2,Yfull,'2026-12-03');
let a=r.page,b=orig;
console.log('IDENTICAL:',a===b,a.length,b.length);
if(a!==b){for(let i=0;i<Math.min(a.length,b.length);i++) if(a[i]!==b[i]){console.log(i,JSON.stringify(a.slice(i-150,i+250)),'\n----\n',JSON.stringify(b.slice(i-150,i+250)));break;}}
