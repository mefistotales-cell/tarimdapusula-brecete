import {spawn} from 'child_process'; import fs from 'fs';
const [base,outdir,...pages]=process.argv.slice(2);
fs.mkdirSync(outdir,{recursive:true});
const port=9900+Math.floor(Math.random()*500);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdpf-'+port,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<40;i++){ try{ await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break;}catch(e){await sleep(250);} }
const res=[];
for(const pg of pages){ for(const [w,h,mob] of [[390,844,true],[1280,900,false]]) for(const scheme of ['light','dark']){
  const tgt=await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
  const ws=new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const pend={}; const errs=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&pend[m.id]){pend[m.id](m.result);delete pend[m.id];}
    if(m.method==='Runtime.exceptionThrown') errs.push('EXC '+(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text).slice(0,150));};
  const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}));});
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:mob});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:scheme}]});
  await send('Page.navigate',{url:base+'/'+pg}); await sleep(2500);
  // lazy görselleri tetikle
  await send('Runtime.evaluate',{expression:`(async()=>{for(const i of document.images){i.loading='eager'}; const H=document.documentElement.scrollHeight; for(let y=0;y<H;y+=600){scrollTo(0,y); await new Promise(r=>setTimeout(r,60));} scrollTo(0,0);})()`,awaitPromise:true});
  for(let k=0;k<40;k++){const c=await send('Runtime.evaluate',{expression:`[...document.images].every(i=>i.complete&&i.naturalWidth>0)`,returnByValue:true}); if(c.result.value) break; await sleep(500);}
  await sleep(800);
  const r=await send('Runtime.evaluate',{expression:`JSON.stringify({h:document.documentElement.scrollHeight,imgs:document.images.length,broken:[...document.images].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src),sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,title:document.title})`,returnByValue:true});
  const v=JSON.parse(r.result.value);
  const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:w,height:Math.min(v.h,9000),scale:1}});
  const name=`${pg.replace(/[\/.]/g,'-')||'home'}-${w}-${scheme}.png`;
  fs.writeFileSync(`${outdir}/${name}`,Buffer.from(shot.data,'base64'));
  res.push({name,h:v.h,imgs:v.imgs,broken:v.broken.length,overflowX:v.sw>v.cw,errs:errs.length});
  if(v.broken.length) console.log('BROKEN',name,v.broken.slice(0,3));
  ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${tgt.id}`);
}}
console.table(res); ch.kill();
