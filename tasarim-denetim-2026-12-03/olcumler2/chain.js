const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
const BASE=process.env.BASE||'http://localhost:8893';
const P=['/','/arsiv.html','/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html','/borsa.html','/haller.html'];
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const seen={};
for(const [w,h] of [[1280,800],[390,844]]) for(const p of P){const pg=await b.newPage();await pg.setViewport({width:w,height:h});
 await pg.goto(BASE+p,{waitUntil:'networkidle2',timeout:60000}).catch(()=>{});await new Promise(r=>setTimeout(r,1200));
 // dismiss cookie band
 const out=await pg.evaluate(()=>{const o=[];const chain=e=>{let s=[],c=e;for(let i=0;i<4&&c&&c!==document.body;i++,c=c.parentElement)s.push(c.tagName.toLowerCase()+(c.className&&typeof c.className==='string'?'.'+c.className.trim().split(/\s+/).join('.'):'')+(c.id?'#'+c.id:''));return s.join(' < ')};
 for(const el of document.querySelectorAll('a,button,input,select,textarea,summary')){const r=el.getBoundingClientRect();if(!r.width&&!r.height)continue;if(el.closest('[hidden]'))continue;const st=getComputedStyle(el);if(st.display==='none'||st.visibility==='hidden')continue;
  if(r.width<44||r.height<44)o.push({c:chain(el),t:(el.innerText||el.getAttribute('aria-label')||'').trim().slice(0,22),w:Math.round(r.width),h:Math.round(r.height),disp:st.display})}
 return o});
 for(const x of out){const k=x.c+' ['+x.disp+']';(seen[k]=seen[k]||[]).push(w+p.slice(0,8)+' '+x.t+' '+x.w+'x'+x.h)}
 await pg.close()}
for(const [k,a] of Object.entries(seen))console.log(a.length+'× '+k+'\n    '+a.slice(0,2).join(' | '));
await b.close()})();
