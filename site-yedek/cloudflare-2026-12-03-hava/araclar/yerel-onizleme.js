const http=require('http'),fs=require('fs');
const ok=n=>fs.readFileSync(__dirname+'/'+n);
function tasiHava(h){
  const blok=ok('blok.html').toString('utf8').trim();
  h=h.replace(/<!-- hava-kutusu -->[\s\S]*?<!-- \/hava-kutusu -->\n?/g,'');
  h=h.replace(/<link rel="stylesheet" href="\/haber\/hava\.css[^"]*">\n?/g,'');
  h=h.replace(/<script src="\/haber\/hava\.js[^"]*" defer><\/script>\n?/g,'');
  const imza='<div class="manset-yan" id="manset-yan">';
  const i=h.indexOf(imza);
  if(i<0) throw new Error('manset-yan yok');
  const kapanis='\n    </div>\n  </section>';
  const j=h.indexOf(kapanis,i);
  if(j<0) throw new Error('kapanis yok');
  h=h.slice(0,j)+'\n'+blok+h.slice(j);
  h=h.replace(/<link rel="stylesheet" href="\/haber\/anasayfa\.css[^"]*">/, m=>m+'\n<link rel="stylesheet" href="/haber/hava.css?v=2">');
  h=h.replace(/<script src="\/haber\/anasayfa\.js[^"]*" defer><\/script>/, m=>m+'\n<script src="/haber/hava.js?v=2" defer></script>');
  return h;
}
http.createServer(async(q,r)=>{
 const p=q.url.split('?')[0];
 if(p==='/haber/hava.css'){r.writeHead(200,{'content-type':'text/css','cache-control':'no-store'});return r.end(ok('hava.css'));}
 if(p==='/haber/hava.js'){r.writeHead(200,{'content-type':'text/javascript','cache-control':'no-store'});return r.end(ok('hava.js'));}
 const u='https://www.cukurovadefteri.com'+q.url;
 const x=await fetch(u);const b=Buffer.from(await x.arrayBuffer());
 if(p==='/'||p==='/index.html'){
  let h=tasiHava(b.toString('utf8'));
  r.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});return r.end(h);
 }
 r.writeHead(x.status,{'content-type':x.headers.get('content-type')||'application/octet-stream','cache-control':'no-store'});r.end(b);
}).listen(8931,()=>console.log('port 8931'));
