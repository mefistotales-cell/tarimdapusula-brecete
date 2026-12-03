const fs=require('fs');
const {apply}=require('./patch.js');
function gunMetni(iso){const a=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];const[y,m,d]=iso.split('-').map(Number);return d+' '+a[m-1]+' '+y;}
const B=JSON.parse(fs.readFileSync('/workspace/fiyatlar/2026-12-03/borsa.json','utf8'));
const H=JSON.parse(fs.readFileSync('/workspace/fiyatlar/2026-12-03/hal.json','utf8'));
const D={borsa:B,hal:H,ts:{gun:B.gun,gunMetni:gunMetni(B.gun),saat:(B.olusturma||'').slice(11,16)}};

function page(s){return {t:'text/html; charset=utf-8',s};}
function text(s,t){return {t:t||'application/json',s};}
const borsa=fs.readFileSync('/tmp/borsa.html','utf8');
const haller=fs.readFileSync('/tmp/haller.html','utf8');
const index=fs.readFileSync('/tmp/index.html','utf8');
const icerik=fs.readFileSync('/tmp/icerik.json','utf8');
const anasayfa=fs.readFileSync('/tmp/anasayfa.js','utf8');
const sitemap=fs.readFileSync('/tmp/sitemap.xml','utf8');
const llms=fs.readFileSync('/tmp/llms.txt','utf8');
// ticker template from borsa
const bant=borsa.match(/<ul class="bant-liste" id="piyasa-bant">[\s\S]*?<\/ul>/)[0];
const menu='<a href="/borsa.html">Borsa fiyatları</a><a href="/haller.html">Hal fiyatları</a><a href="/konu/x.html">X</a>';
const alt='<li><a href="/borsa.html">Borsa fiyatları</a></li>\n        <li><a href="/haller.html">Hal fiyatları</a></li>';
function dummy(i){return page('<html><ul class="bant-liste" id="piyasa-bant">'+bant.slice(bant.indexOf('>')+1)+'</ul><nav>'+menu+'</nav><footer>'+alt+'</footer></html>');}

const V={
  '/borsa.html':page(borsa),
  '/haller.html':page(haller),
  '/index.html':page(index),
  '/haber/icerik.json':text(icerik,'application/json'),
  '/haber/anasayfa.js':text(anasayfa,'text/javascript'),
  '/sitemap.xml':text(sitemap,'application/xml'),
  '/llms.txt':text(llms,'text/plain')
};
for(let i=0;i<177;i++) V['/yazi/d'+i+'.html']=dummy(i);

function snap(V){const o={};for(const k of Object.keys(V)) o[k]=JSON.stringify(V[k]);return o;}
const before=snap(V);
const r1=apply(V,D);
const mid=snap(V);
const changed=Object.keys(V).filter(k=>before[k]!==mid[k]);
console.log('pass1 degisen', r1.rapor.degisen, 'yeni', r1.rapor.yeni, 'fiyat', r1.rapor.fiyatDegisti, 'icerik', r1.rapor.icerikFiyatDegisti, 'bant', r1.rapor.bantDegisti, 'sayac', JSON.stringify(r1.rapor.sayac));
console.log('pass1 keys', changed);

// design chrome still there
for (const k of ['/borsa.html','/haller.html','/index.html']) {
  const s=V[k].s;
  const flags={
    duzen9:/anasayfa\.css\?v=duzen9/.test(s),
    cerez6:/cerez-bandi\.js\?v=6/.test(s),
    atla:/class="atla"/.test(s)||/id="icerik"/.test(s),
    h2card:k==='/index.html'||/<div class="borsa-kart" id="[^"]+"><h2>/.test(s),
    region:k==='/index.html'||/role="region"/.test(s),
    padLive:k==='/index.html'||/padding:\.4rem 0/.test(s),
    padNew:/padding-block:13px/.test(s)
  };
  console.log(k, flags);
}
// Diğer preserved including entity
const d0=borsa.split('Diğer borsa ve kurum fiyatları')[1];
const d1=V['/borsa.html'].s.split('Diğer borsa ve kurum fiyatları')[1];
console.log('diger identical', d0===d1, 'entity still', V['/borsa.html'].s.includes('2026&#39;da'));
console.log('anasayfa.js untouched', V['/haber/anasayfa.js'].s===anasayfa);
console.log('css versions on index', (V['/index.html'].s.match(/anasayfa\.js\?v=[^"]+/)||[])[0]);

const r2=apply(V,D);
const after=snap(V);
const changed2=Object.keys(V).filter(k=>mid[k]!==after[k]);
console.log('pass2 degisen', r2.rapor.degisen, 'yeni', r2.rapor.yeni, 'fiyat', r2.rapor.fiyatDegisti, 'keys', changed2);
