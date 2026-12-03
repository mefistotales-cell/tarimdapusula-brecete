const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});await pg.goto('http://localhost:8893/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1500));
console.log(await pg.evaluate(()=>[...document.querySelectorAll('.daha-var')].map(b=>b.textContent+' | '+Math.round(b.getBoundingClientRect().height))));
for(const s of ['#borsa','#sik-sorulanlar']){const e=await pg.$(s);await e.screenshot({path:'../sonra2-dev/v/el-'+s.slice(1)+'.png'})}
await b.close()})();
