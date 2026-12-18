// Önizleme (main dışı dal) kurulumları canlı KV ve D1'e yazmamalı: yayin/araclar/canli-yazma.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { canliYazmaIzni } from '../yayin/araclar/canli-yazma.mjs';

const ARAC = join(dirname(fileURLToPath(import.meta.url)), '..', 'yayin', 'araclar');

test('Workers Builds dışında (elle yayın) izin verilir', () => {
  assert.equal(canliYazmaIzni({}).izin, true);
  assert.equal(canliYazmaIzni({ WORKERS_CI_BRANCH: 'dal' }).izin, true);
});

test('Workers Builds içinde yalnız main yazar', () => {
  assert.equal(canliYazmaIzni({ WORKERS_CI: '1', WORKERS_CI_BRANCH: 'main' }).izin, true);
  for (const dal of ['otomatik/ayaz-olcum-1-1', 'claude/x', 'main-deneme', 'Main', '']) {
    assert.equal(canliYazmaIzni({ WORKERS_CI: '1', WORKERS_CI_BRANCH: dal }).izin, false, dal);
  }
  assert.equal(canliYazmaIzni({ WORKERS_CI: '1' }).izin, false, 'dal adı yoksa yazılmaz');
});

// Betikler önizleme dalında ağa hiç çıkmadan durur: geçersiz vekil adresiyle bir istek atılsa hata görünürdü.
const onizleme = { ...process.env, WORKERS_CI: '1', WORKERS_CI_BRANCH: 'otomatik/deneme', CLOUDFLARE_API_TOKEN: 'sahte',
  NODE_USE_ENV_PROXY: '1', HTTPS_PROXY: 'http://127.0.0.1:9', https_proxy: 'http://127.0.0.1:9' };

const calistir = (betik) => execFileSync('sh', ['-c', `"${process.execPath}" "${join(ARAC, betik)}" 2>&1`], { env: onizleme, encoding: 'utf8' });

test('d1-esitle önizleme dalında D1\'e istek atmaz', () => {
  const sonuc = calistir('d1-esitle.mjs');
  assert.match(sonuc, /otomatik\/deneme.*D1 eşitlenmedi/);
  assert.doesNotMatch(sonuc, /eşitlenemedi|yazı D1'de/, 'istek denenmemeli');
});

test('gorsel-yukle önizleme dalında KV\'ye yüklemez', () => {
  const sonuc = calistir('gorsel-yukle.mjs');
  // Eksik görsel yoksa hiç ağa çıkmaz; varsa koruma devreye girer. İki durumda da wrangler çağrılmaz.
  assert.match(sonuc, /hepsi KV'de|canlı KV ve D1'e yazılmaz/);
  assert.doesNotMatch(sonuc, /wrangler|KV'ye yüklendi/);
});
