const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
const [,, base, outDir, prefix]=process.argv;
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
for(const [w,h] of [[390,844],[1280,900]]) for(const tema of ['light','dark']){
 const pg=await b.newPage();await pg.setViewport({width:w,height:h,deviceScaleFactor:1});
 await pg.emulateMediaFeatures([{name:'prefers-color-scheme',value:tema}]);
 await pg.goto(base,{waitUntil:'networkidle2',timeout:60000});
 await pg.evaluate(()=>{const c=document.querySelector('#cerez-bandi,.cerez-bandi');});
 await pg.waitForSelector('#hava-izgara .hava-kart',{timeout:20000}).catch(()=>console.log('kart yok',w,tema));
 const el=await pg.$('#hava');
 const info=await pg.evaluate(()=>{const e=document.getElementById('hava');const r=e.getBoundingClientRect();return {h:Math.round(r.height),top:Math.round(r.top+scrollY),guncel:document.getElementById('hava-guncel').textContent,kart:document.querySelectorAll('.hava-kart').length,sum:[...document.querySelectorAll('.hava-kart summary')].map(s=>Math.round(s.getBoundingClientRect().height)),overflow:document.documentElement.scrollWidth>innerWidth}});
 console.log(w,tema,JSON.stringify(info));
 if(el) await el.screenshot({path:`${outDir}/${prefix}-${w}-${tema}.png`});
 await pg.close();}
await b.close();})();
