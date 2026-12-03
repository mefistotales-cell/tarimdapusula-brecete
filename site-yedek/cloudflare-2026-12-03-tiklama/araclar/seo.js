// Ortak donusumler: twitter:image + son BreadcrumbList ogesine sayfa adresi
const LD=/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g;
const dec=s=>s.replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;');
function twitterImage(h,stat){
  if(/name="twitter:image"/.test(h)) return h;
  const og=h.match(/<meta property="og:image" content="([^"]+)">/); if(!og) { stat.noOg=(stat.noOg||0)+1; return h; }
  const tag='<meta name="twitter:image" content="'+og[1]+'">';
  const card=h.match(/<meta name="twitter:card" content="[^"]*">/);
  if(card){ stat.tw=(stat.tw||0)+1; return h.replace(card[0],card[0]+'\n'+tag); }
  stat.twCard=(stat.twCard||0)+1;
  return h.replace(og[0],og[0]+'\n<meta name="twitter:card" content="summary_large_image">\n'+tag);
}
// ser: json serializer (default JSON.stringify); roundtrip assert is done by caller via same ser
function breadcrumb(h,stat,ser){
  ser=ser||JSON.stringify;
  const can=h.match(/<link rel="canonical" href="([^"]+)">/);
  return h.replace(LD,(m,a,body,c)=>{
    let d; try{d=JSON.parse(body)}catch(e){throw new Error('ld parse')}
    if(ser(d)!==body) throw new Error('ld roundtrip');
    let ch=false;
    for(const n of (d['@graph']||[d])){
      if(n['@type']!=='BreadcrumbList') continue;
      const l=n.itemListElement[n.itemListElement.length-1];
      if(l.item===undefined){ if(!can){stat.bcNoCanon=(stat.bcNoCanon||0)+1; continue;} l.item=dec(can[1]); ch=true; stat.bc=(stat.bc||0)+1; }
    }
    return ch? a+ser(d)+c : m;
  });
}
module.exports={dec,esc,twitterImage,breadcrumb,LD};
