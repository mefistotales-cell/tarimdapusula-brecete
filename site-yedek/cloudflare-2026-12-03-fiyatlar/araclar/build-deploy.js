const fs = require('fs');
const path = require('path');
const ROOT = '/workspace/fiyatlar';

function gunMetni(iso) {
  const a = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' ' + a[m - 1] + ' ' + y;
}

function usage() {
  console.error('Kullanım: node /workspace/fiyatlar/deploy/build-deploy.js YYYY-MM-DD [--dry|--live]');
  process.exit(2);
}

const args = process.argv.slice(2);
const gun = args.find(a => /^\d{4}-\d{2}-\d{2}$/.test(a));
const DRY = args.includes('--dry') || args.includes('dry') || !args.includes('--live') && !args.includes('live');
const LIVE = args.includes('--live') || args.includes('live');
const FORCE = args.includes('--force'); /* görünüm (sablon.js) değişikliği için: veri aynı olsa da dağıt; yalnız noop ise atla */
if (!gun) usage();
if (LIVE && DRY && !args.includes('--dry') && !args.includes('dry')) { /* --live wins if both */ }

const mode = LIVE ? 'live' : 'dry';
const dir = path.join(ROOT, gun);
const B = JSON.parse(fs.readFileSync(path.join(dir, 'borsa.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(dir, 'hal.json'), 'utf8'));
if (B.gun !== gun) {
  console.error('borsa.json gun alanı tarih argümanıyla uyuşmuyor:', B.gun, gun);
  process.exit(1);
}
const ts = { gun: B.gun, gunMetni: gunMetni(B.gun), saat: (B.olusturma || '').slice(11, 16).replace(':', '.') };
function stripMod(src) { return src.replace(/\nif \(typeof module[\s\S]*$/, '\n'); }
const sablon = stripMod(fs.readFileSync(path.join(ROOT, 'build/sablon.js'), 'utf8'));
const patch = stripMod(fs.readFileSync(path.join(ROOT, 'build/patch.js'), 'utf8'));

const code = `async () => {
  const DRY=${mode === 'dry'};
  const A='a48b67cc313c48d75bdcb3893d543a25', W='cukurovadefteri';
  ${sablon}
  ${patch}
  const D={borsa:${JSON.stringify(B)},hal:${JSON.stringify(H)},ts:${JSON.stringify(ts)}};
  const sha=async s=>{const h=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const getDep=async()=>(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/deployments\`})).result.deployments[0];
  const fiyatImza=ic=>JSON.stringify({
    b:(ic.borsa&&ic.borsa.borsalar||[]).map(b=>({ad:b.ad,tarih:b.tarih,satirlar:b.satirlar})),
    h:(ic.hal&&ic.hal.sehirler||[]).map(c=>({ad:c.ad,tarih:c.tarih,satirlar:c.satirlar}))
  });
  const tickerRe=/<ul class="bant-liste" id="piyasa-bant">[\\s\\S]*?<\\/ul>/;
  const disBolge=(s, ids)=>{
    s=s.replace(/<ul class="bant-liste" id="piyasa-bant">[\\s\\S]*?<\\/ul>/g,'§BANT§');
    s=s.replace(/<p class="hal-git">[\\s\\S]*?<\\/p>/,'§GIT§');
    s=s.replace(/<span id="(?:guncel|borsa-guncel|hal-guncel)">[\\s\\S]*?<\\/span>/g,'§G§');
    s=s.replace(/("dateModified":")[^"]+"/g,'$1X"');
    for(const id of ids){
      const re=new RegExp('<div\\\\b[^>]*id="'+id+'"[^>]*>');
      const m=s.match(re); if(!m) continue;
      let start=m.index+m[0].length, i=start, depth=1;
      while(i<s.length && depth>0){
        const open=s.indexOf('<div',i), close=s.indexOf('</div>',i);
        if(close<0) break;
        if(open>=0 && open<close && /<div[\\s>]/.test(s.slice(open,open+5))){depth++; i=open+4;}
        else {depth--; if(depth===0){ s=s.slice(0,start)+'§IC§'+s.slice(close); break;} i=close+6;}
      }
    }
    return s;
  };

  const dep0=await getDep();
  const r=await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/content/v2\`});
  if(typeof r!=='string') return {aborted:'icerik string degil', dep0:dep0.id};
  const bnd=r.slice(2,r.indexOf('\\r\\n'));
  const parts=r.split('\\r\\n--'+bnd);
  if(parts.length!==2||!parts[1].startsWith('--')) return {aborted:'beklenmeyen parca sayisi',n:parts.length, dep0:dep0.id};
  const p0=parts[0];
  const src=p0.slice(p0.indexOf('\\r\\n\\r\\n')+4);
  const a=src.indexOf('var VARLIKLAR = ');
  const b=src.indexOf('\\n// functions/api/sorun.js');
  if(a<0||b<a) return {aborted:'VARLIKLAR bulunamadi', dep0:dep0.id};
  const e=src.lastIndexOf('};',b)+1;
  const ham=src.slice(a+16,e);
  let V; try { V=JSON.parse(ham); } catch(err){ return {aborted:'parse', msg:String(err)}; }
  if(JSON.stringify(V)!==ham) return {aborted:'roundtrip esit degil'};
  const liveSha=await sha(src);
  const once={}; for(const k of Object.keys(V)) once[k]=JSON.stringify(V[k]);
  const icOnce=JSON.parse(V['/haber/icerik.json'].s);
  const info={dep0:dep0.id, versions:dep0.versions, created:dep0.created_on, message:dep0.annotations&&dep0.annotations['workers/message'], liveSha, srcLen:src.length, keysBefore:Object.keys(V).length};

  let res;
  try { res=apply(V, D); } catch(err) { return {aborted:'yama hatasi', msg:String(err&&err.message||err), ...info}; }
  const mid={}; for(const k of Object.keys(V)) mid[k]=JSON.stringify(V[k]);
  let res2;
  try { res2=apply(V, D); } catch(err) { return {aborted:'ikinci uygulama hatasi', msg:String(err&&err.message||err), ...info}; }
  const ikinci=Object.keys(V).filter(k=>mid[k]!==JSON.stringify(V[k]));
  if(ikinci.length || (res2.rapor.degisen&&res2.rapor.degisen.length) || (res2.rapor.yeni&&res2.rapor.yeni.length))
    return {aborted:'ikinci uygulama fark uretti (idempotent degil)', ikinci, degisen2:res2.rapor.degisen, yeni2:res2.rapor.yeni, ...info};

  const degisen=Object.keys(V).filter(k=>once[k]===undefined||once[k]!==JSON.stringify(V[k]));
  const yeni=res.rapor.yeni||[];
  const izinliOzel=['/borsa.html','/haller.html','/index.html','/haber/icerik.json','/sitemap.xml','/llms.txt','/haber/anasayfa.js'];
  const yapisal=[];
  for(const k of degisen){
    if(k==='/haber/icerik.json'){
      const onceIc=JSON.parse(JSON.parse(once[k]).s);
      const sonIc=JSON.parse(V[k].s);
      for(const key of Object.keys(onceIc)) if(key!=='borsa' && key!=='hal' && JSON.stringify(onceIc[key])!==JSON.stringify(sonIc[key])) yapisal.push('icerik anahtari degisti: '+key);
      continue;
    }
    if(k==='/sitemap.xml'){
      const norm=s=>s.replace(/<url><loc>https:\\/\\/www\\.cukurovadefteri\\.com\\/(?:borsa|haller)\\.html<\\/loc><lastmod>[^<]*<\\/lastmod><\\/url>\\n?/g,'§SM§');
      if(norm(JSON.parse(once[k]||'{"s":""}').s||'')!==norm(V[k].s) && once[k] && JSON.parse(once[k]).s.indexOf('/haller.html')>=0 && V[k].s.replace(/<lastmod>\\d{4}-\\d{2}-\\d{2}<\\/lastmod>/g,'')!==JSON.parse(once[k]).s.replace(/<lastmod>\\d{4}-\\d{2}-\\d{2}<\\/lastmod>/g,'')){
        // tighter check below
      }
      const stripLast=s=>s.replace(/(<url><loc>https:\\/\\/www\\.cukurovadefteri\\.com\\/(?:borsa|haller)\\.html<\\/loc><lastmod>)[^<]*(<\\/lastmod><\\/url>)/g,'$1§$2');
      const o=JSON.parse(once[k]).s, n=V[k].s;
      if(stripLast(o)!==stripLast(n) && !(o.indexOf('/haller.html')<0 && n.indexOf('/haller.html')>=0 && stripLast(o.replace(/(<url><loc>https:\\/\\/www\\.cukurovadefteri\\.com\\/borsa\\.html<\\/loc><lastmod>)[^<]*(<\\/lastmod><\\/url>)/,'$1§$2\\n§HALLER§')) )){
        if(stripLast(o)!==stripLast(n)) yapisal.push('sitemap beklenmeyen fark');
      }
      continue;
    }
    if(k==='/llms.txt'){
      const strip=s=>s.replace(/^- \\[Borsa fiyatları\\]\\(https:\\/\\/www\\.cukurovadefteri\\.com\\/borsa\\.html\\):.*$/m,'§B§').replace(/^- \\[Hal fiyatları\\]\\(https:\\/\\/www\\.cukurovadefteri\\.com\\/haller\\.html\\):.*$/m,'§H§');
      if(strip(JSON.parse(once[k]).s)!==strip(V[k].s)) yapisal.push('llms.txt beklenmeyen fark');
      continue;
    }
    if(k==='/haber/anasayfa.js'){
      if((JSON.parse(once[k]).s||'').indexOf('hal-tablolar')>=0) yapisal.push('anasayfa.js tekrar yazildi');
      continue;
    }
    if(!/\\.html$/.test(k)) { yapisal.push('izin verilmeyen anahtar: '+k); continue; }
    const o=JSON.parse(once[k]||'{"s":""}').s, n=V[k].s;
    if(k==='/borsa.html'||k==='/haller.html'||k==='/index.html'){
      if(disBolge(o,['kat-liste','borsa-tablolar','hal-tablolar'])!==disBolge(n,['kat-liste','borsa-tablolar','hal-tablolar']))
        yapisal.push(k+' fiyat disi degisti');
      continue;
    }
    if(o.replace(tickerRe,'§')!==n.replace(tickerRe,'§')) yapisal.push(k+' bant disi degisti');
  }
  if(yapisal.length) return {aborted:'fiyat disi fark', yapisal, degisen:degisen.filter(k=>izinliOzel.indexOf(k)>=0 || /\\.html$/.test(k)).slice(0,30), ...info};

  const icSon=JSON.parse(V['/haber/icerik.json'].s);
  if(icSon.yazilar.length!==icOnce.yazilar.length) return {aborted:'yazi sayisi degisti', ...info};
  const fiyatSatirDegisti=fiyatImza(icOnce)!==fiyatImza(icSon);
  const kontrol={
    index_css:(V['/index.html'].s.match(/anasayfa\\.css\\?v=[a-z0-9]+/)||[])[0],
    index_js:(V['/index.html'].s.match(/anasayfa\\.js\\?v=[A-Za-z0-9._-]+/)||[])[0],
    cerez:(V['/index.html'].s.match(/cerez-bandi\\.js\\?v=[0-9]+/)||[])[0],
    yazi:icSon.yazilar.length,
    sitemapUrl:(V['/sitemap.xml'].s.match(/<loc>/g)||[]).length,
    hesap:Object.keys(V).length,
    hallerVar:!!V['/haller.html'],
    h2: /<div class="borsa-kart" id="adana"><h2>/.test(V['/borsa.html'].s),
    region: /role="region"/.test(V['/borsa.html'].s) && /role="region"/.test(V['/haller.html'].s)
  };
  const out=src.slice(0,a)+'var VARLIKLAR = '+JSON.stringify(V)+';'+src.slice(b);
  if(out.slice(0,a)!==src.slice(0,a) || out.slice(out.length-(src.length-b))!==src.slice(b)) return {aborted:'kod kismi degisti'};
  const htmlDisi=degisen.filter(k=>!/\\.html$/.test(k)).sort();
  info.outSha=await sha(out); info.outLen=out.length;
  info.rapor={sayac:res.rapor.sayac, degisenSayisi:degisen.length, yeni, htmlDisi, degisenAnahtarlar:degisen.filter(k=>izinliOzel.indexOf(k)>=0), bantSayisi:degisen.filter(k=>/\\.html$/.test(k)&&izinliOzel.indexOf(k)<0).length, fiyatDegisti:!!res.rapor.fiyatDegisti, icerikFiyatDegisti:!!res.rapor.icerikFiyatDegisti, fiyatSatirDegisti, bantDegisti:!!res.rapor.bantDegisti};
  info.kontrol=kontrol;
  const noop=!degisen.length && !yeni.length;
  info.noop=noop;

  if(DRY) return {dry:true, ...info};
  if(noop || !${FORCE} && !fiyatSatirDegisti && !res.rapor.bantDegisti && !yeni.length){
    return {ok:true, skipped:'fiyat verisi degismedi, dagitim yok', ...info};
  }

  const dep1=await getDep();
  if(dep1.id!==dep0.id) return {aborted:'canli surum degisti, tekrar dene', dep1:dep1.id, ...info};
  const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',keep_bindings:['secret_text'],annotations:{'workers/message':'Fiyatlar: gunluk borsa ve hal guncellemesi (${gun})'}};
  const form=new FormData();
  form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
  form.append('worker.js',new Blob([out],{type:'application/javascript+module'}),'worker.js');
  const put=await cloudflare.request({method:'PUT',path:\`/accounts/\${A}/workers/scripts/\${W}\`,body:form});
  const geriAl=async (neden)=>{
    try{
      const rid=dep0.versions&&dep0.versions[0]&&dep0.versions[0].version_id;
      if(!rid) return {rollback:false, neden, msg:'eski surum id yok'};
      const rb=await cloudflare.request({method:'POST',path:\`/accounts/\${A}/workers/scripts/\${W}/deployments\`,body:{strategy:'percentage',versions:[{version_id:rid,percentage:100}]}});
      const d3=await getDep();
      return {rollback:!!rb.success, rollbackErrors:rb.errors, rollbackDeployment:d3.id, rollbackVersions:d3.versions, neden};
    }catch(err){ return {rollback:false, neden, msg:String(err&&err.message||err)}; }
  };
  if(!put.success){ const rb=await geriAl('put basarisiz'); return {ok:false, errors:put.errors, ...rb, ...info}; }
  const set=(await cloudflare.request({method:'GET',path:\`/accounts/\${A}/workers/scripts/\${W}/settings\`})).result;
  const d2=await getDep();
  const bindings=(set.bindings||[]).map(x=>({type:x.type,name:x.name}));
  if(!bindings.some(x=>x.name==='BREVO_API_KEY' && x.type==='secret_text')){
    const rb=await geriAl('BREVO_API_KEY kayboldu');
    return {ok:false, aborted:'baglama kayboldu, geri alindi', bindings, ...rb, ...info};
  }
  if(set.compatibility_date!=='2026-11-01'){
    const rb=await geriAl('compatibility_date degisti');
    return {ok:false, aborted:'uyumluluk tarihi degisti, geri alindi', compatibility_date:set.compatibility_date, ...rb, ...info};
  }
  return {ok:true, errors:put.errors, bindings, compatibility_date:set.compatibility_date, newDeployment:d2.id, newVersions:d2.versions, newCreated:d2.created_on, ...info};
}
`;

const outFile = path.join(ROOT, 'deploy', mode === 'dry' ? 'dry.js' : 'live.js');
fs.writeFileSync(outFile, code);
console.log(outFile, code.length);
