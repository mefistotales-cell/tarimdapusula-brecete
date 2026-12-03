const fs=require('fs');
function loadV(file){
  const src=fs.readFileSync(file,'utf8');
  const a=src.indexOf('var VARLIKLAR = ');
  let b=src.indexOf('\n// functions/api/sorun.js'); if(b<0) b=src.indexOf('\n// ', a+20);
  const decl=src.slice(a,b);
  const V=new Function(decl+'; return VARLIKLAR;')();
  return {src,a,b,V};
}
module.exports={fs,loadV};
