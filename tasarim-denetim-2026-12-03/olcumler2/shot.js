const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
const BASE=process.env.BASE||'http://localhost:8893', OUT=process.env.OUT;
const jobs=JSON.parse(process.env.JOBS);
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
for(const j of jobs){const pg=await b.newPage();await pg.setViewport({width:j.w,height:j.h,deviceScaleFactor:1});
 if(j.dark)await pg.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'}]);
 await pg.goto(BASE+j.p,{waitUntil:'networkidle2',timeout:60000}).catch(()=>{});await new Promise(r=>setTimeout(r,1500));
 if(j.scroll)await pg.evaluate(y=>{const e=typeof y==='string'?document.querySelector(y):null;window.scrollTo(0,e?e.getBoundingClientRect().top+scrollY-20:y)},j.scroll);
 if(j.focus)await pg.keyboard.press('Tab'),await pg.keyboard.press('Tab');
 await new Promise(r=>setTimeout(r,500));
 await pg.screenshot({path:OUT+'/'+j.n+'.png',fullPage:!!j.full});await pg.close()}
await b.close()})();
