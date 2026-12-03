const {fs, loadV} = require('./lib.js');

const REDIRECT_TO = '/borsa.html'; // /borsa/ 404 verir; sitedeki gerçek borsa sayfası /borsa.html
const PAGE_KEY = '/hal/adana.html';

function apply(V, tail) {
  const stats = {
    deletedPage: false,
    tickerHref: 0,
    menuRemoved: 0,
    footerRemoved: 0,
    shortFooterFixed: 0,
    bodyRetarget: 0,
    bodyRemoved: 0,
    sitemap: false,
    yazilarSitemap: false,
    llms: false,
    pagesChanged: [],
  };

  if (!V[PAGE_KEY]) throw new Error('hal sayfasi yok');
  delete V[PAGE_KEY];
  stats.deletedPage = true;

  const reps = [];

  // 1) Gövde bağlantıları: yazılarda slot kalsın, borsa sayfasındaki özyinelemeli bağlantı kalksın
  reps.push({
    find: '<a href="/hal/adana.html">Adana hali güncel fiyatları (muz dahil)</a>',
    repl: '<a href="/borsa.html">Adana hali güncel fiyatları (muz dahil)</a>',
    kind: 'bodyRetarget',
  });
  reps.push({
    find: '<a href="/hal/adana.html">Adana hali güncel fiyatları</a>',
    repl: '<a href="/borsa.html">Adana hali güncel fiyatları</a>',
    kind: 'bodyRetarget',
  });
  reps.push({
    find: '<br><a href="/hal/adana.html">Adana hali resmi rayiç bedelleri</a>',
    repl: '',
    kind: 'bodyRemoved',
  });
  reps.push({
    find: ' · <a href="/hal/adana.html">Adana hali</a>',
    repl: '',
    kind: 'bodyRemoved',
  });

  // 2) Menü: "Adana hali" öğesini kaldır (Borsa zaten var)
  reps.push({
    find: '<a href="/borsa.html">Borsa</a><a href="/hal/adana.html">Adana hali</a>',
    repl: '<a href="/borsa.html">Borsa</a>',
    kind: 'menuRemoved',
  });
  reps.push({
    find: '<a href="/borsa.html" aria-current="page">Borsa</a><a href="/hal/adana.html">Adana hali</a>',
    repl: '<a href="/borsa.html" aria-current="page">Borsa</a>',
    kind: 'menuRemoved',
  });
  reps.push({
    find: '<a href="/#borsa">Borsa</a><a href="/hal/adana.html">Adana hali</a>',
    repl: '<a href="/#borsa">Borsa</a>',
    kind: 'menuRemoved',
  });

  // 3) Alt bilgi
  reps.push({
    find: '\n        <li><a href="/hal/adana.html">Adana hali</a></li>',
    repl: '',
    kind: 'footerRemoved',
  });
  reps.push({
    find: '<li><a href="/#borsa">Borsa</a><a href="/hal/adana.html">Adana hali</a></li>',
    repl: '<li><a href="/#borsa">Borsa</a></li>',
    kind: 'shortFooterFixed',
  });

  // 4) Fiyat bandı: bağlantı yeri kalsın, hedef borsa olsun
  reps.push({
    find: 'href="/hal/adana.html"',
    repl: 'href="/borsa.html"',
    kind: 'tickerHref',
  });

  const changed = new Set();
  for (const k of Object.keys(V)) {
    if (V[k].s === undefined) continue;
    let h = V[k].s;
    const orig = h;
    for (const r of reps) {
      if (!h.includes(r.find)) continue;
      const n = h.split(r.find).length - 1;
      h = h.split(r.find).join(r.repl);
      stats[r.kind] += n;
    }
    if (h !== orig) {
      V[k].s = h;
      changed.add(k);
    }
  }

  // 5) sitemap.xml
  const smKey = '/sitemap.xml';
  const smEntry = '<url><loc>https://www.cukurovadefteri.com/hal/adana.html</loc><lastmod>2026-12-02</lastmod></url>\n';
  if (!V[smKey] || !V[smKey].s.includes(smEntry)) {
    // try without trailing newline or different lastmod
    const sm = V[smKey].s;
    const re = /<url><loc>https:\/\/www\.cukurovadefteri\.com\/hal\/adana\.html<\/loc><lastmod>[^<]*<\/lastmod><\/url>\n?/;
    if (!re.test(sm)) throw new Error('sitemap entry missing');
    const before = (sm.match(/<url>/g) || []).length;
    V[smKey].s = sm.replace(re, '');
    const after = (V[smKey].s.match(/<url>/g) || []).length;
    if (after !== before - 1) throw new Error('sitemap count ' + before + ' -> ' + after);
    stats.sitemap = true;
    changed.add(smKey);
  } else {
    const before = (V[smKey].s.match(/<url>/g) || []).length;
    V[smKey].s = V[smKey].s.split(smEntry).join('');
    const after = (V[smKey].s.match(/<url>/g) || []).length;
    if (after !== before - 1) throw new Error('sitemap count');
    stats.sitemap = true;
    changed.add(smKey);
  }

  // 6) yazilar-sitemap.txt
  const ysKey = '/haber/yazilar-sitemap.txt';
  const ysLine = 'https://www.cukurovadefteri.com/hal/adana.html\n';
  if (!V[ysKey].s.includes(ysLine)) throw new Error('yazilar-sitemap line missing');
  V[ysKey].s = V[ysKey].s.split(ysLine).join('');
  stats.yazilarSitemap = true;
  changed.add(ysKey);

  // 7) llms.txt — maddeyi kaldır
  const llmsKey = '/llms.txt';
  const llmsLine = '- [Adana hali fiyatları](https://www.cukurovadefteri.com/hal/adana.html): Adana Büyükşehir Belediyesinin resmi günlük hal rayiç bedelleri, kaynağıyla.\n';
  if (!V[llmsKey].s.includes(llmsLine)) throw new Error('llms line missing');
  V[llmsKey].s = V[llmsKey].s.split(llmsLine).join('');
  stats.llms = true;
  changed.add(llmsKey);

  // 8) ESKI_YOLLAR
  const mark = 'var ESKI_YOLLAR = {';
  if (!tail.includes(mark)) throw new Error('ESKI_YOLLAR yok');
  if (tail.includes('"/hal/adana"')) throw new Error('ESKI_YOLLAR already has hal/adana');
  const insert = 'var ESKI_YOLLAR = {\n  "/hal/adana": "/borsa.html",\n  "/hal/adana.html": "/borsa.html",\n  "/hal/adana/index.html": "/borsa.html",';
  const newTail = tail.replace(mark, insert);

  // 9) hiçbir varlıkta /hal/adana kalmamalı
  const leftover = [];
  for (const k of Object.keys(V)) {
    const s = V[k].s;
    if (s !== undefined && s.includes('/hal/adana')) leftover.push(k);
  }
  if (leftover.length) throw new Error('kalan baglanti: ' + leftover.join(','));
  if (newTail.includes('/hal/adana.html">') ) { /* redirect keys intentionally include paths */ }

  stats.pagesChanged = [...changed].sort();
  stats.redirectTo = REDIRECT_TO;
  return {V, tail: newTail, stats};
}

function transformFile(inPath, outPath) {
  const {src, a, b, V} = loadV(inPath);
  const head = src.slice(0, a);
  const tail = src.slice(b);
  const {V: nV, tail: nTail, stats} = apply(V, tail);
  const out = head + 'var VARLIKLAR = ' + JSON.stringify(nV) + ';\n' + nTail;
  fs.writeFileSync(outPath, out);

  // doğrula
  const chk = loadV(outPath);
  if (chk.src.slice(0, chk.a) !== head) throw new Error('head degisti');
  if (PAGE_KEY in chk.V) throw new Error('sayfa duruyor');
  if (!chk.src.includes('"/hal/adana": "/borsa.html"')) throw new Error('yonlendirme yok');
  if (chk.V['/sitemap.xml'].s.includes('/hal/adana')) throw new Error('sitemap hala listeliyor');
  if (chk.V['/haber/yazilar-sitemap.txt'].s.includes('/hal/adana')) throw new Error('yazilar-sitemap hala listeliyor');
  if (chk.V['/llms.txt'].s.includes('/hal/adana')) throw new Error('llms hala listeliyor');
  for (const k of Object.keys(chk.V)) {
    if (chk.V[k].s && chk.V[k].s.includes('/hal/adana')) throw new Error('kalan ' + k);
  }
  // baş/kuyruk dışında yalnızca beklenen yerler
  const {V: oV} = loadV(inPath);
  const unexpected = [];
  for (const k of new Set([...Object.keys(oV), ...Object.keys(chk.V)])) {
    if (k === PAGE_KEY) continue;
    if (JSON.stringify(oV[k]) === JSON.stringify(chk.V[k])) continue;
    if (!stats.pagesChanged.includes(k)) unexpected.push(k);
  }
  if (unexpected.length) throw new Error('beklenmeyen degisiklik ' + unexpected.join(','));
  return {stats, size: out.length};
}

module.exports = {apply, transformFile, PAGE_KEY, REDIRECT_TO};

if (require.main === module) {
  const IN = process.argv[2];
  const OUT = process.argv[3];
  const r = transformFile(IN, OUT);
  console.log(JSON.stringify(r, null, 2));
}
