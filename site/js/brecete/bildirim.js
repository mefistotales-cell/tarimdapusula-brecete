/* TarımPusula B-Reçete · ücretsiz bildirim katmanı (test sürümü)
   1) Panel içi zil + tarayıcı bildirimi: aynı cihaz ve tarayıcıdaki sekmeler arasında (localStorage + hizmet çalışanı).
   2) WhatsApp'tan bildir: wa.me bağlantısı, bayi kendi telefonundan gönderir.
   3) E-posta ile bildir: şimdilik mailto: ile e-posta uygulaması açılır.
      CONFIG.emailEndpoint doluysa ileti Cloudflare Worker (tp-bildirim) üzerinden Brevo ile otomatik gider; olmazsa mailto: açılır.
      Brevo anahtarı yalnızca sunucuda durur, asla burada değil. */
(function(){
"use strict";
var P=window.TPPilot;if(!P)return;
var CONFIG={site:"https://www.cukurovadefteri.com",farmerPath:"/ciftci-panel.html",emailEndpoint:"https://tp-bildirim.mefistotales-1anz2x.workers.dev"};
var KEY="tpBildirim.v1",isDealerPage=location.pathname.indexOf("bayi-panel")>-1;
var esc=P.esc;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,50)))}catch(e){}}
function farmerUrl(){return CONFIG.site+CONFIG.farmerPath}
function canNotify(){return "Notification" in window}
function perm(){return canNotify()?Notification.permission:"unsupported"}

/* hizmet çalışanı: kapsamı /js/brecete/ olduğundan sitenin /sw.js dosyasıyla çakışmaz */
var swReg=null;
if("serviceWorker" in navigator){navigator.serviceWorker.register("/js/brecete/bildirim-sw.js",{scope:"/js/brecete/"}).then(function(r){swReg=r}).catch(function(){})}
function systemNotify(rec){if(perm()!=="granted")return;
 var title="Yeni reçete: "+rec.no,opt={body:rec.dealerName+" size "+rec.crop+" için reçete gönderdi. Onaylamak için dokunun.",tag:rec.nid,icon:"/assets/app/icon-192.png",badge:"/assets/app/icon-192.png",data:{url:CONFIG.farmerPath}};
 var reg=swReg;(reg?Promise.resolve(reg):("serviceWorker" in navigator?navigator.serviceWorker.getRegistration("/js/brecete/"):Promise.resolve(null))).then(function(r){
  if(r&&r.showNotification)return r.showNotification(title,opt);var n=new Notification(title,opt);n.onclick=function(){window.focus();location.href=CONFIG.farmerPath}}).catch(function(){try{new Notification(title,opt)}catch(e){}})}

function summary(r){return r.items.map(function(i){return i.product+" – "+(i.packs?i.packs+" kutu, ":"")+P.nf(i.qty)+" "+i.qtyUnit}).join("; ")}
function parcelText(r){var p=P.parcelOf(r.tc,r.parcelId);return p?P.plabel(p):""}

/* bayi reçeteyi yazınca çağrılır */
function sent(r,fm,d){var nid="n"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);r.nid=nid;
 var rec={nid:nid,at:new Date().toISOString(),tc:fm.tc,farmerName:fm.name,dealerName:d?d.name:"Bayi",no:r.no,crop:r.crop,parcel:parcelText(r),summary:summary(r),read:false,status:r.status,
  rx:JSON.parse(JSON.stringify(r))};
 var a=load();a.unshift(rec);save(a);systemNotify(rec)}

/* çiftçi sayfasında kayıtlı reçeteleri bu sayfanın verisine ekle */
function importAll(){var S=P.S,a=load(),changed=false;
 a.forEach(function(rec){if(rec.tur==="cikis-onay")return;if(S.rx.some(function(x){return x.nid===rec.nid}))return;var r=JSON.parse(JSON.stringify(rec.rx));
  r.id=P.uid("r");r.nid=rec.nid;["date","soldDate","approvedAt"].forEach(function(k){if(r[k])r[k]=new Date(r[k])});
  (r.items||[]).forEach(function(it){it.id=P.uid("k")});r.status=rec.status||"bekliyor";r.alloc=r.status==="onayli"?[{parcelId:r.parcelId,share:1}]:[];
  if(!P.farmer(r.tc))return;S.rx.push(r);changed=true});
 return changed}
function syncStatus(){var a=load(),ch=false;P.S.rx.forEach(function(r){if(!r.nid)return;var rec=a.find(function(x){return x.nid===r.nid});if(rec&&rec.status!==r.status){rec.status=r.status;if(r.status==="onayli")rec.read=true;ch=true}});if(ch)save(a)}
function mine(){var me=P.me();if(!me||me.role!=="farmer")return[];return load().filter(function(x){return x.tc===me.id})}

/* zil ve liste */
var panel=null;
function bellHtml(){var n=mine().filter(function(x){return!x.read}).length;return '<button type="button" class="tp-bell" id="tp-bell" aria-label="Bildirimler'+(n?", "+n+" okunmamış":"")+'">🔔 Bildirimler'+(n?'<b id="tp-badge">'+n+'</b>':'')+'</button>'}
function permHtml(){var p=perm();
 if(p==="default")return '<div class="tp-izin"><span>Yeni reçete geldiğinde bu cihazda haber almak için bildirimlere izin verin.</span><button type="button" class="btn sm" data-bildirim="izin">Bildirimlere izin ver</button></div>';
 if(p==="denied")return '<div class="tp-izin"><span>Tarayıcı bildirimleri kapalı. Açmak için tarayıcı ayarlarından bu siteye bildirim izni verin. Panel içi bildirimler çalışmaya devam eder.</span></div>';
 if(p==="unsupported")return '<div class="tp-izin"><span>Bu tarayıcı bildirimleri desteklemiyor. iPhone\'da önce siteyi ana ekrana ekleyin. Panel içi bildirimler çalışır.</span></div>';
 return '<div class="tp-izin"><span>✅ Tarayıcı bildirimleri bu cihazda açık.</span></div>'}
function panelHtml(){var list=mine();
 return '<div class="cardhead"><h2>Bildirimler</h2><button type="button" class="btn light sm" data-bildirim="kapat">Kapat</button></div>'+permHtml()+
  (list.length?list.map(function(x){return '<div class="tp-bitem'+(x.read?'':' yeni')+'" data-bildirim="ac" data-nid="'+esc(x.nid)+'"><b>'+esc(x.no)+' · '+esc(x.crop)+'</b> '+(x.read?'':'<span class="tag red">Yeni</span>')+(x.status==="onayli"?' <span class="tag">Onaylandı</span>':'')+'<div class="small">'+esc(x.dealerName)+' · '+esc(x.parcel)+'</div><div class="small muted">'+esc(x.summary)+'</div><div class="small muted">'+esc(new Date(x.at).toLocaleString("tr-TR"))+'</div></div>'}).join(""):'<div class="empty">Henüz bildirim yok.</div>')+
  (list.length?'<div class="actions"><button type="button" class="btn light sm" data-bildirim="temizle">Bildirimleri temizle</button></div>':'')+'<p class="small muted" style="margin:10px 0 0">Test sürümü: bildirimler yalnızca aynı cihaz ve tarayıcıda görünür.</p>'}
function ensurePanel(){if(!panel){panel=document.createElement("div");panel.id="tp-bpanel";panel.hidden=true;panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Bildirimler");document.body.appendChild(panel)}return panel}
function refreshPanel(){if(panel&&!panel.hidden)panel.innerHTML=panelHtml()}

function afterRender(){var me=P.me();syncStatus();
 if(me&&me.role==="farmer"){var who=document.getElementById("who");if(who&&!document.getElementById("tp-bell"))who.insertAdjacentHTML("afterbegin",bellHtml());
  var main=document.getElementById("main"),tabs=main&&main.querySelector(".tabs");if(tabs&&perm()==="default")tabs.insertAdjacentHTML("afterend",permHtml())}
 else if(panel)panel.hidden=true;refreshPanel()}

/* bayi tarafı: reçete kartındaki düğmeler */
function dealerButtons(r){return '<div class="tp-bildir"><button type="button" class="btn sm wa" data-bildirim="wa" data-rx="'+esc(r.id)+'">WhatsApp\'tan bildir</button><button type="button" class="btn light sm" data-bildirim="eposta" data-rx="'+esc(r.id)+'">E-posta ile bildir</button></div>'}
function message(r){var fm=P.farmer(r.tc),d=P.dealer(r.gln);
 return "Merhaba "+(fm?fm.name:"")+",\n"+(d?d.name:"Bayiniz")+" size "+r.no+" numaralı reçeteyi gönderdi.\n"+
  "Ürün: "+r.crop+(parcelText(r)?" · Parsel: "+parcelText(r):"")+"\n"+
  "İlaçlar: "+summary(r)+"\n"+
  "Reçeteyi görmek ve onaylamak için: "+farmerUrl()+"\n"+
  "(TarımPusula test sürümü, örnek veridir.)"}
function normPhone(v){var d=String(v||"").replace(/\D/g,"");if(!d)return"";if(d.indexOf("00")===0)d=d.slice(2);if(d.length===11&&d[0]==="0")d="90"+d.slice(1);else if(d.length===10&&d[0]==="5")d="90"+d;return d}
function waLink(r,phone){var p=normPhone(phone);return "https://wa.me/"+(p?p:"")+"?text="+encodeURIComponent(message(r))}
function subject(r){return "TarımPusula: "+r.no+" numaralı reçeteniz hazır"}
function mailLink(r,to){return "mailto:"+encodeURIComponent(String(to||"").trim()).replace(/%40/g,"@")+"?subject="+encodeURIComponent(subject(r))+"&body="+encodeURIComponent(message(r))}
function mailPayload(r,to){var fm=P.farmer(r.tc),d=P.dealer(r.gln);return{to:String(to).trim(),ad:fm?fm.name:"",konu_tipi:"recete",alanlar:{bayi:d?d.name:"",recete_no:r.no,urun:r.crop,parsel:parcelText(r)||"",ilaclar:summary(r)}}}
var dlg=null;
function openDlg(kind,r){if(!dlg){dlg=document.createElement("dialog");dlg.id="tp-bdlg";document.body.appendChild(dlg)}var wa=kind==="wa";
 dlg.innerHTML='<form method="dialog" id="tp-bform" data-kind="'+kind+'" data-rx="'+esc(r.id)+'"><h2>'+(wa?"WhatsApp'tan bildir":"E-posta ile bildir")+'</h2>'+
  '<label for="tp-bto">'+(wa?'Çiftçinin telefon numarası (isteğe bağlı)':'Çiftçinin e-posta adresi (isteğe bağlı)')+'</label><input id="tp-bto" name="to" '+(wa?'type="tel" inputmode="tel" placeholder="05xx xxx xx xx"':'type="email" placeholder="ornek@eposta.com"')+'>'+
  '<p class="small muted">'+(wa?'Numara boş kalırsa WhatsApp\'ta kişi seçerek gönderirsiniz. İleti kendi telefonunuzdan gider; ücret yoktur.':(CONFIG.emailEndpoint?'İleti sunucu üzerinden otomatik gönderilir.':'E-posta uygulamanız hazır iletiyle açılır; göndermeyi siz onaylarsınız. Otomatik gönderim henüz bağlı değil.'))+'</p>'+
  '<label>İleti</label><textarea name="msg" rows="7" readonly>'+esc(message(r))+'</textarea>'+
  '<div class="actions"><button type="button" class="btn light" data-bildirim="dkapat">Vazgeç</button><button type="submit" class="btn'+(wa?' wa':'')+'" data-bildirim-submit="1">'+(wa?"WhatsApp'ı aç":"E-postayı hazırla")+'</button></div><p class="small muted">Test sürümü: gerçek kişi bilgisi girmeyin.</p></form>';
 dlg.showModal()}
function submitDlg(f){var r=P.S.rx.find(function(x){return x.id===f.dataset.rx});if(!r)return;var to=f.elements.to.value;
 if(f.dataset.kind==="wa"){window.open(waLink(r,to),"_blank","noopener");P.notice("WhatsApp açıldı. Göndermeyi telefonunuzdan onaylayın.")}
 else if(CONFIG.emailEndpoint&&to){fetch(CONFIG.emailEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(mailPayload(r,to))}).then(function(x){if(!x.ok)throw 0;P.notice("E-posta gönderildi.")}).catch(function(){location.href=mailLink(r,to);P.notice("Otomatik gönderim olmadı; e-posta uygulamanız açıldı.")})}
 else{location.href=mailLink(r,to);P.notice("E-posta uygulamanız açıldı. Göndermeyi siz onaylayın.")}
 dlg.close()}

document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("#tp-bell,[data-bildirim]");if(!t)return;
 if(t.id==="tp-bell"){var p=ensurePanel();p.hidden=!p.hidden;if(!p.hidden)p.innerHTML=panelHtml();return}
 var k=t.dataset.bildirim;
 if(k==="izin"){e.preventDefault();if(!canNotify())return;Notification.requestPermission().then(function(){P.render();refreshPanel();P.notice(perm()==="granted"?"Bildirimler açıldı.":"Bildirim izni verilmedi.")})}
 else if(k==="kapat"){ensurePanel().hidden=true}
 else if(k==="temizle"){var me=P.me();save(load().filter(function(x){return!me||x.tc!==me.id}));P.render();refreshPanel()}
 else if(k==="ac"){var a=load(),rec=a.find(function(x){return x.nid===t.dataset.nid});if(rec){rec.read=true;save(a)}ensurePanel().hidden=true;if(rec&&rec.tur==="cikis-onay"&&rec.token){history.replaceState(null,"",location.pathname+"?onay="+encodeURIComponent(rec.token));P.setTab("onay")}else P.setTab("gelen");P.render()}
 else if(k==="wa"||k==="eposta"){var r=P.S.rx.find(function(x){return x.id===t.dataset.rx});if(r)openDlg(k,r)}
 else if(k==="dkapat"){dlg&&dlg.close()}});
document.addEventListener("submit",function(e){if(e.target.id!=="tp-bform")return;e.preventDefault();e.stopImmediatePropagation();submitDlg(e.target)},true);

/* başka sekmeden gelen yeni reçete */
var seen={};load().forEach(function(x){seen[x.nid]=1});
window.addEventListener("storage",function(e){if(e.key!==KEY||isDealerPage)return;var a=load(),fresh=a.filter(function(x){return!seen[x.nid]});a.forEach(function(x){seen[x.nid]=1});
 var ch=importAll();fresh.forEach(function(rec){systemNotify(rec)});
 var me=P.me();if(fresh.some(function(x){return me&&me.role==="farmer"&&me.id===x.tc}))P.notice("🔔 Yeni reçete geldi: "+fresh[0].no);
 if(ch||fresh.length)P.render()});

if(!isDealerPage&&importAll())P.render();
window.TPBildirim={sent:sent,afterRender:afterRender,dealerButtons:dealerButtons,waLink:waLink,mailLink:mailLink,message:message,config:CONFIG};
afterRender();
})();
