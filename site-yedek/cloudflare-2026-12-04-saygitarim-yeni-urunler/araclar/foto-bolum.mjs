import {spawn} from 'child_process'; import fs from 'fs';
const outdir=process.argv[2]||'/workspace/saygitarim-yeni-urunler-2026-12-04/shot-canli';
fs.mkdirSync(outdir,{recursive:true});
const port=9900+Math.floor(Math.random()*500);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdpf-'+port,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<40;i++){ try{ await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break;}catch(e){await sleep(250);} }
const res=[];
const url='https://www.saygitarim.com/?v=yeniisler';
for(const [w,h,mob] of [[390,844,true],[1280,900,false]]){
  const tgt=await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
  const ws=new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const pend={};
  ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&pend[m.id]){pend[m.id](m.result);delete pend[m.id];}};
  const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}));});
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:2,mobile:mob});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'light'}]});
  await send('Page.navigate',{url}); await sleep(2500);
  await send('Runtime.evaluate',{expression:`(async()=>{for(const i of document.images){i.loading='eager'}; const H=document.documentElement.scrollHeight; for(let y=0;y<H;y+=600){scrollTo(0,y); await new Promise(r=>setTimeout(r,80));} scrollTo(0,0);})()`,awaitPromise:true});
  for(let k=0;k<40;k++){const c=await send('Runtime.evaluate',{expression:`[...document.images].every(i=>i.complete&&i.naturalWidth>0)`,returnByValue:true}); if(c.result.value) break; await sleep(400);}
  await sleep(600);
  const info=await send('Runtime.evaluate',{expression:`(()=>{const el=document.getElementById('yeni-isler'); const r=el.getBoundingClientRect(); const top=r.top+scrollY; const broken=[...document.images].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src); const sw=document.documentElement.scrollWidth,cw=document.documentElement.clientWidth,H=document.documentElement.scrollHeight; const names=[...el.querySelectorAll('h2,h3')].map(n=>n.textContent.trim()); return {top,height:el.offsetHeight,broken,sw,cw,H,names,hasAysegul:document.body.innerText.includes('Ayşegül')};})()`,returnByValue:true});
  const v=JSON.parse(JSON.stringify(info.result.value));
  // section screenshot
  const clipY=Math.max(0, Math.floor(v.top)-16);
  const clipH=Math.min(v.height+48, 9000);
  const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:clipY,width:w,height:clipH,scale:1}});
  const name=`yeni-isler-${w}.png`;
  fs.writeFileSync(`${outdir}/${name}`,Buffer.from(shot.data,'base64'));
  // also a shorter viewport of the section start at 390/1280
  res.push({name,top:v.top,h:v.height,broken:v.broken.length,overflowX:v.sw>v.cw,names:v.names,hasAysegul:v.hasAysegul,pageH:v.H});
  ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${tgt.id}`);
}
console.log(JSON.stringify(res,null,2));
ch.kill();
