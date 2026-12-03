const fs=require('fs');
const ROOT='/workspace/site-yedek/cloudflare-2026-12-03/cukurovadefteri/';
function loadV(file){
  const src=fs.readFileSync(file,'utf8');
  const a=src.indexOf('var VARLIKLAR = ');
  const b=src.indexOf('\n// functions/api/sorun.js');
  const decl=src.slice(a,b);
  const V=new Function(decl+'; return VARLIKLAR;')();
  return {src,a,b,V};
}
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function tarih(t){var p=String(t||'').split('-');return p.length===3?(+p[2])+' '+AYLAR[+p[1]-1]+' '+p[0]:'';}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function kart(b){
  const tl=v=>v==null||v===''?'–':esc(v);
  const ortVar=(b.satirlar||[]).some(s=>s.ort);
  return '<div class="borsa-kart"><h3>'+esc(b.ad)+'</h3><p class="ara">'+esc(b.tarih||'')+'</p>'+
   '<table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th>'+(ortVar?'<th scope="col" class="sayi">Ortalama</th>':'')+'</tr></thead><tbody>'+
   (b.satirlar||[]).map(s=>'<tr><td>'+esc(s.urun)+'</td><td class="sayi">'+tl(s.enAz)+'</td><td class="sayi">'+tl(s.enCok)+'</td>'+(ortVar?'<td class="sayi"><b>'+tl(s.ort)+'</b></td>':'')+'</tr>').join('')+'</tbody></table>'+
   '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="'+esc(b.kaynak)+'" target="_blank" rel="noopener nofollow">'+esc(b.ad)+'</a>'+(b.not?' · '+esc(b.not):'')+'</p></div>';
}
module.exports={fs,ROOT,loadV,tarih,esc,kart};
