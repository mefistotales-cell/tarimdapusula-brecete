const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');const fs=require('fs');
const O='/workspace/site-yedek/cloudflare-2026-12-03-tasarim2/once/';
const map={css:['/haber/anasayfa.css','haber__anasayfa.css'],js:['/haber/anasayfa.js','haber__anasayfa.js'],cerez:['/cerez-bandi.js','cerez-bandi.js']};
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
for(const sw of ['none','css','js','cerez']){
const pg=await b.newPage();await pg.setViewport({width:390,height:844});await pg.setRequestInterception(true);
pg.on('request',r=>{const u=new URL(r.url());if(sw!=='none'&&u.pathname===map[sw][0]&&u.hostname==='localhost'){const t=map[sw][0].endsWith('css')?'text/css':'application/javascript';return r.respond({status:200,contentType:t,body:fs.readFileSync(O+map[sw][1])})}r.continue()});
await pg.evaluateOnNewDocument(()=>{window.__c=0;new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__c+=e.value}).observe({type:'layout-shift',buffered:true})});
await pg.goto('http://localhost:8893/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1500));
console.log('revert',sw,await pg.evaluate(()=>window.__c));await pg.close()}
await b.close()})();
