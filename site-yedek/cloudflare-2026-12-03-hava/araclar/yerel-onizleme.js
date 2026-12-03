// Yerelde sınama: canlı ana sayfa + yama, /api/hava gerçek kaynaklardan.
const http=require('http'),fs=require('fs');
const code='var __name=(f)=>f;\n'+fs.readFileSync(__dirname+'/hava-worker.js','utf8')+'\nreturn havaUret;';
const havaUret=new Function(code)();
let cache=null;
const css=fs.readFileSync(__dirname+'/hava.css'),js=fs.readFileSync(__dirname+'/hava.js'),blok=fs.readFileSync(__dirname+'/blok.html','utf8').trim();
http.createServer(async(q,r)=>{
 const p=q.url.split('?')[0];
 if(p==='/api/hava'){ if(!cache||Date.now()-cache.t>18e5) cache={t:Date.now(),v:await havaUret()}; r.writeHead(200,{'content-type':'application/json'});return r.end(JSON.stringify(cache.v));}
 if(p==='/haber/hava.css'){r.writeHead(200,{'content-type':'text/css'});return r.end(css);}
 if(p==='/haber/hava.js'){r.writeHead(200,{'content-type':'text/javascript'});return r.end(js);}
 const u='https://www.cukurovadefteri.com'+q.url;
 const x=await fetch(u);const b=Buffer.from(await x.arrayBuffer());
 if(p==='/'||p==='/index.html'){let h=b.toString('utf8');
  h=h.replace('  <section class="bolum" id="ciftcinin-sesi"',blok+'\n  <section class="bolum" id="ciftcinin-sesi"');
  h=h.replace('</head>','<link rel="stylesheet" href="/haber/hava.css"><script src="/haber/hava.js" defer></script></head>');
  r.writeHead(200,{'content-type':'text/html; charset=utf-8'});return r.end(h);}
 r.writeHead(x.status,{'content-type':x.headers.get('content-type')||'application/octet-stream'});r.end(b);
}).listen(8931,()=>console.log('port 8931'));
