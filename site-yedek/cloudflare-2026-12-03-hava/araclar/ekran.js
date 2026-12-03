const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
const [,, base, outDir, prefix]=process.argv;
(async()=>{
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
for(const [w,h] of [[390,844],[1280,900]]) for(const tema of ['light','dark']){
  const pg=await b.newPage();
  await pg.setViewport({width:w,height:h,deviceScaleFactor:1});
  await pg.emulateMediaFeatures([{name:'prefers-color-scheme',value:tema}]);
  await pg.goto(base,{waitUntil:'networkidle2',timeout:60000});
  await pg.waitForSelector('#hava-izgara .hava-kart, #hava-izgara .hava-ikon',{timeout:20000}).catch(()=>console.log('kart yok',w,tema));
  const info=await pg.evaluate((vw)=>{
    const e=document.getElementById('hava');
    if(!e) return {yok:true};
    const r=e.getBoundingClientRect();
    const first=r.top>=0 && r.top<innerHeight && r.bottom>0;
    return {
      h:Math.round(r.height), w:Math.round(r.width),
      top:Math.round(r.top+scrollY), topView:Math.round(r.top),
      first, overflow:document.documentElement.scrollWidth>innerWidth+1,
      guncel:(document.getElementById('hava-guncel')||{}).textContent,
      kart:document.querySelectorAll('.hava-kart').length,
      ikon:document.querySelectorAll('#hava .hava-ikon').length,
      labels:[...document.querySelectorAll('#hava .hava-ikon')].map(s=>s.getAttribute('aria-label')),
      col:getComputedStyle(document.querySelector('.manset-izgara')).gridTemplateColumns,
      order:getComputedStyle(e).order
    };
  }, w);
  console.log(w,tema,JSON.stringify(info));
  await pg.screenshot({path:`${outDir}/${prefix}-${w}-${tema}-ekran.png`, clip:{x:0,y:0,width:w,height:h}});
  const el=await pg.$('#hava');
  if(el) await el.screenshot({path:`${outDir}/${prefix}-${w}-${tema}-kutu.png`});
  await pg.close();
}
await b.close();
})();
