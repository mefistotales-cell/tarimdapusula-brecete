const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage();await pg.setViewport({width:1280,height:800});await pg.goto('http://localhost:8893/haller.html',{waitUntil:'load'});
console.log(await pg.evaluate(()=>{const s=document.querySelector('summary');const c=getComputedStyle(s);return [c.paddingTop,c.paddingBottom,c.display,s.getBoundingClientRect().height,c.fontSize,c.lineHeight, [...document.styleSheets].map(x=>x.href||'inline')]}));
await b.close()})();
