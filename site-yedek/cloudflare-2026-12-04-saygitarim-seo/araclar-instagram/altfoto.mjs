import {spawn} from 'child_process'; import fs from 'fs';
const [base,outdir,...pages]=process.argv.slice(2); fs.mkdirSync(outdir,{recursive:true});
const port=9900+Math.floor(Math.random()*500);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdpa-'+port,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<40;i++){ try{ await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break;}catch(e){await sleep(250);} }
for(const pg of pages) for(const [w,h,mob] of [[390,844,true],[1280,900,false]]) {
  const tgt=await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
  const ws=new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const pend={}; ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&pend[m.id]){pend[m.id](m.result);delete pend[m.id];}};
  const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}));});
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:mob});
  await send('Page.navigate',{url:base+'/'+pg}); await sleep(3000);
  const r=await send('Runtime.evaluate',{expression:`(()=>{const f=document.querySelector('.alt');const b=f.getBoundingClientRect();const a=[...document.querySelectorAll('.alt-iletisim a')].map(x=>x.getBoundingClientRect().height>0&&getComputedStyle(x).color+' '+getComputedStyle(x).fontSize+' '+x.textContent);return JSON.stringify({y:b.top+scrollY,h:b.height,a})})()`,returnByValue:true});
  const v=JSON.parse(r.result.value);
  const s=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:v.y,width:w,height:v.h,scale:1}});
  const name=`${pg.replace(/[\/.]/g,'-')||'home'}-alt-${w}.png`; fs.writeFileSync(`${outdir}/${name}`,Buffer.from(s.data,'base64'));
  console.log(name,v.a); ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${tgt.id}`);
}
ch.kill();
