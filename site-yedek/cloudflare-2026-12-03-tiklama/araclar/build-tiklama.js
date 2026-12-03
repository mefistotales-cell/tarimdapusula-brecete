const {fs,loadV}=require('./lib.js');
const S=require('./seo.js');
const IN='/workspace/site-yedek/cloudflare-2026-12-03-tiklama/cukurovadefteri/worker.original.js';
const OUT='/workspace/tiklama/out/cukurovadefteri.worker.js';
const {src,a,b,V}=loadV(IN);
const O=JSON.parse(JSON.stringify(V));
const SUF=' | Çukurova Defteri';
const log=[];
const eAttr=s=>S.esc(s);
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function getDesc(h){const m=h.match(/<meta name="description" content="(.*?)">/s); if(!m) throw new Error('nodesc'); return m[1];}
// ed: {title?, ogTitle?, desc?}
function edit(k,ed){
  let h=V[k].s; const o=h; const rec={page:k};
  if(ed.title){
    const m=h.match(/<title>(.*?)<\/title>/s); rec.oldTitle=S.dec(m[1]);
    if(!m[1].endsWith(' | Çukurova Defteri')) throw new Error('suffix '+k);
    h=h.replace(m[0],()=>'<title>'+eAttr(ed.title)+SUF+'</title>'); rec.newTitle=ed.title+SUF;
    const og=h.match(/<meta property="og:title" content="(.*?)">/s);
    if(og){ const ot=S.dec(og[1]); rec.oldOgTitle=ot; h=h.replace(og[0],()=>'<meta property="og:title" content="'+eAttr(ed.ogTitle||ed.title)+'">'); rec.newOgTitle=ed.ogTitle||ed.title; }
  }
  if(ed.desc){
    if(ed.desc.length>160) throw new Error('desc long '+k+' '+ed.desc.length);
    const od=getDesc(h); const oldPlain=S.dec(od); rec.oldDesc=oldPlain; rec.newDesc=ed.desc;
    const nd=eAttr(ed.desc);
    h=h.replace('<meta name="description" content="'+od+'">',()=>'<meta name="description" content="'+nd+'">');
    const ogd='<meta property="og:description" content="'+od+'">';
    const stub=h.match(/<meta property="og:description" content="(.*?)">/s);
    if(stub){ h=h.replace(stub[0],()=>'<meta property="og:description" content="'+nd+'">'); }
    // JSON-LD description
    const oj=JSON.stringify(oldPlain).slice(1,-1), nj=JSON.stringify(ed.desc).slice(1,-1);
    const cnt=h.split('"description":"'+oj+'"').length-1;
    if(cnt) h=h.split('"description":"'+oj+'"').join('"description":"'+nj+'"');
    rec.ldDescReplaced=cnt;
  }
  if(h===o) throw new Error('nochange '+k);
  V[k].s=h; log.push(rec);
}
// ---- 1) elle yazilan baslik/aciklamalar
edit('/yazi/2026-11-28-turkiye-tarim-ve-hayvancilik-gundemi.html',{
 title:'TİGEM çiğ süt ihalesi 2 Aralık’ta, tarım bütçesi komisyondan geçti',
 desc:'TİGEM, 2027’de 11 işletmede üretilecek 73.260 ton inek sütünü 2 Aralık’taki ihaleyle satıyor. Tokat’ta çiğ süt desteği kaydı 3 Aralık’a kadar kontrol edilir.'});
edit('/yazi/2026-11-24-tardip-ortak-makine-parki-hibesi.html',{
 desc:'Adana, Hatay, Osmaniye dahil 11 ilde kooperatif ve birliklere ortak makine parkı hibesi: yüzde 90’a kadar, en çok 1,2 milyon dolar. Son gün 23 Aralık.'});
edit('/yazi/2026-11-26-adana-kkyp-17-etap-sozlesme-30-kasim.html',{
 desc:'Adana İl Tarım ve Orman Müdürlüğüne göre yedekten asile geçen KKYP 17. etap yatırımcılarının hibe sözleşme süresi 30 Kasım 2026’da sona erdi.'});
edit('/yazi/2026-11-30-rehber-hayvancilik-destekleri-2026.html',{
 desc:'Birinci dönem buzağı, malak, kuzu ve oğlak desteğinde son başvuru günü 1 Aralık 2026. Kuzu ve oğlakta yavru küpeli, TÜRKVET’e kayıtlı, en az 120 günlük olmalı.'});
edit('/yazi/2026-11-30-rehber-mustahsil-makbuzu-nasil-kesilir.html',{
 desc:'Müstahsil makbuzunu alıcı düzenler. Gelir vergisi kesintisi bitkisel üründe borsada tescilli alımda yüzde 2, tescilsizde yüzde 4. Oranlar ve 2027 değişikliği.'});
edit('/borsa/bugday.html',{
 title:'Buğday fiyatı bugün: Adana, Konya, Polatlı ve Mersin borsası',
 desc:'Adana, Konya, Polatlı borsalarında ve Mersin teslimi listesinde buğday kilosu 15,75 ile 22,24 lira arasında. Her satırın bülten tarihi ve kaynağı tabloda.'});
// rehber sayfalari: kesik aciklamalar
edit('/rehber/1-kg-bugday-kac-tl.html',{desc:'Adana, Mersin, Konya ve Polatlı borsalarında buğday kilogramı sınıfa ve borsaya göre değişir. Fiyatlar her bültenin kendi tarihiyle; market fiyatı değildir.'});
edit('/rehber/baraj-doluluk-oranlari.html',{desc:'Berdan, Pamukluk (MESKİ) ve Adana (ASKİ) baraj doluluk oranları, resmi kurum rakamı ve kaynak tarihiyle. Karaman’daki Ayrancı için güncel rakam doğrulanamadı.'});
edit('/rehber/tarsim-sigortasi.html',{desc:'TARSİM poliçesi, üye sigorta şirketinin yetkili acentesinden yaptırılır. 2026’da primin genel olarak yüzde 50’sini devlet karşılar. Kapsam ve hasar ihbarı.'});
edit('/rehber/hidroponik-arpa-yemi-rehberi.html',{desc:'Hidroponik arpa yemi (arpa çimi) taze yeşil yem sağlar, ama sütü yüzde 70 artırdığına dair kanıt yok. Yapılışı, verimi, artı ve eksileri, küf riski, maliyeti.'});

// ---- 2) og:description kalibi ("Cukurova Defteri yazi kategorileri.") duzelt
const STUB='<meta property="og:description" content="Çukurova Defteri yazı kategorileri.">';
const ogFixed=[];
for(const k of Object.keys(V)){
  if(!k.endsWith('.html')||V[k].s===undefined||k==='/404.html') continue;
  let h=V[k].s; if(!h.includes(STUB)) continue;
  const d=h.match(/<meta name="description" content="(.*?)">/s); if(!d) continue;
  h=h.replace(STUB,()=>'<meta property="og:description" content="'+d[1]+'">');
  V[k].s=h; ogFixed.push(k);
}
// ---- 3) ic baglanti: alt bilgi "Okuyun" listesine kalici rehberler
const FOOT_AT='<li><a href="/tarimda-pusula.html">Tarımda Pusula</a></li>';
const FOOT_ADD=['<li><a href="/rehber/1-kg-bugday-kac-tl.html">1 kg buğday kaç TL?</a></li>','<li><a href="/rehber/tarsim-sigortasi.html">TARSİM sigortası</a></li>','<li><a href="/rehber/baraj-doluluk-oranlari.html">Baraj doluluk oranları</a></li>','<li><a href="/rehber/hidroponik-arpa-yemi-rehberi.html">Hidroponik arpa yemi</a></li>'];
const footFixed=[];
for(const k of Object.keys(V)){
  if(!k.endsWith('.html')||V[k].s===undefined) continue;
  let h=V[k].s; if(!/<h2>Okuyun<\/h2>/.test(h)) continue;
  if(h.split(FOOT_AT).length!==2) throw new Error('foot '+k);
  const ind=h.match(/\n(\s*)<li><a href="\/tarimda-pusula\.html">/)[1];
  h=h.replace(FOOT_AT,()=>FOOT_ADD.join('\n'+ind)+'\n'+ind+FOOT_AT);
  V[k].s=h; footFixed.push(k);
}
// ---- 4) ana sayfa: Kalici rehberler bolumu (sik-sorulanlar oncesi)
{
  const k='/index.html'; let h=V[k].s;
  const MARK='  <!-- sik-sorulanlar -->';
  if(h.split(MARK).length!==2) throw new Error('mark');
  const card=(u,t,o)=>'<article class="haber"><h3><a href="'+u+'">'+t+'</a></h3><p class="ozet">'+o+'</p></article>';
  const sec='  <!-- kalici-rehberler -->\n<section class="bolum" id="kalici-rehberler" aria-labelledby="kr-baslik"><div class="kap"><div class="bolum-bas"><div><h2 id="kr-baslik">Kalıcı rehberler</h2><p>Sık aranan konularda kaynaklı, güncel tutulan sayfalar.</p></div></div><div class="haber-izgara diger">'
   +card('/rehber/1-kg-bugday-kac-tl.html','1 kg buğday kaç TL? Güncel buğday fiyatları','Adana, Mersin, Konya ve Polatlı ticaret borsalarındaki buğday fiyatları, her bültenin kendi tarihiyle. Market fiyatı değil, kilogram başına borsa fiyatıdır.')
   +card('/rehber/tarsim-sigortasi.html','TARSİM sigortası: neyi karşılar, prim desteği, başvuru ve hasar ihbarı','Poliçe, sisteme üye bir sigorta şirketinin yetkili acentesinden yaptırılır. 2026 prim desteği ve kapsam Resmî Gazete’deki Cumhurbaşkanı Kararıyla belirlendi.')
   +card('/rehber/baraj-doluluk-oranlari.html','Adana, Mersin, Konya ve Karaman baraj doluluk oranları','Yalnızca resmi kurumların yayımladığı doluluk rakamları, kaynak tarihiyle. Tarihi ve değeri net olmayan baraj için tahmin yazılmaz.')
   +card('/rehber/hidroponik-arpa-yemi-rehberi.html','Hidroponik arpa yemi: nasıl yapılır, artıları, eksileri ve maliyeti','Arpa çimi nasıl üretilir, sütü yüzde 70 artırdığı iddiası neden kanıtlanmamış, verim, küf riski ve maliyet hesabı; kaynaklarıyla.')
   +'</div></div></section>\n  <!-- /kalici-rehberler -->\n';
  h=h.replace(MARK,()=>sec+MARK); V[k].s=h;
}
// ---- dogrulama
const head=src.slice(0,a), tail=src.slice(b);
const out=head+'var VARLIKLAR = '+JSON.stringify(V)+';\n'+tail;
fs.writeFileSync(OUT,out);
const chk=loadV(OUT); const C=chk.V;
const diff=[]; for(const k of new Set([...Object.keys(O),...Object.keys(C)])){ if(JSON.stringify(O[k])!==JSON.stringify(C[k])) diff.push(k); }
if(chk.src.slice(0,chk.a)!==head||chk.src.slice(chk.b)!==tail) throw new Error('head/tail');
for(const k of diff){ if(!k.endsWith('.html')) throw new Error('non-html changed '+k); }
const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join(),(h.match(/<script[^>]*>/g)||[]).join('|'),(h.match(/<meta name="twitter:image"[^>]*>/g)||[]).join()];
for(const k of diff){ if(JSON.stringify(sig(O[k].s))!==JSON.stringify(sig(C[k].s))) throw new Error('sig '+k); }
for(const k of Object.keys(O)){ if(!(k in C)) throw new Error('lost '+k); }
if(Object.keys(O).length!==Object.keys(C).length) throw new Error('count');
if(C['/sitemap.xml'].s!==O['/sitemap.xml'].s||C['/robots.txt'].s!==O['/robots.txt'].s||C['/haber/icerik.json'].s!==O['/haber/icerik.json'].s) throw new Error('forbidden');
fs.writeFileSync('/workspace/tiklama/out/degisiklikler.json',JSON.stringify({log,ogFixed,footFixed:footFixed.length,changed:diff.length},null,1));
console.log(JSON.stringify({changed:diff.length,log:log.length,ogFixed:ogFixed.length,footFixed:footFixed.length,size:out.length}));
for(const r of log) console.log(r.page,'\n  T:',r.oldTitle,'=>',r.newTitle,'\n  D:',r.oldDesc,'=>',r.newDesc,'(',r.newDesc&&r.newDesc.length,') ld',r.ldDescReplaced);
