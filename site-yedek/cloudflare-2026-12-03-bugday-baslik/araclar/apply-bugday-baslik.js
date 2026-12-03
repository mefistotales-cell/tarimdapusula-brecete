const {fs,loadV}=require('./lib.js');
const S=require('./seo.js');
const {KISALT}=require('./baslik/kisalt-mod.js');

const SUF=' | Çukurova Defteri';
function escHtml(s){return S.esc(s);}
function parseTL(s){
  if(s==null||s==='İşlem yok'||s==='-'||s==='–') return null;
  const n=String(s).replace(/\./g,'').replace(',','.');
  const v=Number(n);
  return Number.isFinite(v)?v:null;
}
function fmtTR(n, src){
  if(src && typeof src==='string') return src;
  const s=String(n);
  if(Number.isInteger(n)) return s.replace('.',','); // unlikely
  return s.replace('.',',');
}
function fmtFromNum(n){
  // 22.24 -> 22,24; 22.711 -> 22,711; 15.75 -> 15,75
  const s=n.toFixed(3).replace(/0+$/,'').replace(/\.$/,'');
  return s.replace('.',',');
}
const SHORT={
  'Adana Ticaret Borsası':'Adana',
  'Konya Ticaret Borsası':'Konya',
  'Polatlı Ticaret Borsası':'Polatlı',
  'Mersin Ticaret Borsası':'Mersin',
};

function wheatRows(borsa){
  const rows=[];
  for(const b of borsa.borsalar){
    for(const s of b.satirlar){
      const u=s.urun||'';
      if(!/uğday/i.test(u) && !/TMO ekmeklik buğday/.test(u)) continue;
      rows.push({borsa:b.ad, short:SHORT[b.ad]||b.ad, tarih:b.tarih, kaynak:b.kaynak, not:b.not, ...s});
    }
  }
  return rows;
}
function rangeOf(rows){
  let mn=null, mx=null;
  for(const r of rows){
    for(const k of ['enAz','enCok','ort']){
      const v=parseTL(r[k]);
      if(v==null) continue;
      if(mn==null||v<mn) mn=v;
      if(mx==null||v>mx) mx=v;
    }
  }
  return {mn,mx};
}
function cell(v){
  if(v==null||v===''||v==='İşlem yok') return v==='İşlem yok'?'İşlem yok':'–';
  return String(v);
}

function buildTables(icerik, gecmis){
  const borsa=icerik.borsa;
  const rows=wheatRows(borsa);
  if(!rows.length) throw new Error('no wheat rows');
  const {mn,mx}=rangeOf(rows);
  const rngLo=fmtFromNum(mn), rngHi=fmtFromNum(mx);
  // prefer showing source strings for ends if exact match
  let tbody='';
  for(const r of rows){
    const ort=r.ort?('<b>'+escHtml(r.ort)+'</b>'):'<b>–</b>';
    tbody+='<tr><td><a href="'+escHtml(r.kaynak)+'" target="_blank" rel="noopener nofollow">'+escHtml(r.short)+'</a><br><span class="ara">'+escHtml(r.tarih)+'</span></td>'
      +'<td>'+escHtml(r.urun)+'</td>'
      +'<td class="sayi">'+escHtml(cell(r.enAz))+'</td>'
      +'<td class="sayi">'+escHtml(cell(r.enCok))+'</td>'
      +'<td class="sayi">'+ort+'</td></tr>';
  }
  const ozet='2 Aralık 2026 tarihli bültenlere göre Adana, Konya, Polatlı ticaret borsalarında ve Mersin teslimi fiyat listesinde buğday kilosu '+rngLo+' ile '+rngHi+' lira arasında. Fiyat, ürünün sınıfına ve borsasına göre değişir; aşağıdaki tabloda her satırın en düşük, en yüksek ve varsa ortalama fiyatı, bültenin tarihi ve kaynağı var.';
  // detect bulletin day from rows (should be 2 Aralık 2026)
  const days=new Set(rows.map(r=>{
    const m=String(r.tarih).match(/(\d{1,2} [A-Za-zÇçĞğİıÖöŞşÜü]+ 2026)/);
    return m?m[1]:null;
  }).filter(Boolean));
  const table='<div class="borsa-izgara" id="kat-liste" aria-live="polite"><div class="borsa-kart" style="grid-column:1/-1"><h2>Buğday borsa fiyatları (TL/kg)</h2><table><thead><tr><th scope="col">Borsa</th><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th><th scope="col" class="sayi">Ortalama</th></tr></thead><tbody>'
    +tbody+'</tbody></table><p class="borsa-kaynak">Kaynak: ilgili ticaret borsasının günlük bülteni. TMO satırları 2026 alım fiyatlarını gösterir, borsa işlem fiyatı değildir. 2 Aralık\'ta Adana serbest piyasasında buğday işlemi yoktu; yalnız TÜRİB 2. sınıf ortalaması oluştu. <a href="/borsa.html">Bütün borsa fiyatları</a></p></div>';

  // 30-day: use gecmis, but replace/insert 2 Aralık from current rows
  const byDay=new Map();
  for(const k of (gecmis.kayitlar||[])){
    const u=k.urunler&&k.urunler.bugday;
    if(!u) continue;
    const label=isoToTr(k.tarih);
    byDay.set(k.tarih, {label, en:u.en, ust:u.ust});
  }
  // bulletin date of current table: 2026-12-02
  byDay.set('2026-12-02', {label:'2 Aralık 2026', en:mn, ust:mx});
  const daysSorted=[...byDay.keys()].sort().reverse();
  let hist='';
  for(const d of daysSorted){
    const x=byDay.get(d);
    hist+='<tr><td>'+escHtml(x.label)+'</td><td class="sayi">'+escHtml(fmtFromNum(x.en))+'</td><td class="sayi">'+escHtml(fmtFromNum(x.ust))+'</td></tr>';
  }
  const histBlock='<div class="borsa-kart" style="grid-column:1/-1"><h2>Son 30 gün: buğday (TL/kg)</h2><table><thead><tr><th scope="col">Bülten günü</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th></tr></thead><tbody>'
    +hist+'</tbody></table><p class="borsa-kaynak">Bütün borsaların o günkü bültenlerindeki en düşük ve en yüksek fiyat. TMO alım fiyatları dahildir.</p></div>';
  return {ozet, tableStart: table+histBlock, rngLo, rngHi, days, rowCount:rows.length};
}
function isoToTr(iso){
  const [y,m,d]=iso.split('-').map(Number);
  const months=['','Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  return d+' '+months[m]+' '+y;
}

function replaceKatOzet(h, ozet){
  const re=/<p class="kat-ozet" id="kat-ozet">[\s\S]*?<\/p>/;
  if(!re.test(h)) throw new Error('no kat-ozet');
  return h.replace(re, '<p class="kat-ozet" id="kat-ozet">'+escHtml(ozet)+'</p>');
}
function replaceTables(h, tableStart){
  const a=h.indexOf('<div class="borsa-izgara" id="kat-liste"');
  const b=h.indexOf('<div style="grid-column:1/-1"><h2>Buğday ile ilgili yazılar</h2>');
  if(a<0||b<0) throw new Error('table bounds '+a+' '+b);
  return h.slice(0,a)+tableStart+'<div style="grid-column:1/-1"><h2>Buğday ile ilgili yazılar</h2>'+h.slice(b+'<div style="grid-column:1/-1"><h2>Buğday ile ilgili yazılar</h2>'.length);
}

function patchLdTitles(h, olds, neu){
  // replace JSON-LD headline / WebPage name / last breadcrumb name when they match an old title variant
  return h.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m,a,body,c)=>{
    let d; try{d=JSON.parse(body);}catch(e){return m;}
    let ch=false;
    const walk=(o, inCitation)=>{
      if(!o||typeof o!=='object') return;
      if(Array.isArray(o)) return o.forEach(x=>walk(x,inCitation));
      const typ=o['@type'];
      const cit = inCitation || typ==='CreativeWork' && o.url && !o.headline;
      for(const k of Object.keys(o)){
        if(k==='citation'){ walk(o[k], true); continue; }
        if(!cit && (k==='headline'||k==='name') && typeof o[k]==='string' && olds.has(o[k])){
          o[k]=neu; ch=true;
        } else walk(o[k], cit);
      }
    };
    walk(d,false);
    return ch? a+JSON.stringify(d)+c : m;
  });
}

function applyBugday(V, log){
  const k='/borsa/bugday.html';
  const icerik=JSON.parse(V['/haber/icerik.json'].s);
  const gecmis=JSON.parse(V['/haber/borsa-gecmis.json'].s);
  const built=buildTables(icerik,gecmis);
  let h=V[k].s;
  const title=h.match(/<title>(.*?)<\/title>/)[1];
  const desc=h.match(/<meta name="description" content="(.*?)"/)[1];
  const canon=h.match(/<link rel="canonical" href="([^"]+)"/)[1];
  h=replaceKatOzet(h, built.ozet);
  h=replaceTables(h, built.tableStart);
  // WebPage.name often has stale date; update if it mentions Kasım / old range, keep meta
  const oldNameRe=/Buğday fiyatı bugün: Adana, Konya, Polatlı, Mersin borsaları \(30 Kasım 2026\)/;
  if(oldNameRe.test(h)){
    h=h.replace(oldNameRe, 'Buğday fiyatı bugün: Adana, Konya, Polatlı ve Mersin borsası');
  }
  if(h.match(/<title>(.*?)<\/title>/)[1]!==title) throw new Error('title changed');
  if(h.match(/<meta name="description" content="(.*?)"/)[1]!==desc) throw new Error('desc changed');
  if(h.match(/<link rel="canonical" href="([^"]+)"/)[1]!==canon) throw new Error('canon changed');
  V[k].s=h;
  log.bugday={rngLo:built.rngLo,rngHi:built.rngHi,rows:built.rowCount,days:[...built.days],title:S.dec(title),desc:S.dec(desc),canon};
}

function applyTitles(V, log){
  const changes=[];
  for(const k of Object.keys(V)){
    if(!k.startsWith('/yazi/')||!k.endsWith('.html')||!V[k].s) continue;
    let h=V[k].s;
    const m=h.match(/<title>(.*?)<\/title>/);
    if(!m) throw new Error('no title '+k);
    const oldFull=S.dec(m[1]);
    if(!oldFull.endsWith(SUF) && oldFull.length<=60) continue;
    const core=oldFull.endsWith(SUF)?oldFull.slice(0,-SUF.length):oldFull;
    let neu;
    if(oldFull.length<=60) continue;
    if(core.length<=60) neu=core;
    else {
      if(!KISALT[k]) throw new Error('no kisalt '+k+' '+core);
      neu=KISALT[k];
      if(neu.length>60) throw new Error('kisalt long '+k+' '+neu.length);
    }
    if(neu===oldFull) continue;
    const olds=new Set([oldFull, core]);
    const h1m=h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if(h1m) olds.add(S.dec(h1m[1].replace(/<[^>]+>/g,'')));
    const ogm=h.match(/<meta property="og:title" content="(.*?)"/);
    if(ogm) olds.add(S.dec(ogm[1]));
    const twm=h.match(/<meta name="twitter:title" content="(.*?)"/);
    if(twm) olds.add(S.dec(twm[1]));
    h=h.replace(m[0], '<title>'+escHtml(neu)+'</title>');
    if(ogm){
      if(!h.includes(ogm[0])) throw new Error('og missing '+k);
      h=h.replace(ogm[0], '<meta property="og:title" content="'+escHtml(neu)+'">');
    }
    if(twm){
      if(!h.includes(twm[0])) throw new Error('tw missing '+k);
      h=h.replace(twm[0], '<meta name="twitter:title" content="'+escHtml(neu)+'">');
    }
    h=patchLdTitles(h, olds, neu);
    const canon0=V[k].s.match(/<link rel="canonical" href="([^"]+)"/)[1];
    const canon1=h.match(/<link rel="canonical" href="([^"]+)"/)[1];
    if(canon0!==canon1) throw new Error('canon title '+k);
    // h1 unchanged
    const h1a=(V[k].s.match(/<h1[^>]*>[\s\S]*?<\/h1>/)||[])[0];
    const h1b=(h.match(/<h1[^>]*>[\s\S]*?<\/h1>/)||[])[0];
    if(h1a!==h1b) throw new Error('h1 changed '+k);
    V[k].s=h;
    changes.push({page:k, old:oldFull, neu, lenOld:oldFull.length, lenNew:neu.length, droppedSuffix: core.length<=60 && neu===core, tightened: core.length>60});
  }
  log.titles=changes;
}

function apply(inFile, outFile, reportFile){
  const {src,a,b,V}=loadV(inFile);
  const O=JSON.parse(JSON.stringify(V));
  const log={};
  applyBugday(V, log);
  applyTitles(V, log);
  const head=src.slice(0,a), tail=src.slice(b);
  const out=head+'var VARLIKLAR = '+JSON.stringify(V)+';\n'+tail;
  fs.writeFileSync(outFile,out);
  const chk=loadV(outFile);
  if(chk.src.slice(0,chk.a)!==head||chk.src.slice(chk.b)!==tail) throw new Error('head/tail');
  const diff=[];
  for(const k of new Set([...Object.keys(O),...Object.keys(chk.V)])){
    if(JSON.stringify(O[k])!==JSON.stringify(chk.V[k])) diff.push(k);
  }
  for(const k of diff){ if(!k.endsWith('.html')) throw new Error('non-html '+k); }
  const forbidden=['/sitemap.xml','/robots.txt','/haber/icerik.json','/haber/borsa-gecmis.json','/haber/rss.xml','/haber/yazilar-sitemap.txt'];
  for(const k of forbidden){ if(chk.V[k].s!==O[k].s) throw new Error('forbidden '+k); }
  const sig=h=>[(h.match(/<link rel="canonical"[^>]*>/g)||[]).join(),(h.match(/<meta name="robots"[^>]*>/g)||[]).join()];
  for(const k of diff){ if(JSON.stringify(sig(O[k].s))!==JSON.stringify(sig(chk.V[k].s))) throw new Error('sig '+k); }
  if(Object.keys(O).length!==Object.keys(chk.V).length) throw new Error('count');
  log.changed=diff.length;
  log.changedPages=diff;
  fs.writeFileSync(reportFile, JSON.stringify(log,null,1));
  console.log(JSON.stringify({changed:diff.length, titles:log.titles.length, tightened:log.titles.filter(t=>t.tightened).length, suffixOnly:log.titles.filter(t=>t.droppedSuffix).length, bugday:log.bugday, size:out.length}));
}

module.exports={apply,buildTables};
if(require.main===module){
  const inn=process.argv[2], out=process.argv[3], rep=process.argv[4];
  apply(inn,out,rep);
}
