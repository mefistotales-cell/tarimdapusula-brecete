// Resmî fiyat kaynağını yalnız okur ve metnini günlüğe yazar (elle güncellenen kartlar için: ESK, USK, Polatlı,
// TR Hububat, borsa bültenleri). Dosya yazmaz, siteye bir şey işlemez. Sayfadaki PDF bağlantılarını da listeler.
// Kullanım: node yayin/araclar/kaynak-oku.mjs <url> [<url> ...]
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const UA = 'Mozilla/5.0 (compatible; CukurovaDefteri)';
const b = await chromium.launch();
for (const url of process.argv.slice(2)) {
  console.log('\n=================== ' + url);
  try {
    if (/\.pdf(\?|$)/i.test(url)) {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      console.log('HTTP', r.status);
      writeFileSync('/tmp/k.pdf', Buffer.from(await r.arrayBuffer()));
      console.log(execFileSync('pdftotext', ['-layout', '/tmp/k.pdf', '-'], { encoding: 'utf8' }).slice(0, 30000));
      continue;
    }
    const p = await b.newPage({ userAgent: UA });
    const pdf = new Set();
    const xhr = new Set();
    p.on('request', (r) => { if (/\.pdf/i.test(r.url())) pdf.add(r.url()); if (['xhr', 'fetch'].includes(r.resourceType())) xhr.add(r.method() + ' ' + r.url() + (r.postData() ? ' ' + r.postData().slice(0, 300) : '')); });
    const yanit = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => console.log('(ağ sessizleşmedi, devam)'));
    console.log('HTTP', yanit && yanit.status());
    const linkler = await p.$$eval('a[href]', (a) => a.map((x) => x.href).filter((h) => /\.pdf|bulten|fiyat|hububat/i.test(h)));
    console.log('--- metin');
    console.log((await p.innerText('body')).replace(/\n{3,}/g, '\n\n').slice(0, 30000));
    console.log('--- formlar');
    console.log((await p.$$eval('form, select', (f) => f.map((x) => x.outerHTML.replace(/\s+/g, ' ').slice(0, 1500)))).slice(0, 6).join('\n'));
    console.log('--- xhr');
    console.log([...xhr].slice(0, 40).join('\n'));
    console.log('--- bağlantılar');
    console.log([...new Set([...linkler, ...pdf])].slice(0, 80).join('\n'));
    await p.close();
  } catch (e) {
    console.log('HATA', e.message);
  }
}
await b.close();
