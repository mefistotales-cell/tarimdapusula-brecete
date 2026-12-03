const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');const http=require('http');
const get=u=>new Promise(r=>http.get(u,x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>r(d))}));
(async()=>{const css=await get('http://localhost:8893/haber/anasayfa.css');
const i=css.indexOf('/* ===== Tasarım 2 (3 Aralık');const head=css.slice(0,i),blok=css.slice(i).split('\n');
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
async function cls(body){const pg=await b.newPage();await pg.setViewport({width:390,height:844});await pg.setRequestInterception(true);
pg.on('request',r=>{const u=new URL(r.url());if(u.hostname==='localhost'&&u.pathname==='/haber/anasayfa.css')return r.respond({status:200,contentType:'text/css',body});r.continue()});
await pg.evaluateOnNewDocument(()=>{window.__c=0;new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__c+=e.value}).observe({type:'layout-shift',buffered:true})});
await pg.goto('http://localhost:8893/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,800));const v=await pg.evaluate(()=>window.__c);await pg.close();return v}
console.log('full',await cls(css), 'headonly', await cls(head));
// halves
for(let k=0;k<blok.length;k++){ if(!blok[k].trim()||blok[k].startsWith('/*')||blok[k].startsWith('@keyframes'))continue;
 const v=await cls(head+blok.filter((_,j)=>j!==k).join('\n')); if(v<0.2)console.log('REMOVE FIXES',v,blok[k].slice(0,140))}
await b.close()})();
