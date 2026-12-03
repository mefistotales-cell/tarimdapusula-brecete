function applySitemaps(V) {
  var SITE = 'https://www.cukurovadefteri.com';
  var path = '/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html';
  var url = SITE + path;
  var title = "Çiftçiye 2027'de 325 milyar lira finansman sübvansiyonu, narenciyede Uzak Doğu çağrısı: 3 Aralık tarım gündemi";
  var xmlTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  var ANCHOR = SITE + '/yazi/2026-12-02-adana-kuvvetli-saganak-uretici-tedbir.html';
  var keys = ['/sitemap.xml', '/haber/haber-haritasi.xml', '/haber/yazilar-sitemap.txt'];
  for (var i = 0; i < keys.length; i++) {
    if (!V[keys[i]] || typeof V[keys[i]].s !== 'string') throw new Error('eksik ' + keys[i]);
  }
  function forbid(s, what) {
    if (s.indexOf('/hal/adana') >= 0) throw new Error('hal/adana var: ' + what);
  }

  var sm = V['/sitemap.xml'].s;
  forbid(sm, 'sitemap');
  if (sm.indexOf(url) >= 0) throw new Error('yazı zaten sitemap.xml içinde');
  if (sm.indexOf(SITE + '/haller.html') < 0) throw new Error('haller.html sitemap.xml içinde yok; eklenmeliydi');
  if (sm.indexOf(SITE + '/borsa.html') < 0) throw new Error('borsa.html sitemap.xml içinde yok; eklenmeliydi');
  var smBefore = '<url><loc>' + ANCHOR + '</loc>';
  if (sm.split(smBefore).length !== 2) throw new Error('sitemap çapa');
  var smEntry = '<url><loc>' + url + '</loc><lastmod>2026-12-03</lastmod></url>\n';
  sm = sm.replace(smBefore, smEntry + smBefore);
  if (!sm.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')) throw new Error('sitemap baş');
  if (!sm.endsWith('</urlset>\n')) throw new Error('sitemap son');

  var hh = V['/haber/haber-haritasi.xml'].s;
  forbid(hh, 'haber-haritasi');
  if (hh.indexOf(url) >= 0) throw new Error('yazı zaten haber-haritasi.xml içinde');
  var hhMark = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n';
  if (hh.indexOf('<?xml version="1.0" encoding="UTF-8"?>\n' + hhMark) !== 0) throw new Error('haber-haritasi baş');
  var news = '<url><loc>' + url + '</loc><news:news><news:publication><news:name>Çukurova Defteri</news:name><news:language>tr</news:language></news:publication><news:publication_date>2026-12-03</news:publication_date><news:title>' + xmlTitle + '</news:title></news:news></url>\n';
  hh = hh.replace(hhMark, hhMark + news);
  if (!hh.endsWith('</urlset>\n')) throw new Error('haber-haritasi son');

  var ys = V['/haber/yazilar-sitemap.txt'].s;
  forbid(ys, 'yazilar-sitemap');
  if (ys.indexOf(url) >= 0) throw new Error('yazı zaten yazilar-sitemap.txt içinde');
  if (ys.indexOf(SITE + '/haller.html') >= 0) throw new Error('haller.txt beklenmiyor');
  var ysBefore = ANCHOR + '\n';
  if (ys.split(ysBefore).length !== 2) throw new Error('yazilar çapa');
  ys = ys.replace(ysBefore, url + '\n' + ysBefore);
  if (!ys.endsWith('\n')) throw new Error('yazilar son');

  function set(k, s) {
    var t = V[k].t;
    V[k] = { t: t, s: s };
  }
  set('/sitemap.xml', sm);
  set('/haber/haber-haritasi.xml', hh);
  set('/haber/yazilar-sitemap.txt', ys);
  return { changed: keys.slice(), url: url, smCount: sm.split('<loc>').length - 1, hhCount: hh.split('<loc>').length - 1, ysCount: ys.trim().split(/\n/).length };
}
