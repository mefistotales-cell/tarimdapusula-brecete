const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');const http=require('http');
const get=u=>new Promise(r=>http.get(u,x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>r(d))}));
(async()=>{const js=await get('http://localhost:8893/cerez-bandi.js');
const variants={full:js, sysfont:js.split('"Instrument Sans",').join(''), nominh:js.split('min-height:44px').join('height:44px')};
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
for(const [n,body] of Object.entries(variants)){const pg=await b.newPage();await pg.setViewport({width:390,height:844});await pg.setRequestInterception(true);
pg.on('request',r=>{const u=new URL(r.url());if(u.hostname==='localhost'&&u.pathname==='/cerez-bandi.js')return r.respond({status:200,contentType:'application/javascript',body});r.continue()});
await pg.evaluateOnNewDocument(()=>{window.__c=0;window.__s=[];new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput){window.__c+=e.value;window.__s.push(e.value.toFixed(3)+' '+e.sources.map(s=>(s.node&&s.node.tagName)+' '+Math.round(s.previousRect.y)+'/'+Math.round(s.previousRect.height)+'->'+Math.round(s.currentRect.y)+'/'+Math.round(s.currentRect.height)).join(' ; '))}}).observe({type:'layout-shift',buffered:true})});
await pg.goto('http://localhost:8893/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,800));
console.log(n,await pg.evaluate(()=>window.__c), await pg.evaluate(()=>window.__s));await pg.close()}
await b.close()})();
