const {fs,ROOT,loadV,kart,tarih}=require('./lib.js');
const inFile=process.argv[2]||ROOT+'worker.original.js';
const outFile=process.argv[3]||'/workspace/site-yedek/cloudflare-2026-12-03/build/worker.new.js';
const {src,a,b,V}=loadV(inFile);
const O=JSON.parse(JSON.stringify(V)); // pristine copy for diff
const log=[];
const setS=(k,s)=>{ if(V[k].s===s) return; V[k].s=s; log.push(k); };

// ---------- 1) icerik.json ----------
const raw=V['/haber/icerik.json'].s;
const d=JSON.parse(raw);
if(JSON.stringify(d,null,2)+'\n'!==raw) throw new Error('icerik.json roundtrip');
const nPosts=d.yazilar.length;
// 1a videos
const g=JSON.parse(fs.readFileSync('/workspace/site-yedek/2026-12-02-youtube/icerik-guncel.json','utf8'));
const gv={}; const collect=a=>a.forEach(v=>gv[v.id]=v);
collect(g.videolar); g.videoListeleri.forEach(l=>collect(l.videolar));
const mk=id=>{ if(!gv[id]) throw new Error('title missing '+id); return {id, tur:gv[id].tur, baslik:gv[id].baslik}; };
const have=new Set(); const collect2=a=>a.forEach(v=>have.add(v.id)); collect2(d.videolar); d.videoListeleri.forEach(l=>collect2(l.videolar));
for(const id of ['p_-LQ0c4OpY','Ob0GAHl0dxQ','ZpP1eGK8U30','I9WSOK2vVM0','g4PHrJgVGU4','Fv_H0iXevBQ']) if(have.has(id)) throw new Error('already live '+id);
const L=n=>{const l=d.videoListeleri.find(x=>x.ad===n); if(!l) throw new Error('list '+n); return l;};
d.videolar.unshift(mk('p_-LQ0c4OpY'));
L('Sofradan Tarlaya').videolar.unshift(mk('p_-LQ0c4OpY'),mk('Ob0GAHl0dxQ'),mk('ZpP1eGK8U30'));
L('Çiftçi sorunları').videolar.unshift(mk('I9WSOK2vVM0'),mk('g4PHrJgVGU4'),mk('Fv_H0iXevBQ'));
// 1b borsa
const BUGUN='2026-12-03';
const konya={ad:'Konya Ticaret Borsası',tarih:'TR Hububat Bülteni, 2 Aralık 2026, saat 14.50',kaynak:'https://www.polatliborsa.org.tr/tr-hububat-bulteni/',
 not:'Polatlı Ticaret Borsasının yayımladığı TR Hububat Bülteni’nin Konya sütunundan seçilmiş işlemler. Standart dışı mısırda işlem miktarı 5.948 ton.',
 satirlar:[
 ['Mısır (standart dışı)','10,003','15,251','12,8429'],
 ['Kırmızı sert buğday (2. derece)','19,501','20,205','19,8530'],
 ['Beyaz arpa (1. grup)','15,052','15,704','15,5447'],
 ['Makarnalık buğday (düşük vasıflı)','17,257','17,257','17,2570'],
 ['Makarnalık buğday (standart dışı)','16,953','16,953','16,9530'],
 ['Diğer kırmızı buğday (3. derece)','16,112','16,501','16,2690'],
 ['Diğer beyaz buğday (3. derece)','17,750','17,750','17,7500'],
 ['Beyaz sert buğday (1. derece)','22,711','22,711','22,7110']].map(([urun,enAz,enCok,ort])=>({urun,enAz,enCok,ort}))};
const pol={ad:'Polatlı Ticaret Borsası',tarih:'Günlük bülten, 2 Aralık 2026',kaynak:'https://bulten.polatliborsa.org.tr/gunluk-bulten.html',
 not:'Fiyatlar borsanın resmi günlük bültenindendir (2 Aralık 2026). Miktarların en yükseği düşük vasıflı kırmızı ekmeklik buğdayda (607 ton) ve standart dışı mısırda (593 ton).',
 satirlar:[
 ['Kırmızı ekmeklik buğday (2. derece)','20,51','21,52','21,18'],
 ['Düşük vasıflı kırmızı ekmeklik buğday','16,41','21,87','19,782'],
 ['Düşük vasıflı beyaz ekmeklik buğday','17,47','17,47','17,47'],
 ['Standart dışı buğday','16,37','21,64','19,186'],
 ['Beyaz arpa (1. grup)','15,07','15,25','15,152'],
 ['Beyaz arpa (2. grup)','15,17','15,19','15,186'],
 ['Standart dışı arpa','14,83','14,83','14,83'],
 ['Yulaf (2. grup)','16,61','16,61','16,61'],
 ['Standart dışı mısır','11,15','13,87','12,636']].map(([urun,enAz,enCok,ort])=>({urun,enAz,enCok,ort}))};
const eski={};
for(const [ad,yeni] of [['Konya Ticaret Borsası',konya],['Polatlı Ticaret Borsası',pol]]){
  const i=d.borsa.borsalar.findIndex(x=>x.ad===ad); if(i<0) throw new Error('board '+ad);
  eski[ad]={html:kart(d.borsa.borsalar[i]),obj:d.borsa.borsalar[i]}; d.borsa.borsalar[i]=yeni; eski[ad].yeni=kart(yeni);
}
const eskiBorsaG=d.borsa.guncelleme, eskiG=d.guncelleme;
d.borsa.guncelleme=BUGUN; d.guncelleme=BUGUN;
// 1c internal hrefs in data
let s=JSON.stringify(d,null,2)+'\n';
const reHref=/yazi\.html\?id=([a-z0-9-]+)/g;
let nData=0;
s=s.replace(reHref,(m,x)=>{ if(!V['/yazi/'+x+'.html']) return m; nData++; return 'yazi/'+x+'.html'; });
if(JSON.parse(s).yazilar.length!==nPosts) throw new Error('post count changed');
setS('/haber/icerik.json',s);
// ---------- 2) static prerendered cards ----------
for(const f of ['/index.html','/borsa.html']){
  let h=V[f].s;
  for(const ad of Object.keys(eski)){ if(!h.includes(eski[ad].html)) throw new Error(f+' card '+ad); h=h.split(eski[ad].html).join(eski[ad].yeni); }
  if(f==='/index.html'){ const o='Güncelleme: '+tarih(eskiBorsaG), n='Güncelleme: '+tarih(BUGUN); if(h.split(o).length!==2) throw new Error('guncel str'); h=h.replace(o,n); }
  setS(f,h);
}
// ---------- 3) static articles: internal hrefs ----------
let nStatic=0, nFiles=0;
for(const k of Object.keys(V)){ if(!/^\/yazi\/.*\.html$/.test(k)||V[k].s===undefined) continue;
  let c=0; const t=V[k].s.replace(reHref,(m,x)=>{ if(!V['/yazi/'+x+'.html']) return m; c++; return 'yazi/'+x+'.html'; });
  if(c){ nStatic+=c; nFiles++; setS(k,t); } }
// ---------- 4) blog page ----------
{ const k='/blog/tarimsal-yazilim-pilot-saha-testleri.html'; let h=V[k].s;
  const w='<script id="wix-site-script" src="https://manage.wix.com/_api/headless-business-setup/v1/headless-business/site-script.js" data-client-id="4898efe8-c83c-4dac-8d3f-7ac7946e7be7" async></script>';
  if(h.split(w).length!==2) throw new Error('wix tag'); h=h.replace(w,'');
  const t='<title>Tarımsal yazılımlarda pilot işletme seçimi | TarımPusula</title>'; if(!h.includes(t)) throw new Error('title');
  h=h.replace(t,'<title>Tarımsal yazılımlarda pilot işletme seçimi | Çukurova Defteri</title>'); setS(k,h); }
// ---------- 5) worker code: ?kategori= redirect ----------
let tail=src.slice(b);
const oldL='  const id = url.searchParams.get("id");\n  if (id && /^[a-z0-9-]+$/.test(id) && (yol === "/yazi.html" || yol === "/kategori.html")) {';
const newL='  const id = url.searchParams.get("id") || (yol === "/kategori.html" ? url.searchParams.get("kategori") : null);\n  if (id && /^[a-z0-9-]+$/.test(id) && (yol === "/yazi.html" || yol === "/kategori.html")) {';
if(tail.split(oldL).length!==2) throw new Error('worker redirect anchor');
tail=tail.replace(oldL,newL);
// ---------- assemble ----------
const head=src.slice(0,a);
const decl='var VARLIKLAR = '+JSON.stringify(V)+';\n';
const out=head+decl+tail;
fs.writeFileSync(outFile,out);
// verify: re-evaluate and diff
const chk=loadV(outFile).V;
const changed=[]; for(const k of new Set([...Object.keys(O),...Object.keys(chk)])){ if(JSON.stringify(O[k])!==JSON.stringify(chk[k])) changed.push(k); }
console.log(JSON.stringify({outBytes:out.length,changedCount:changed.length,changed:changed.filter(k=>!k.startsWith('/yazi/')),yaziChanged:changed.filter(k=>k.startsWith('/yazi/')).length,nData,nStatic,nFiles,posts:nPosts,keys:Object.keys(chk).length},null,1));
// confirm unchanged parts of worker code
const o2=src.slice(0,a)===out.slice(0,a);
console.log('head identical',o2,'tail diff only redirect', out.slice(out.indexOf('\n// functions/api/sorun.js'))===tail);
