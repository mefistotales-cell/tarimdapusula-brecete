/* Worker yönlendirme ve önbellek birim testleri. Çalıştırma: node --test test/yayin-yonlendirme.test.mjs */
import test from 'node:test';
import assert from 'node:assert';
import { ESKI_YOLLAR, eskiHedef, onbellek, yolCoz } from '../yayin/yonlendirmeler.js';

test('eski Wix kısa adresleri yeni sayfalara gider', () => {
  assert.strictEqual(eskiHedef('/haberler.html'), '/arsiv.html');
  assert.strictEqual(eskiHedef('/haberler'), '/arsiv.html');
  assert.strictEqual(eskiHedef('/dunya.html'), '/kategori/dunyadan.html');
  assert.strictEqual(eskiHedef('/akilli-tarla.html'), '/kategori/teknoloji.html');
  assert.strictEqual(eskiHedef('/arastirma.html'), '/kategori/arastirma.html');
  assert.strictEqual(eskiHedef('/iletisim.html'), '/hakkimizda.html');
  assert.strictEqual(eskiHedef('/gizlilik.html'), '/veri-guvenligi.html');
  assert.strictEqual(eskiHedef('/gizlilik-politikasi.html'), '/veri-guvenligi.html');
  assert.strictEqual(eskiHedef('/cerez-politikasi.html'), '/cerezler.html');
  assert.strictEqual(eskiHedef('/yazilar-sitemap.xml'), '/sitemap.xml');
  assert.strictEqual(eskiHedef('/pages-sitemap.xml'), '/sitemap.xml');
  assert.strictEqual(eskiHedef('/pricing-plans-sitemap.xml'), '/');
  assert.strictEqual(eskiHedef('/yazi.html'), '/arsiv.html');
  assert.strictEqual(eskiHedef('/yazi'), '/arsiv.html');
  assert.strictEqual(eskiHedef('/yazi/abc.html'), null);
  assert.strictEqual(eskiHedef('/blog'), '/arsiv.html');
  assert.strictEqual(eskiHedef('/blog/index.html'), '/arsiv.html');
  assert.strictEqual(eskiHedef('/blog/tarimsal-yazilim-pilot-saha-testleri.html'), null);
  assert.strictEqual(eskiHedef('/blog-posts-sitemap.xml'), '/sitemap.xml');
  assert.ok(Object.keys(ESKI_YOLLAR).length >= 10);
});

test('sürümlü CSS ve JS uzun önbellek alır, HTML ve haber JSON kısa kalır', () => {
  assert.match(onbellek('/haber/anasayfa.css'), /max-age=31536000/);
  assert.match(onbellek('/haber/anasayfa.js'), /immutable/);
  assert.match(onbellek('/cerez-bandi.js'), /max-age=31536000/);
  assert.strictEqual(onbellek('/haber/icerik.json'), 'public, max-age=300');
  assert.strictEqual(onbellek('/yazi/ornek.html'), 'public, max-age=300');
  assert.strictEqual(onbellek('/sw.js'), 'no-cache');
  assert.match(onbellek('/assets/favicon.png'), /max-age=2592000/);
  assert.match(onbellek('/favicon.ico'), /max-age=2592000/);
});

test('bozuk yüzde kodlamalı adres hata fırlatmaz, null döner (worker 404 gösterir)', () => {
  assert.strictEqual(yolCoz('/%E0%A4%A'), null);
  assert.strictEqual(yolCoz('/%'), null);
  assert.strictEqual(yolCoz('/yazi/ornek.html'), '/yazi/ornek.html');
  assert.strictEqual(yolCoz('/%C3%A7ift%C3%A7i.html'), '/çiftçi.html');
});
