const fs=require('fs');
function loadV(file){
  const src=fs.readFileSync(file,'utf8');
  const a=src.indexOf('var VARLIKLAR = ');
  const b=src.indexOf('\n// functions/api/sorun.js');
  const decl=src.slice(a+'var VARLIKLAR = '.length,b).trim().replace(/;$/,'');
  const V=JSON.parse(decl);
  return {src,a,b,V};
}
module.exports={fs,loadV};
