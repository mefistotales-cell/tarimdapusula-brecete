/* TarımPusula B-Reçete bildirim hizmet çalışanı. Kapsam: /js/brecete/ (sitenin /sw.js dosyasına dokunmaz). */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("notificationclick",function(e){e.notification.close();var url=(e.notification.data&&e.notification.data.url)||"/ciftci-panel.html";
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(list){for(var i=0;i<list.length;i++){var c=list[i];if(c.url.indexOf("ciftci-panel")>-1&&"focus" in c)return c.focus()}return self.clients.openWindow(url)}))});
/* Gerçek uzaktan bildirim (push) için sunucu ve VAPID anahtarı gerekir; o zaman buraya "push" dinleyicisi eklenir. */
