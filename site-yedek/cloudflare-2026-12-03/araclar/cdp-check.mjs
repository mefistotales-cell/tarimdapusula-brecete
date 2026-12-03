import {spawn} from 'child_process';
const urls=process.argv.slice(2);
const port=9333+Math.floor(Math.random()*500);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdp-'+port,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ver; for(let i=0;i<40;i++){ try{ ver=await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break;}catch(e){await sleep(250);} }
for(const u of urls){
  const tgt=await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
  const ws=new WebSocket(tgt.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const pend={}; const errs=[]; const failed=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&pend[m.id]){pend[m.id](m.result);delete pend[m.id];}
    if(m.method==='Runtime.exceptionThrown') errs.push('EXC '+(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text).slice(0,200));
    if(m.method==='Runtime.consoleAPICalled'&&['error','assert'].includes(m.params.type)) errs.push('CONSOLE '+m.params.args.map(a=>a.value||a.description).join(' ').slice(0,200));
    if(m.method==='Log.entryAdded'&&m.params.entry.level==='error') errs.push('LOG '+m.params.entry.text.slice(0,120)+' '+(m.params.entry.url||''));
    if(m.method==='Network.responseReceived'&&m.params.response.status>=400) failed.push(m.params.response.status+' '+m.params.response.url.slice(0,120));
    if(m.method==='Network.loadingFailed') failed.push('FAILED '+m.params.errorText+' '+(m.params.blockedReason||''));
  };
  const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}));});
  await send('Runtime.enable'); await send('Log.enable'); await send('Network.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:u}); await sleep(6000);
  const r=await send('Runtime.evaluate',{expression:`JSON.stringify({title:document.title,videoBtns:document.querySelectorAll('#videolar .vsec').length,firstVideo:(document.querySelector('#videolar .vbaslik')||{}).textContent,tabs:[...document.querySelectorAll('#video-sekmeler button')].map(b=>b.textContent),konya:(document.querySelector('#borsa-tablolar')||{innerText:''}).innerText.includes('14.50'),guncel:(document.getElementById('borsa-guncel')||{}).textContent})`,returnByValue:true});
  console.log(u,'\n  ',r.result.value,'\n  errors:',errs.length?errs:'none','\n  http>=400/failed:',failed.length?failed:'none');
  ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${tgt.id}`);
}
ch.kill();
