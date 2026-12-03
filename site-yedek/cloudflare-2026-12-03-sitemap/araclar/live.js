async () => {
  const DRY=false; const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
  const applySitemaps=(function(){ function applySitemaps(V) {
  var SITE = 'https://www.cukurovadefteri.com';
  var path = '/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html';
  var url = SITE + path;
  var title = "Çiftçiye 2027'de 325 milyar lira finansman sübvansiyonu, narenciyede Uzak Doğu çağrısı: 3 Aralık tarım gündemi";
  var xmlTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  var ANCHOR = SITE + '/yazi/2026-12-02-adana-kuvvetli-saganak-uretici-tedbir.html';
  var keys = ['/sitemap.xml', '/haber/haber-haritasi.xml', '/haber/yazilar-sitemap.txt'];
  for (var i = 0; i < keys.length; i++) {
    if (!V[keys[i]] || typeof V[keys[i]].s !== 'string') throw new Error('eksik ' + keys[i]);
  }
  function forbid(s, what) {
    if (s.indexOf('/hal/adana') >= 0) throw new Error('hal/adana var: ' + what);
  }

  var sm = V['/sitemap.xml'].s;
  forbid(sm, 'sitemap');
  if (sm.indexOf(url) >= 0) throw new Error('yazı zaten sitemap.xml içinde');
  if (sm.indexOf(SITE + '/haller.html') < 0) throw new Error('haller.html sitemap.xml içinde yok; eklenmeliydi');
  if (sm.indexOf(SITE + '/borsa.html') < 0) throw new Error('borsa.html sitemap.xml içinde yok; eklenmeliydi');
  var smBefore = '<url><loc>' + ANCHOR + '</loc>';
  if (sm.split(smBefore).length !== 2) throw new Error('sitemap çapa');
  var smEntry = '<url><loc>' + url + '</loc><lastmod>2026-12-03</lastmod></url>\n';
  sm = sm.replace(smBefore, smEntry + smBefore);
  if (!sm.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')) throw new Error('sitemap baş');
  if (!sm.endsWith('</urlset>\n')) throw new Error('sitemap son');

  var hh = V['/haber/haber-haritasi.xml'].s;
  forbid(hh, 'haber-haritasi');
  if (hh.indexOf(url) >= 0) throw new Error('yazı zaten haber-haritasi.xml içinde');
  var hhMark = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n';
  if (hh.indexOf('<?xml version="1.0" encoding="UTF-8"?>\n' + hhMark) !== 0) throw new Error('haber-haritasi baş');
  var news = '<url><loc>' + url + '</loc><news:news><news:publication><news:name>Çukurova Defteri</news:name><news:language>tr</news:language></news:publication><news:publication_date>2026-12-03</news:publication_date><news:title>' + xmlTitle + '</news:title></news:news></url>\n';
  hh = hh.replace(hhMark, hhMark + news);
  if (!hh.endsWith('</urlset>\n')) throw new Error('haber-haritasi son');

  var ys = V['/haber/yazilar-sitemap.txt'].s;
  forbid(ys, 'yazilar-sitemap');
  if (ys.indexOf(url) >= 0) throw new Error('yazı zaten yazilar-sitemap.txt içinde');
  if (ys.indexOf(SITE + '/haller.html') >= 0) throw new Error('haller.txt beklenmiyor');
  var ysBefore = ANCHOR + '\n';
  if (ys.split(ysBefore).length !== 2) throw new Error('yazilar çapa');
  ys = ys.replace(ysBefore, url + '\n' + ysBefore);
  if (!ys.endsWith('\n')) throw new Error('yazilar son');

  function set(k, s) {
    var t = V[k].t;
    V[k] = { t: t, s: s };
  }
  set('/sitemap.xml', sm);
  set('/haber/haber-haritasi.xml', hh);
  set('/haber/yazilar-sitemap.txt', ys);
  return { changed: keys.slice(), url: url, smCount: sm.split('<loc>').length - 1, hhCount: hh.split('<loc>').length - 1, ysCount: ys.trim().split(/\n/).length };
}

    return applySitemaps; })();
  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/content/v2`});
  if(typeof r!=='string') return {aborted:'icerik string degil'};
  const bnd=r.slice(2,r.indexOf('\r\n')); const parts=r.split('\r\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length};
  const p0=parts[0]; const src=p0.slice(p0.indexOf('\r\n\r\n')+4);
  const a=src.indexOf('var VARLIKLAR = '); const b=src.indexOf('\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi'};
  const semi=src.lastIndexOf('};',b);
  if(semi<0||src[semi+1]!==';') return {aborted:'VARLIKLAR sonu bulunamadi'};
  const e=semi+1;
  const V=JSON.parse(src.slice(a+16,e));
  if(src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+src.slice(e)!==src) return {aborted:'roundtrip tutmuyor'};
  const before={}; for(const k of Object.keys(V)) before[k]=JSON.stringify(V[k]);
  const liveSha=await sha(src);
  const hasPost=!!V['/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html'];
  const hasHaller=!!V['/haller.html'];
  const hasHalAdana=!!V['/hal/adana.html'];
  const res=applySitemaps(V);
  const all=Object.keys(V).filter(k=>before[k]!==JSON.stringify(V[k])).sort();
  const added=Object.keys(V).filter(k=>!(k in before));
  const expected=["/sitemap.xml","/haber/haber-haritasi.xml","/haber/yazilar-sitemap.txt"].slice().sort();
  if(JSON.stringify(all)!==JSON.stringify(expected)) return {aborted:'degisen anahtarlar beklenenden farkli',all,expected,added};
  if(added.length) return {aborted:'yeni anahtar',added};
  const types={};
  for(const k of all){ types[k]={from:JSON.parse(before[k]).t, to:V[k].t}; if(types[k].from!==types[k].to) return {aborted:'content-type degisti '+k,types}; }
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+src.slice(e);
  const outSha=await sha(out);
  const info={liveDeployment:dep0.id, liveVersion:dep0.versions, created:dep0.created_on, liveSha, outSha, changed:all, added, hasPost, hasHaller, hasHalAdana, smCount:res.smCount, hhCount:res.hhCount, ysCount:res.ysCount, srcLen:src.length, outLen:out.length, types};
  if(DRY) return {dry:true,...info};
  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id};
  const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',keep_bindings:['secret_text'],annotations:{'workers/message':"Sitemap 3 Aralik: yeni yazi sitemap.xml, haber-haritasi.xml, yazilar-sitemap.txt (haller ve borsa zaten vardi)"}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
  const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2=await getDep();
  return {ok:put.success, errors:put.errors, bindings:set.bindings, compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, createdNew:d2.created_on, ...info};
}