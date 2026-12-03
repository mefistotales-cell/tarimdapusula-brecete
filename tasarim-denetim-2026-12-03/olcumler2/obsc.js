const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
for(const [w,h] of [[390,844],[1280,800]]){const pg=await b.newPage();await pg.setViewport({width:w,height:h});await pg.goto((process.env.BASE||'https://www.cukurovadefteri.com')+'/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1000));
let bad=0,n=0,ex=[];
for(let i=0;i<70;i++){await pg.keyboard.press('Tab');await new Promise(r=>setTimeout(r,450));const r=await pg.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const bar=document.getElementById('cerez-bandi');if(!bar||e.closest('#cerez-bandi'))return {skip:1};const a=e.getBoundingClientRect(),c=bar.getBoundingClientRect();const ov=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);return {ov:Math.round(ov),t:(e.innerText||e.tagName).slice(0,25),top:Math.round(a.top),barTop:Math.round(c.top)}});
 if(r&&!r.skip){n++;if(r.ov>0){bad++;if(ex.length<3)ex.push(r)}}}
console.log(w,'focused',n,'obscured',bad,JSON.stringify(ex));await pg.close()}
await b.close()})();
