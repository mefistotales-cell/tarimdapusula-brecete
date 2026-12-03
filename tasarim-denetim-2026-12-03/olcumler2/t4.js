const puppeteer = require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage(); await pg.setViewport({width:390,height:844});
await pg.goto('https://www.cukurovadefteri.com/',{waitUntil:'networkidle2'}); await new Promise(r=>setTimeout(r,1500));
console.log(await pg.evaluate(()=>{const o={};
 for(const id of ['haber-listesi','koseler','manset-yan','sik-sorulanlar','dunyadan','arastirma','akilli-tarla','kalici-rehberler','blog','borsa-tablolar','hal-tablolar','videolar']){const e=document.getElementById(id);if(!e){o[id]='yok';continue;}
  o[id]={cls:e.className,tag:e.tagName,h:Math.round(e.getBoundingClientRect().height),articles:e.querySelectorAll('article').length,cards:e.querySelectorAll('.borsa-kart').length,lis:e.querySelectorAll(':scope > li').length,rows:e.querySelectorAll('tbody tr').length,grids:[...e.querySelectorAll('[class*=izgara]')].map(g=>g.className+':'+g.children.length)};}
 o.sections=[...document.querySelectorAll('#dunyadan,#arastirma,#akilli-tarla,#kalici-rehberler')].map(s=>s.id+': '+s.innerHTML.length+' '+[...s.querySelectorAll('[class*=izgara],ul')].map(g=>g.id+'.'+g.className+':'+g.children.length).join(','));
 return JSON.stringify(o,null,1)}));
await b.close();})();
