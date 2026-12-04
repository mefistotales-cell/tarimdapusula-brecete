const puppeteer=require('/workspace/araclar/ClaudeAnimationBase/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu']});
const U='https://www.cukurovadefteri.com';
const pages={yazi:'/yazi/2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat.html',anasayfa:'/',konu:'/konu/narenciye.html'};
for(const [n,p] of Object.entries(pages))for(const w of [390,1280])for(const m of ['light','dark']){
 const pg=await b.newPage();await pg.setViewport({width:w,height:w==390?844:900});
 await pg.emulateMediaFeatures([{name:'prefers-color-scheme',value:m}]);
 await pg.goto(U+p+'?x='+Date.now(),{waitUntil:'networkidle2',timeout:45000});
 const r=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,bg:getComputedStyle(document.body).backgroundColor,over:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1&&getComputedStyle(e).position!=='fixed').length}));
 console.log(n,w,m,JSON.stringify(r));
 await pg.screenshot({path:`ekran/sonra/${n}-${w}-${m}.png`,fullPage:false});await pg.close();}
await b.close();})().catch(e=>{console.error(e);process.exit(1)});
