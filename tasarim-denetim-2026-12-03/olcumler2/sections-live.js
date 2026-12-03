const puppeteer = require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox','--hide-scrollbars']});
 for(const [w,h] of [[390,844],[1280,800]]){
  const pg=await b.newPage(); await pg.setViewport({width:w,height:h});
  await pg.evaluateOnNewDocument(()=>{window.__cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries()) if(!e.hadRecentInput) window.__cls+=e.value}).observe({type:'layout-shift',buffered:true}); window.__lcp=0; new PerformanceObserver(l=>{for(const e of l.getEntries()) window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});});
  await pg.goto('https://www.cukurovadefteri.com/',{waitUntil:'networkidle2'}); await new Promise(r=>setTimeout(r,2000));
  const r=await pg.evaluate(()=>({cls:window.__cls,lcp:window.__lcp,docH:document.documentElement.scrollHeight,
    secs:[...document.querySelectorAll('main > *, header, footer, .bant')].map(e=>({s:e.tagName+'#'+e.id+'.'+(e.className||''),h:Math.round(e.getBoundingClientRect().height)}))}));
  console.log(w,JSON.stringify({cls:r.cls,lcp:r.lcp,docH:r.docH}));
  r.secs.forEach(s=>console.log('  ',s.h,s.s));
  await pg.close();
 }
 await b.close();
})();
