const http=require('http');const {loadV}=require('./lib.js');
const {V}=loadV(process.argv[2]);const port=+process.argv[3]||8791;
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
 const e=V[p]||V[p.replace(/\/$/,'')]||V[p+'.html'];
 if(!e){r.writeHead(404,{'content-type':'text/plain'});return r.end('yok '+p);}
 r.writeHead(200,{'content-type':e.t||'text/plain','cache-control':'no-store'});r.end(e.b?Buffer.from(e.b,'base64'):e.s);}).listen(port,()=>console.log('port',port));
