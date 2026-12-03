const puppeteer = require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
const pages=['','arsiv.html','yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html','borsa.html','haller.html'];
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox','--hide-scrollbars']});
 for(const w of [390,1280]){
  for(const p of pages){
   const pg=await b.newPage(); await pg.setViewport({width:w,height:w==390?844:800});
   await pg.goto('https://www.cukurovadefteri.com/'+p,{waitUntil:'networkidle2'}); await new Promise(r=>setTimeout(r,1200));
   const r=await pg.evaluate(()=>{
     const out={};
     const desc=el=>{let s=el.tagName.toLowerCase(); if(el.className&&typeof el.className=='string') s+='.'+el.className.trim().split(/\s+/).join('.'); return s;};
     for(const el of document.querySelectorAll('a,button,input,select,textarea,[role=tab]')){
       const r=el.getBoundingClientRect(); if(!r.width||!r.height) continue;
       const st=getComputedStyle(el); if(st.display=='none'||st.visibility=='hidden') continue;
       if(r.width>=44&&r.height>=44) continue;
       // inline in running text?
       const par=el.parentElement; let inline=false;
       if(el.tagName=='A' && st.display=='inline'){ const txt=(par.innerText||'').replace(el.innerText||'','').trim(); if(txt.length>20) inline=true; }
       const k=(inline?'INLINE ':'')+desc(el)+' <- '+desc(par)+' | '+Math.round(r.width)+'x'+Math.round(r.height);
       out[k]=(out[k]||0)+1;
     }
     return out;});
   console.log('==',w,p||'/'); for(const [k,v] of Object.entries(r).filter(([k])=>!k.startsWith('INLINE')).sort((a,b)=>b[1]-a[1]).slice(0,25)) console.log(v,k);
   await pg.close();
  }
 }
 await b.close();
})();
