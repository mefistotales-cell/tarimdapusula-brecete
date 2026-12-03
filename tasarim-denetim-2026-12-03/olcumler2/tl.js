const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});
await pg.evaluateOnNewDocument(()=>{window.__l=[];let last='';const f=()=>{const q=s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().height)+'@'+Math.round(e.getBoundingClientRect().top):'-'};const v=['.bant','.kunye','.kunye-ust','.kunye-alt','.menu','.giris .manset h2, .manset h2','.cerez-bandi,#cerez-bandi'].map(q).join(' ');if(v!==last){last=v;window.__l.push(Math.round(performance.now())+' '+v+' fonts:'+document.fonts.status)}requestAnimationFrame(f)};requestAnimationFrame(f)});
await pg.goto(process.env.U||'http://localhost:8893/',{waitUntil:'networkidle2'});
console.log((await pg.evaluate(()=>window.__l)).join('\n'));await b.close()})();
