async () => {
  const DRY=false;
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const EXPECTED_DEP="e48f3687-6e91-4a93-a71a-8526db5d0c33";
  const EXPECTED_VER="1b243aff-4959-4510-a30f-31e2d529893f";
  const YAMALAR={"/borsa.html": [["<title>Borsa fiyatları bugün: Adana, Mersin, Konya, Gaziantep | Çukurova Defteri</title>", "<title>Borsa fiyatları bugün: Mersin teslimi fiyatlar | Çukurova Defteri</title>"], ["<meta name=\"description\" content=\"Adana, Mersin, Konya ve Gaziantep ticaret borsalarında buğday, arpa, mısır ve soya fiyatları: en düşük, en yüksek, ortalama TL/kg; bülten tarihi ve kaynağıyla.\">", "<meta name=\"description\" content=\"Mersin teslimi fiyatlar; Adana, Konya ve Gaziantep borsalarında buğday, arpa, mısır ve soya fiyatları. En düşük, en yüksek ve ortalama TL/kg, bülten tarihiyle.\">"], ["<meta property=\"og:title\" content=\"Borsa fiyatları bugün: Adana, Mersin, Konya, Gaziantep | Çukurova Defteri\">", "<meta property=\"og:title\" content=\"Borsa fiyatları bugün: Mersin teslimi fiyatlar | Çukurova Defteri\">"], ["<meta property=\"og:description\" content=\"Adana, Mersin, Konya ve Gaziantep ticaret borsalarında buğday, arpa, mısır ve soya fiyatları: en düşük, en yüksek, ortalama TL/kg; bülten tarihi ve kaynağıyla.\">", "<meta property=\"og:description\" content=\"Mersin teslimi fiyatlar; Adana, Konya ve Gaziantep borsalarında buğday, arpa, mısır ve soya fiyatları. En düşük, en yüksek ve ortalama TL/kg, bülten tarihiyle.\">"], ["<h1 id=\"kat-baslik\">Borsa fiyatları: Adana, Mersin, Konya, Gaziantep</h1>", "<h1 id=\"kat-baslik\">Borsa fiyatları: Mersin teslimi fiyatlar, Adana, Konya, Gaziantep</h1>"], ["<p class=\"kat-ozet\" id=\"kat-ozet\">Adana, Mersin, Konya ve Gaziantep ticaret borsalarının son yayımlanan bültenlerinden buğday, arpa, mısır, çavdar, yulaf ve soya fiyatları. Fiyatlar TL/kg; her tablonun altında bültenin tarihi ve kaynağı var. Bir ürün bültende yer almıyorsa kartta yazar, rakam tahmin edilmez. Son güncelleme: 3 Aralık 2026, saat 13.34.<br>Sebze ve meyve için: <a href=\"/haller.html\">Hal fiyatları</a><br>Ürüne göre: <a href=\"/borsa/misir.html\">Mısır fiyatı</a> · <a href=\"/borsa/pamuk.html\">Pamuk fiyatı</a> · <a href=\"/borsa/bugday.html\">Buğday fiyatı</a> · <a href=\"/borsa/arpa.html\">Arpa fiyatı</a></p>", "<p class=\"kat-ozet\" id=\"kat-ozet\">Mersin teslimi fiyatlar <a href=\"#mersin\">Mersin Ticaret Borsası</a> kartında, borsanın kendi tarihli bülteninden. Adana, Konya ve Gaziantep ticaret borsalarının son bültenlerinde de buğday, arpa, mısır, çavdar, yulaf ve soya fiyatları var. Fiyatlar TL/kg; her tablonun altında bültenin tarihi ve kaynağı var. Bir ürün bültende yer almıyorsa kartta yazar, rakam tahmin edilmez. Son güncelleme: 3 Aralık 2026, saat 13.34.<br>Sebze ve meyve için: <a href=\"/haller.html\">Hal fiyatları</a><br>Ürüne göre: <a href=\"/borsa/misir.html\">Mısır fiyatı</a> · <a href=\"/borsa/pamuk.html\">Pamuk fiyatı</a> · <a href=\"/borsa/bugday.html\">Buğday fiyatı</a> · <a href=\"/borsa/arpa.html\">Arpa fiyatı</a></p>"], ["<p class=\"hal-git\"><a href=\"#adana\">Adana</a><a href=\"#mersin\">Mersin</a><a href=\"#konya\">Konya</a><a href=\"#gaziantep\">Gaziantep</a></p>", "<p class=\"hal-git\"><a href=\"#adana\">Adana</a><a href=\"#mersin\">Mersin teslimi fiyatlar</a><a href=\"#konya\">Konya</a><a href=\"#gaziantep\">Gaziantep</a></p>"], ["\"name\":\"Borsa fiyatları bugün: Adana, Mersin, Konya, Gaziantep (3 Aralık 2026)\"", "\"name\":\"Borsa fiyatları bugün: Mersin teslimi fiyatlar (3 Aralık 2026)\""], ["\"description\":\"Adana, Mersin, Konya ve Gaziantep ticaret borsalarında buğday, arpa, mısır ve soya fiyatları: en düşük, en yüksek, ortalama TL/kg; bülten tarihi ve kaynağıyla.\"", "\"description\":\"Mersin teslimi fiyatlar; Adana, Konya ve Gaziantep borsalarında buğday, arpa, mısır ve soya fiyatları. En düşük, en yüksek ve ortalama TL/kg, bülten tarihiyle.\""]], "/index.html": [["Adana, Mersin, Konya ve Gaziantep ticaret borsalarının hububat ve soya fiyatları; Polatlı, Et ve Süt Kurumu ve Ulusal Süt Konseyi kartları da kendi bülten tarihleriyle.", "Adana, Konya ve Gaziantep ticaret borsalarının hububat ve soya fiyatları; <a href=\"/borsa.html#mersin\">Mersin teslimi fiyatlar</a> ayrı kartta. Polatlı, Et ve Süt Kurumu ve Ulusal Süt Konseyi kartları da kendi bülten tarihleriyle."]], "/borsa/bugday.html": [["ve Mersin teslimi fiyat listesinde buğday kilosu", "ve <a href=\"/borsa.html#mersin\">Mersin teslimi fiyatlar</a> listesinde buğday kilosu"]], "/rehber/1-kg-bugday-kac-tl.html": [["güncel tablolar <a href=\"/borsa.html\">borsa sayfasındadır</a>. Yalnızca buğday", "güncel tablolar <a href=\"/borsa.html\">borsa sayfasındadır</a>. <a href=\"/borsa.html#mersin\">Mersin teslimi fiyatlar</a> da o sayfadaki Mersin kartında. Yalnızca buğday"]], "/haller.html": [["Hububat ve soya için: <a href=\"/borsa.html\">Borsa fiyatları</a></p>", "Hububat ve soya için: <a href=\"/borsa.html\">Borsa fiyatları</a> · <a href=\"/borsa.html#mersin\">Mersin teslimi fiyatlar</a></p>"]]};
  const KORUNAN=["/sitemap.xml","/robots.txt","/haber/rss.xml","/haber/icerik.json","/haber/sablon.js","/haber/anasayfa.js","/haber/anasayfa.css","/haber/reklam.js","/cerez-bandi.js"];
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];

  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/content/v2`});
  if(typeof r!=='string') return {aborted:'icerik string degil', dep0:dep0.id};
  const bnd=r.slice(2,r.indexOf('\r\n'));
  const parts=r.split('\r\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length, dep0:dep0.id};
  const p0=parts[0];
  const src=p0.slice(p0.indexOf('\r\n\r\n')+4);
  const a=src.indexOf('var VARLIKLAR = ');
  const b=src.indexOf('\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi', dep0:dep0.id};
  let e=src.lastIndexOf('};',b)+1;
  let V;
  try { V=JSON.parse(src.slice(a+16,e)); }
  catch (err) {
    try { V=new Function(src.slice(a,b)+'; return VARLIKLAR;')(); e=b; }
    catch (err2) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err), msg2:String(err2), dep0:dep0.id}; }
  }
  const liveSha=await sha(src);
  const beforeKeys=Object.keys(V);
  const once0={}; for(const k of beforeKeys) once0[k]=JSON.stringify(V[k]);
  const korunan0={}; for(const k of KORUNAN) korunan0[k]=V[k] && V[k].s;

  const beklenen=Object.keys(YAMALAR);
  for(const k of beklenen){
    if(!V[k] || typeof V[k].s!=='string') return {aborted:'sayfa yok', k, dep0:dep0.id};
  }

  function idIc(s, id){
    const needle='id="'+id+'"';
    const i=s.indexOf(needle);
    if(i<0) return null;
    const open=s.lastIndexOf('<', i);
    const openEnd=s.indexOf('>', i)+1;
    let depth=1, j=openEnd;
    while(depth && j<s.length){
      const no=s.indexOf('<div', j);
      const nc=s.indexOf('</div>', j);
      if(nc<0) return null;
      if(no>=0 && no<nc){ depth++; j=no+4; }
      else { depth--; j=nc+6; }
    }
    return s.slice(openEnd, j-6);
  }
  const borsaListe0=idIc(V['/borsa.html'].s,'kat-liste');
  const hallerListe0=idIc(V['/haller.html'].s,'kat-liste');
  const indexBorsa0=idIc(V['/index.html'].s,'borsa-tablolar');
  const indexHal0=idIc(V['/index.html'].s,'hal-tablolar');
  const canon0=(V['/borsa.html'].s.match(/<link rel="canonical" href="[^"]*">/)||[])[0];
  const robots0=(V['/borsa.html'].s.match(/<meta name="robots" content="[^"]*">/)||[])[0];
  if(!borsaListe0||!hallerListe0||!indexBorsa0||!canon0) return {aborted:'fiyat bolgesi veya canonical bulunamadi', dep0:dep0.id};

  const eksik=[];
  for(const k of beklenen){
    let s=V[k].s;
    for(const [from,to] of YAMALAR[k]){
      const n=s.split(from).length-1;
      if(n!==1) eksik.push(k+' :: '+from.slice(0,80)+' (n='+n+')');
      else s=s.split(from).join(to);
    }
    V[k].s=s;
  }
  if(eksik.length) return {aborted:'beklenen metin yok veya tek degil', eksik, dep0:dep0.id};

  if(idIc(V['/borsa.html'].s,'kat-liste')!==borsaListe0) return {aborted:'/borsa.html fiyat bolgesi degisti'};
  if(idIc(V['/haller.html'].s,'kat-liste')!==hallerListe0) return {aborted:'/haller.html fiyat bolgesi degisti'};
  if(idIc(V['/index.html'].s,'borsa-tablolar')!==indexBorsa0) return {aborted:'index borsa kartlari degisti'};
  if(idIc(V['/index.html'].s,'hal-tablolar')!==indexHal0) return {aborted:'index hal kartlari degisti'};
  const canon1=(V['/borsa.html'].s.match(/<link rel="canonical" href="[^"]*">/)||[])[0];
  const robots1=(V['/borsa.html'].s.match(/<meta name="robots" content="[^"]*">/)||[])[0];
  if(canon1!==canon0) return {aborted:'canonical degisti', canon0, canon1};
  if(robots1!==robots0) return {aborted:'robots degisti'};
  if((V['/borsa.html'].s||'').indexOf('https://www.cukurovadefteri.com/borsa.html')<0) return {aborted:'borsa url kayboldu'};
  if((V['/borsa.html'].s||'').indexOf('Mersin teslimi fiyatlar')<0) return {aborted:'yeni borsa basligi yok'};
  if((V['/index.html'].s||'').indexOf('/borsa.html#mersin')<0) return {aborted:'anasayfa ici baglanti yok'};

  const afterKeys=Object.keys(V);
  if(afterKeys.length!==beforeKeys.length) return {aborted:'anahtar sayisi degisti', before:beforeKeys.length, after:afterKeys.length};
  const degisen=afterKeys.filter(k=>once0[k]!==JSON.stringify(V[k])).sort();
  if(JSON.stringify(degisen)!==JSON.stringify(beklenen.slice().sort())) return {aborted:'beklenmeyen degisen anahtarlar', degisen, beklenen};

  for(const k of KORUNAN){
    if((V[k] && V[k].s)!==korunan0[k]) return {aborted:k+' degisti'};
  }
  const tail=src.slice(b);
  if(tail.indexOf('export {')<0 || tail.indexOf('Posta')<0 || tail.indexOf('worker_default as default')<0){
    return {aborted:'Posta export kayboldu (kaynak kuyruk)'};
  }
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+tail;
  if(out.indexOf("fetch('/api/sorun'")<0) return {aborted:'worker /api/sorun kaybetti'};
  if(out.indexOf('functions/api/sorun.js')<0) return {aborted:'sorun fonksiyonu kayboldu'};
  if(out.indexOf('export {')<0 || out.indexOf('Posta')<0) return {aborted:'Posta export kayboldu (cikis)'};
  const outSha=await sha(out);
  const info={
    liveDeployment:dep0.id,
    liveVersion:dep0.versions,
    liveMessage:dep0.annotations&&dep0.annotations['workers/message'],
    created:dep0.created_on,
    expectedDep:EXPECTED_DEP,
    expectedVer:EXPECTED_VER,
    baselineChanged:dep0.id!==EXPECTED_DEP || !((dep0.versions||[])[0]&&dep0.versions[0].version_id===EXPECTED_VER),
    liveSha, outSha,
    srcLen:src.length, outLen:out.length,
    keys:beforeKeys.length,
    degisen
  };
  if(info.baselineChanged) return {aborted:'canli dagitim beklenen degil, durdum', ...info};
  if(DRY) return {dry:true, ...info};

  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id, ...info};

  const metadata={
    main_module:'worker.js',
    compatibility_date:'2026-11-01',
    keep_bindings:['secret_text'],
    annotations:{'workers/message':"Mersin teslimi fiyatlar borsa sayfasinda one cikarildi"}
  };
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  return {
    ok:put.success,
    errors:put.errors,
    bindings:(set.bindings||[]).map(b=>({type:b.type,name:b.name})),
    compatibility_date:set.compatibility_date,
    newDeployment:d2.id,
    newVersions:d2.versions,
    newMessage:d2.annotations&&d2.annotations['workers/message'],
    created:d2.created_on,
    ...info
  };
}
