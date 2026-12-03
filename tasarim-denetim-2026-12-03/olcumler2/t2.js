const puppeteer = require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox','--hide-scrollbars']});
 for(const p of ['','arsiv.html','borsa.html','yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html','kategori/sorunlar.html']){
   const pg=await b.newPage(); await pg.setViewport({width:390,height:844});
   await pg.goto('https://www.cukurovadefteri.com/'+p,{waitUntil:'networkidle2'}); await new Promise(r=>setTimeout(r,1000));
   const r=await pg.evaluate(()=>{const out={};
     const chain=el=>{const a=[];let n=el;for(let i=0;i<4&&n&&n!==document.body;i++,n=n.parentElement){a.push(n.tagName.toLowerCase()+(n.id?'#'+n.id:'')+(n.className&&typeof n.className=='string'?'.'+n.className.trim().split(/\s+/)[0]:''));}return a.join(' < ');};
     for(const el of document.querySelectorAll('a,button,summary,select,input,textarea')){
       const r=el.getBoundingClientRect(); if(!r.width||!r.height) continue; const st=getComputedStyle(el); if(st.display=='none'||st.visibility=='hidden') continue;
       if(r.width>=44&&r.height>=44) continue; if(el.closest('.hatirlatma')&&0) continue;
       const par=el.parentElement; const own=(el.innerText||'').trim(); const rest=(par.innerText||'').replace(own,'').trim();
       if(el.tagName=='A'&&st.display=='inline'&&rest.length>25&&!par.matches('li,span.etiket,nav,h3,h2')) continue;
       const k=chain(el)+' ['+Math.round(r.height)+'h]'; out[k]=(out[k]||0)+1;}
     return out;});
   console.log('==',p||'/'); Object.entries(r).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log(v,k));
   await pg.close();}
 await b.close();})();
