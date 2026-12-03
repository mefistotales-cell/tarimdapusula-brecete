const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});
await pg.evaluateOnNewDocument(()=>{window.__m=[];let prev=null;const f=()=>{const els=[...document.querySelectorAll('body *')];const cur=new Map();for(const e of els){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<844&&r.height>0)cur.set(e,[r.top,r.height,r.left])}
 if(prev){let mv=[];for(const [e,v] of cur){const p=prev.get(e);if(p&&((Math.abs(p[0]-v[0])>8||Math.abs(p[2]-v[2])>8)))mv.push([Math.round(p[0])+","+Math.round(p[2])+"->"+Math.round(v[0])+","+Math.round(v[2]),e.tagName+'.'+String(e.className).slice(0,30)+'#'+e.id,Math.round(v[1])])}
  if(mv.length)window.__m.push({t:Math.round(performance.now()),n:mv.length,sample:mv.slice(0,6)})}
 prev=cur;requestAnimationFrame(f)};requestAnimationFrame(f)});
await pg.goto('http://localhost:8893/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1500));
console.log(JSON.stringify(await pg.evaluate(()=>window.__m),null,1));await b.close()})();
