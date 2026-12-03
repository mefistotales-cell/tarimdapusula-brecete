const fs=require('fs'),path=require('path');
const S=require('./seo.js');
const SRC='/workspace/site-yedek/cloudflare-2026-12-03-seo/saygitarim/assets';
const DST='/workspace/seo-uygula-2026-12-03/out/saygi-assets';
fs.rmSync(DST,{recursive:true,force:true}); fs.cpSync(SRC,DST,{recursive:true});
const py=v=>{ // python json.dumps(ensure_ascii=False) bicimi
  if(Array.isArray(v)) return '['+v.map(py).join(', ')+']';
  if(v&&typeof v==='object') return '{'+Object.entries(v).map(([k,x])=>JSON.stringify(k)+': '+py(x)).join(', ')+'}';
  return JSON.stringify(v); };
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const stat={}; const changed=[];
for(const f of walk(SRC).filter(f=>f.endsWith('.html'))){
  const rel=f.slice(SRC.length); const o=fs.readFileSync(f,'utf8'); let h=o;
  h=S.twitterImage(h,stat);
  h=S.breadcrumb(h,stat,py);
  if(rel==='/index.html'){
    h=h.replace(S.LD,(m,a,body,c)=>{
      const d=JSON.parse(body); if(py(d)!==body) throw new Error('rt');
      if(d['@graph'].some(n=>n['@type']==='LocalBusiness')) throw new Error('already');
      const org=d['@graph'].find(n=>n['@type']==='Organization');
      const og=h.match(/<meta property="og:image" content="([^"]+)">/)[1];
      const lb={'@type':'LocalBusiness','@id':'https://www.saygitarim.com/#isletme','name':'MZA Kuru Buket Atölyesi','alternateName':org.legalName,'url':org.url,'image':og,'telephone':org.telephone,'address':org.address};
      if(org.name!=='MZA Kuru Buket Atölyesi'||org.telephone!=='0531 305 00 91') throw new Error('org');
      const i=d['@graph'].indexOf(org); d['@graph'].splice(i+1,0,lb); stat.lb=1;
      return a+py(d)+c; });
  }
  if(h!==o){ fs.writeFileSync(path.join(DST,rel),h); changed.push(rel); }
}
console.log(JSON.stringify({stat,changed:changed.length,files:changed.filter(x=>!/^\/(buket|dekor|gelin|demet|davetiye)\//.test(x))}));
