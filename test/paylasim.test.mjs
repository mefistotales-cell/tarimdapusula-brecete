import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { manifestYaz } from '../yayin/araclar/paylasim.mjs';

test('paylasim.json: değişmeyen dosyanın degisti zamanı korunur, uretim ilerler', () => {
  const k = mkdtempSync(join(tmpdir(), 'pay-'));
  mkdirSync(join(k, 'yayin/site/haber'), { recursive: true });
  writeFileSync(join(k, 'yayin/site/haber/hal.json'), '{"a":1}');
  const a = manifestYaz(k, new Date('2026-12-16T10:00:00Z'));
  const b = manifestYaz(k, new Date('2026-12-16T12:00:00Z'));
  assert.equal(a.dosyalar.length, 1);
  assert.equal(b.dosyalar[0].degisti, '2026-12-16T10:00Z');
  assert.equal(b.uretim, '2026-12-16T12:00Z');
  writeFileSync(join(k, 'yayin/site/haber/hal.json'), '{"a":2}');
  assert.equal(manifestYaz(k, new Date('2026-12-16T13:00:00Z')).dosyalar[0].degisti, '2026-12-16T13:00Z');
});
