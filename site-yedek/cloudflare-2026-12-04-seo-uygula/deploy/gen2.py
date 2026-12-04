import json,base64,re
ID_G='2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat'
ID_N='2026-12-04-narenciye-meclis-arastirma-onerisi'
ID_T='2026-12-04-tim-yas-meyve-sebze-ihracat-kasim'
ID_R='2026-12-04-rusya-bugday-ihracat-turkiye-ithalat'
ID_F='2026-12-04-fao-gubre-fiyatlari-fosfat-azot'
SITE='https://www.cukurovadefteri.com'
NAR_T='Narenciye fiyatları ve ihracatı: Meclis araştırma önerisi reddedildi'
NAR_D='Meclis narenciye fiyatları ve narenciye ihracatı için araştırma önerisini reddetti. Bilici DFİF ve yeni pazar, Kılıç kilo başına en az 5 lira destek istedi.'
GUN_D='Meclis narenciye fiyatları ve narenciye ihracatı için araştırma önerisini reddetti. TİM: yaş meyve sebze ihracatı kasımda yüzde 30,7 düştü. TMO, FAO, TÜİK.'
assert len(NAR_D)<=160 and len(GUN_D)<=160
H2S=[("<div class=\"govde\"><p>TBMM Genel Kurulu 3 Aralık&#39;ta","Narenciye ve Meclis",True),
("<p>Dış ticaret verisi de aynı yönü gösteriyor.","Kasım ihracatı",False),
("<p>Buğdayda TMO&#39;nun ithal ekmeklik buğday","Buğday, TMO ve Adana borsası",False),
("<p>Dünya buğday piyasasında gündemi Rusya belirliyor.","Dünya buğday ve pamuk piyasaları",False),
("<p>Girdi tarafında FAO&#39;nun 19 Kasım","Gübre ve girdi maliyeti",False),
("<p>TÜİK kasım enflasyonunu açıkladı","Enflasyon ve Tarım-ÜFE",False),
("<p>Resmî Gazete&#39;nin 4 Aralık tarihli sayısında","Mevzuat ve takvim",False),
("<p><b>Güncelleme, 4 Aralık.</b>","Güncellemeler",False)]
pages=[
 dict(id=ID_G,pub='2026-12-04T08:03:38+03:00',mod='NOW',title=None,desc=GUN_D,h2=H2S,seo='4 Aralık tarım gündemi: yaş meyve sebze ihracatı yüzde 30,7 düştü'),
 dict(id=ID_N,pub='2026-12-04T09:04:15+03:00',mod='NOW',title=NAR_T,desc=NAR_D,h2=[],seo=NAR_T),
 dict(id=ID_T,pub='2026-12-04T09:04:15+03:00',mod='2026-12-04T09:04:15+03:00',title=None,desc=None,h2=[],seo='Yaş meyve sebze ihracatı kasımda yüzde 30,7 düştü'),
 dict(id=ID_R,pub='2026-12-04T09:04:15+03:00',mod='2026-12-04T09:04:15+03:00',title=None,desc=None,h2=[],seo='Rusya buğday ihracatı 34,4 milyon ton, Türkiye ithalatı düştü'),
 dict(id=ID_F,pub='2026-12-04T09:04:15+03:00',mod='2026-12-04T09:04:15+03:00',title=None,desc=None,h2=[],seo='FAO gübre fiyatları: fosfat yüksek, azot geriledi'),
]
og={p['id']:base64.b64encode(open(f"og/{p['id']}.jpg",'rb').read()).decode() for p in pages}
js=r'''async () => {
  const DRY = __DRY__;
  const A = 'a48b67cc313c48d75bdcb3893d543a25', W = 'cukurovadefteri';
  const EXPECTED_DEP = 'aa96fd74-ff3e-4c4b-9955-dd0a0d17e146';
  const SITE = 'https://www.cukurovadefteri.com';
  const PAGES = __PAGES__;
  const OG = __OG__;
  const NAR_ID = '__NAR__', NAR_T = __NAR_T__;
  const MSG = 'SEO: konu H2, narenciye basliklari, JSON-LD saat, yazi basina og:image';
  const sha = async s => { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2,'0')).join(''); };
  const getDep = async () => (await cloudflare.request({method:'GET', path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
  const dep0 = await getDep();
  if (dep0.id !== EXPECTED_DEP) return {aborted:'canli dagitim beklenen degil', dep0:dep0.id, EXPECTED_DEP};
  const r = await cloudflare.request({method:'GET', path:`/accounts/${A}/workers/scripts/${W}/content/v2`});
  if (typeof r !== 'string') return {aborted:'icerik string degil'};
  const bnd = r.slice(2, r.indexOf('\r\n'));
  const parts = r.split('\r\n--'+bnd);
  if (parts.length !== 2 || !parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi', n:parts.length};
  const p0 = parts[0];
  const src = p0.slice(p0.indexOf('\r\n\r\n')+4);
  const a = src.indexOf('var VARLIKLAR = ');
  const b = src.indexOf('\n// functions/api/sorun.js');
  if (a < 0 || b < a) return {aborted:'VARLIKLAR bulunamadi'};
  let e = src.lastIndexOf('};', b)+1; let V;
  try { V = JSON.parse(src.slice(a+16, e)); } catch (err) { return {aborted:'VARLIKLAR parse edilemedi', msg:String(err)}; }
  const tail = src.slice(b);
  if (tail.indexOf('export {') < 0 || tail.indexOf('Posta') < 0 || tail.indexOf('worker_default as default') < 0) return {aborted:'Posta export kayboldu'};
  const beforeKeys = Object.keys(V);
  const before = {}; for (const k of beforeKeys) before[k] = JSON.stringify(V[k]);
  const liveSha = await sha(src);
  const KORUNAN = ["/robots.txt","/sitemap.xml","/haber/yazilar-sitemap.txt","/haber/haber-haritasi.xml","/404.html","/borsa.html","/haller.html","/haber/sablon.js","/haber/anasayfa.js","/haber/anasayfa.css","/haber/reklam.js","/cerez-bandi.js","/arsiv.html","/index.html","/haber/rss.xml","/llms.txt","/haber/statik.js","/assets/og.jpg"];
  const korunan0 = {}; for (const k of KORUNAN) korunan0[k] = V[k] && (V[k].s !== undefined ? V[k].s : V[k].b);
  const NOW = new Date(Date.now() + 3*3600e3).toISOString().slice(0,19) + '+03:00';
  const once = (s, x, y, what) => { const i = s.indexOf(x); if (i < 0 || s.indexOf(x, i+1) >= 0) throw new Error('once:'+what+':'+(i<0?'yok':'birden fazla')); return s.slice(0,i) + y + s.slice(i+x.length); };
  const rx1 = (s, re, rep, what) => { const m = s.match(re); if (!m || m.length !== 1 && !re.global) throw new Error('rx:'+what); return s.replace(re, () => rep); };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const report = {}; const expectedChanged = [];
  const sample = V['/assets/og.jpg'];
  if (!sample || typeof sample.b !== 'string' || sample.t !== 'image/jpeg') return {aborted:'og.jpg varlik bicimi beklenmedik', keys: sample && Object.keys(sample)};
  for (const P of PAGES) {
    const key = '/yazi/' + P.id + '.html';
    if (!V[key] || !V[key].s) return {aborted:'sayfa yok', key};
    const ogKey = '/assets/og/' + P.id + '.jpg';
    if (V[ogKey]) return {aborted:'og varligi zaten var', ogKey};
    const s0 = V[key].s;
    const modT = P.mod === 'NOW' ? NOW : P.mod;
    let s1 = s0;
    const canon0 = (s0.match(/<link rel="canonical"[^>]*>/g) || []).join();
    const robots0 = (s0.match(/<meta name="robots"[^>]*>/g) || []).join();
    const ogUrl = SITE + '/assets/og/' + P.id + '.jpg';
    s1 = once(s1, '<meta property="og:image" content="' + SITE + '/assets/og.jpg">', '<meta property="og:image" content="' + ogUrl + '">', 'og:image');
    s1 = once(s1, '<meta name="twitter:image" content="' + SITE + '/assets/og.jpg">', '<meta name="twitter:image" content="' + ogUrl + '">', 'twitter:image');
    s1 = once(s1, '<meta property="og:image:height" content="630">', '<meta property="og:image:height" content="630"><meta property="og:image:alt" content="' + esc('Çukurova Defteri haber kartı: ' + P.seo) + '">', 'og:image:alt');
    s1 = once(s1, '<meta property="article:published_time" content="2026-12-04">', '<meta property="article:published_time" content="' + P.pub + '"><meta property="article:modified_time" content="' + modT + '">', 'published_time');
    if (P.title) {
      s1 = rx1(s1, /<title>[^<]*<\/title>/, '<title>' + esc(P.title) + '</title>', 'title');
      s1 = rx1(s1, /<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(P.title) + '">', 'og:title');
    }
    if (P.desc) {
      s1 = rx1(s1, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(P.desc) + '">', 'description');
      s1 = rx1(s1, /<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(P.desc) + '">', 'og:description');
    }
    for (const [anc, text, ilk] of P.h2) {
      const st = ilk ? 'font-size:1.55rem;margin:0 0 .55em;max-width:30rem' : 'font-size:1.55rem;margin:1.9em 0 .55em;max-width:30rem';
      const h = '<h2 style="' + st + '">' + esc(text) + '</h2>';
      s1 = once(s1, anc, ilk ? '<div class="govde">' + h + anc.slice('<div class="govde">'.length) : h + anc, 'h2:' + text);
    }
    // JSON-LD
    const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
    const m = s1.match(ldRe);
    if (!m) return {aborted:'JSON-LD yok', key};
    const ldOld = m[1];
    const j = JSON.parse(ldOld);
    if (JSON.stringify(j) !== ldOld) return {aborted:'JSON-LD gidis-donus ayni degil', key};
    const na = j['@graph'].find(x => x['@type'] === 'NewsArticle'), bc = j['@graph'].find(x => x['@type'] === 'BreadcrumbList');
    if (!na || !bc) return {aborted:'NewsArticle/Breadcrumb yok', key};
    if (na.datePublished !== '2026-12-04' || na.dateModified !== '2026-12-04') return {aborted:'tarih beklenmedik', key, dp:na.datePublished, dm:na.dateModified};
    na.datePublished = P.pub; na.dateModified = modT; na.image = [ogUrl];
    if (P.title) { na.headline = P.title; const li = bc.itemListElement[bc.itemListElement.length-1]; li.name = P.title; }
    if (P.desc) na.description = P.desc;
    s1 = s1.replace(ldOld, () => JSON.stringify(j));
    const ld2 = JSON.parse(s1.match(ldRe)[1]);
    const org0 = JSON.stringify(j['@graph'].filter(x => x['@type'] === 'NewsMediaOrganization')), orgB = JSON.stringify(JSON.parse(ldOld)['@graph'].filter(x => x['@type'] === 'NewsMediaOrganization'));
    if (org0 !== orgB) return {aborted:'Organization degisti', key};
    if ((s1.match(/<link rel="canonical"[^>]*>/g) || []).join() !== canon0) return {aborted:'canonical degisti', key};
    if ((s1.match(/<meta name="robots"[^>]*>/g) || []).join() !== robots0) return {aborted:'robots degisti', key};
    if (s1.split('<h1').length !== s0.split('<h1').length) return {aborted:'h1 sayisi', key};
    if (s1.split('<h2').length - s0.split('<h2').length !== P.h2.length) return {aborted:'h2 sayisi', key};
    V[key] = {t: V[key].t, s: s1};
    V[ogKey] = {t: 'image/jpeg', b: OG[P.id]};
    expectedChanged.push(key);
    report[key] = {delta: s1.length - s0.length, h2: P.h2.length, ldOk: !!ld2, mod: modT};
  }
  // icerik.json: yalniz narenciye yazisinin seoBaslik alani
  const icKey = '/haber/icerik.json';
  const icS = V[icKey].s; const ic = JSON.parse(icS);
  if (JSON.stringify(ic, null, 2) + '\n' !== icS) return {aborted:'icerik.json bicimi beklenenden farkli'};
  const rec = ic.yazilar.find(y => y.id === NAR_ID);
  if (!rec) return {aborted:'icerik kaydi yok'};
  rec.seoBaslik = NAR_T;
  const icYeni = JSON.stringify(ic, null, 2) + '\n';
  V[icKey] = {t: V[icKey].t, s: icYeni}; expectedChanged.push(icKey);
  report.icerik = {adet: ic.yazilar.length, delta: icYeni.length - icS.length};
  const afterKeys = Object.keys(V);
  const added = afterKeys.filter(k => !(k in before)).sort();
  const diff = afterKeys.filter(k => k in before && before[k] !== JSON.stringify(V[k])).sort();
  if (JSON.stringify(diff) !== JSON.stringify(expectedChanged.slice().sort())) return {aborted:'degisen anahtarlar beklenenden farkli', diff, expectedChanged};
  if (afterKeys.length !== beforeKeys.length + 5 || added.length !== 5 || added.some(k => !k.startsWith('/assets/og/'))) return {aborted:'eklenen anahtarlar beklenenden farkli', added};
  for (const k of KORUNAN) if ((V[k] && (V[k].s !== undefined ? V[k].s : V[k].b)) !== korunan0[k]) return {aborted:k+' degisti'};
  const out = src.slice(0,a) + 'var VARLIKLAR = ' + JSON.stringify(V) + ';' + tail;
  if (out.indexOf("fetch('/api/sorun'") < 0 || out.indexOf('functions/api/sorun.js') < 0 || out.indexOf('export {') < 0 || out.indexOf('Posta') < 0) return {aborted:'worker govdesi eksik'};
  const outSha = await sha(out);
  const info = {liveDeployment:dep0.id, liveVersion:dep0.versions, liveMessage:dep0.annotations && dep0.annotations['workers/message'], created:dep0.created_on, liveSha, outSha, changed:diff, added, srcLen:src.length, outLen:out.length, keys:beforeKeys.length, NOW, report};
  if (DRY) return {dry:true, ...info};
  const dep1 = await getDep();
  if (dep1.id !== dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep0:dep0.id, dep1:dep1.id};
  const metadata = {main_module:'worker.js', compatibility_date:'2026-11-01', keep_bindings:['secret_text'], annotations:{'workers/message':MSG}};
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], {type:'application/json'}));
  form.append('worker.js', new Blob([out], {type:'application/javascript+module'}), 'worker.js');
  const put = await cloudflare.request({method:'PUT', path:`/accounts/${A}/workers/scripts/${W}`, body:form});
  const set = (await cloudflare.request({method:'GET', path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
  const d2 = await getDep();
  return {ok:put.success, errors:put.errors, bindings:(set.bindings||[]).map(x=>({type:x.type,name:x.name})), compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, newMessage:d2.annotations && d2.annotations['workers/message'], created:d2.created_on, ...info};
}'''
pj=json.dumps([{k:p[k] for k in ['id','pub','mod','title','desc','h2','seo']} for p in pages],ensure_ascii=False)
def mk(dry):
    return (js.replace('__DRY__','true' if dry else 'false').replace('__PAGES__',pj).replace('__OG__',json.dumps(og)).replace('__NAR__',ID_N).replace('__NAR_T__',json.dumps(NAR_T,ensure_ascii=False)))
import os
os.makedirs('deploy',exist_ok=True)
open('deploy/dry.js','w').write(mk(True)); open('deploy/live.js','w').write(mk(False))
print(len(mk(True)))
