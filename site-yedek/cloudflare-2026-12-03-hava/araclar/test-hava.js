const fs=require('fs');
const code='var __name=(f)=>f;\n'+fs.readFileSync(__dirname+'/hava-worker.js','utf8')+'\nreturn havaUret;';
const havaUret=new Function(code)();
havaUret().then(v=>console.log(JSON.stringify(v,null,1))).catch(e=>console.error('ERR',e));
