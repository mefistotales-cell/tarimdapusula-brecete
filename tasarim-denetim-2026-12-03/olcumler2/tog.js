const puppeteer=require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8893/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1000));
const vis=()=>pg.evaluate(()=>[...document.querySelectorAll('#haber-listesi article.haber')].filter(a=>a.offsetHeight>0).length+'/'+document.querySelectorAll('#haber-listesi article.haber').length);
console.log('before',await vis());
await pg.evaluate(()=>document.querySelector('.daha-var').click());console.log('after',await vis(), await pg.evaluate(()=>document.querySelector('.daha-var').outerHTML));
await pg.evaluate(()=>document.querySelector('.daha-var').click());console.log('again',await vis());
// filter tabs?
console.log(await pg.evaluate(()=>[...document.querySelectorAll('button.konu')].map(b=>b.textContent.trim().slice(0,15)).join(',')));
console.log('errors',errs);await b.close()})();
