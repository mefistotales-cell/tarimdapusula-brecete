const fs=require('fs');
const {apply}=require('./patch.js');
function gunMetni(iso){const a=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];const[y,m,d]=iso.split('-').map(Number);return d+' '+a[m-1]+' '+y;}
function takeOutside(s, ids){
  s=s.replace(/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/g,'§BANT§');
  s=s.replace(/<p class="hal-git">[\s\S]*?<\/p>/,'§GIT§');
  s=s.replace(/<span id="(?:guncel|borsa-guncel|hal-guncel)">[\s\S]*?<\/span>/g,'§G§');
  s=s.replace(/("dateModified":")[^"]+"/g,'$1X"');
  for (const id of ids){
    const re=new RegExp('<div\\b[^>]*id="'+id+'"[^>]*>');
    const m=s.match(re); if(!m) continue;
    let start=m.index+m[0].length, i=start, depth=1;
    while(i<s.length && depth>0){
      const open=s.indexOf('<div',i), close=s.indexOf('</div>',i);
      if(close<0) break;
      if(open>=0 && open<close && /<div[\s>]/.test(s.slice(open,open+5))){depth++; i=open+4;}
      else {depth--; if(depth===0){ s=s.slice(0,start)+'§IC§'+s.slice(close); break;} i=close+6;}
    }
  }
  return s;
}
const B=JSON.parse(fs.readFileSync('/workspace/fiyatlar/2026-12-03/borsa.json','utf8'));
const H=JSON.parse(fs.readFileSync('/workspace/fiyatlar/2026-12-03/hal.json','utf8'));
B.borsalar.find(x=>x.id==='gaziantep').tablolar[0].satirlar[0].enCok='19.90';
H.haller.find(x=>x.id==='adana').satirlar.find(s=>s.urun==='Limon (Enter)').enCok='8.00';
const D={borsa:B,hal:H,ts:{gun:B.gun,gunMetni:gunMetni(B.gun),saat:''}};
const borsa=fs.readFileSync('/tmp/borsa.html','utf8');
const haller=fs.readFileSync('/tmp/haller.html','utf8');
const index=fs.readFileSync('/tmp/index.html','utf8');
const icerik=fs.readFileSync('/tmp/icerik.json','utf8');
const anasayfa=fs.readFileSync('/tmp/anasayfa.js','utf8');
const sitemap=fs.readFileSync('/tmp/sitemap.xml','utf8');
const llms=fs.readFileSync('/tmp/llms.txt','utf8');
const bant=borsa.match(/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/)[0];
const menu='<a href="/borsa.html">Borsa fiyatları</a><a href="/haller.html">Hal fiyatları</a><a href="/konu/x.html">X</a>';
const alt='<li><a href="/borsa.html">Borsa fiyatları</a></li>\n        <li><a href="/haller.html">Hal fiyatları</a></li>';
function dummy(){return {t:'text/html',s:'<html>'+bant+'<nav>'+menu+'</nav><footer>'+alt+'</footer></html>'};}
function page(s){return {t:'text/html; charset=utf-8',s};}
const V={'/borsa.html':page(borsa),'/haller.html':page(haller),'/index.html':page(index),'/haber/icerik.json':{t:'application/json',s:icerik},'/haber/anasayfa.js':{t:'text/javascript',s:anasayfa},'/sitemap.xml':{t:'application/xml',s:sitemap},'/llms.txt':{t:'text/plain',s:llms}};
for(let i=0;i<177;i++) V['/yazi/d'+i+'.html']=dummy();
const before={}; for(const k of Object.keys(V)) before[k]=V[k].s;
const r=apply(V,D);
const changed=Object.keys(V).filter(k=>before[k]!==V[k].s);
console.log('degisen', changed.filter(k=>!k.startsWith('/yazi/')), 'yaziCount', changed.filter(k=>k.startsWith('/yazi/')).length, 'fiyat', r.rapor.fiyatDegisti, 'bant', r.rapor.bantDegisti, 'icerik', r.rapor.icerikFiyatDegisti);
const ticker=/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/g;
const tickerOnly=changed.filter(k=>k.startsWith('/yazi/')).every(k=>before[k].replace(ticker,'§')===V[k].s.replace(ticker,'§'));
console.log('dummy pages ticker-only', tickerOnly);
const ids=['kat-liste','borsa-tablolar','hal-tablolar'];
for (const k of ['/borsa.html','/haller.html','/index.html']) {
  const A=takeOutside(before[k],ids), B=takeOutside(V[k].s,ids);
  console.log(k, 'outside price regions identical:', A===B);
  if(A!==B){
    for(let i=0;i<Math.min(A.length,B.length);i++) if(A[i]!==B[i]){console.log('at',i, JSON.stringify(A.slice(i-60,i+80)), JSON.stringify(B.slice(i-60,i+80))); break;}
  }
}
console.log('diger same', V['/borsa.html'].s.split('Diğer borsa ve kurum fiyatları')[1]===borsa.split('Diğer borsa ve kurum fiyatları')[1]);
console.log('anasayfa untouched', V['/haber/anasayfa.js'].s===anasayfa);
console.log('sitemap untouched', V['/sitemap.xml'].s===sitemap);
console.log('llms untouched', V['/llms.txt'].s===llms);
console.log('new gaziantep 19,90 on borsa', V['/borsa.html'].s.includes('19,90'));
console.log('new limon 8,00 on haller', /Limon \(Enter\)[\s\S]{0,200}8,00/.test(V['/haller.html'].s));
console.log('ticker has 19,90', V['/yazi/d0.html'].s.includes('19,90'));
const mid={}; for(const k of Object.keys(V)) mid[k]=V[k].s;
const r2=apply(V,D);
const ch2=Object.keys(V).filter(k=>mid[k]!==V[k].s);
console.log('pass2 keys', ch2, 'fiyatDegisti', r2.rapor.fiyatDegisti, 'degisen', r2.rapor.degisen);
