const {loadV}=require('./lib.js');
const [,, file, host]=process.argv;
const {V}=loadV(file);
(async()=>{
 let bad=[],ld=0,n=0,tw=0,errs=[];
 const keys=Object.keys(V).filter(k=>V[k].s!==undefined&&k!=='/haber/icerik.json'||k==='/haber/icerik.json');
 const q=[...keys]; 
 async function w(){ for(;;){ const k=q.pop(); if(!k) return;
   let url=host+(k==='/index.html'?'/':k); 
   const t=V[k]; let r; try{ r=await fetch(url+(k.endsWith('.html')||k.endsWith('.json')||k.endsWith('.xml')?'?cb='+Math.random().toString(36).slice(2):''),{redirect:'manual',headers:{'user-agent':'Mozilla/5.0 verify'}}); }catch(e){bad.push([k,'fetch '+e]);continue}
   n++;
   if(r.status!==200){ bad.push([k,r.status]); continue; }
   if(t.s!==undefined){ const body=await r.text(); if(body!==t.s) bad.push([k,'body differs']); 
     else if(k.endsWith('.html')){ for(const m of body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){ try{JSON.parse(m[1]);ld++}catch(e){errs.push(k)} } if(/twitter:image/.test(body)) tw++; } }
 }}
 await Promise.all(Array.from({length:8},w));
 console.log(JSON.stringify({checked:n,bad:bad.slice(0,20),badCount:bad.length,ldOk:ld,ldErr:errs,twitterImagePages:tw}));
})();
