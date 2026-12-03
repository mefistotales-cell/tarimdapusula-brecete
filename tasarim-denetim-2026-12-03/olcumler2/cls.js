const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});
await pg.evaluateOnNewDocument(()=>{window.__s=[];new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__s.push({t:Math.round(e.startTime),v:e.value,src:e.sources.map(s=>{const n=s.node;return (n&&n.tagName?n.tagName+'.'+(n.className||'')+'#'+(n.id||''):'?')+' '+Math.round(s.previousRect.y)+'->'+Math.round(s.currentRect.y)+' h'+Math.round(s.currentRect.height)})})}).observe({type:'layout-shift',buffered:true})});
await pg.goto(process.env.U||'http://localhost:8893/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,2500));
console.log(JSON.stringify(await pg.evaluate(()=>window.__s),null,1));await b.close()})();
