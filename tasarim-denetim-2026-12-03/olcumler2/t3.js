const puppeteer = require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome-stable',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage(); await pg.setViewport({width:1280,height:800});
await pg.goto('https://www.cukurovadefteri.com/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html',{waitUntil:'networkidle2'});
console.log(await pg.evaluate(()=>{const p=document.querySelector('.govde > p');const s=getComputedStyle(p);const r=p.getBoundingClientRect();const y=document.querySelector('.yazi').getBoundingClientRect();
return JSON.stringify({w:r.width,fs:s.fontSize,ff:s.fontFamily.slice(0,40),len:p.innerText.length,lines:Math.round(r.height/parseFloat(s.lineHeight)),yaziW:y.width, fontsOK:document.fonts.status, loaded:[...document.fonts].filter(f=>f.status=='loaded').map(f=>f.family)})}));
await b.close();})();
