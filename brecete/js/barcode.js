(function(root){
"use strict";
function parseScan(raw){let s=String(raw||'').trim().replace(/^\](d2|C1|Q3)/,'');if(s.length>250)throw Error('Kod çok uzun.');
 if(/^\d{13,14}$/.test(s))return {gtin:s.padStart(14,'0')};
 const values={};
 if(s.startsWith('(')){
 const matches=[...s.matchAll(/\((01|10|17|21)\)([^()]*)/g)];
 if(matches.map(m=>m[0]).join('')!==s)throw Error('Karekod biçimi desteklenmiyor.');
 for(const m of matches){if(values[m[1]])throw Error('Karekodda tekrarlanan alan.');values[m[1]]=m[2];}
 }else{while(s){if(s[0]==='\x1d'){s=s.slice(1);continue}const ai=s.slice(0,2);s=s.slice(2);if(!['01','10','17','21'].includes(ai)||values[ai])throw Error('Karekod alanı desteklenmiyor.');const len=ai==='01'?14:ai==='17'?6:null;if(len){if(s.length<len)throw Error('Eksik karekod.');values[ai]=s.slice(0,len);s=s.slice(len);}else{const stop=s.indexOf('\x1d');values[ai]=stop<0?s:s.slice(0,stop);s=stop<0?'':s.slice(stop+1);}}}
 if(!/^\d{14}$/.test(values['01']||''))throw Error('Ürün numarası okunamadı.');
 for(const ai of ['10','21'])if(values[ai]&&!/^[\x21-\x7e]{1,20}$/.test(values[ai]))throw Error('Seri / parti alanı geçersiz.');
 if(values['17']&&!/^\d{6}$/.test(values['17']))throw Error('Son kullanma tarihi geçersiz.');
 return {gtin:values['01'],serial:values['21'],lot:values['10'],expiry:values['17']};
}

root.TPBarcode = Object.freeze({parse:parseScan});
if (typeof module === 'object' && module.exports) module.exports = root.TPBarcode;
})(globalThis);
