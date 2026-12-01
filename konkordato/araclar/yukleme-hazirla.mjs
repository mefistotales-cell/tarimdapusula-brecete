#!/usr/bin/env node
/* Wrangler'ın --dry-run çıktısından (worker.js) Cloudflare MCP `execute` ile çalıştırılacak upload.js üretir.
 * Kullanım: node araclar/yukleme-hazirla.mjs <dry-run-klasoru> "<degisiklik mesaji>"
 * Çıktı: <klasor>/upload.js. İçinde gizli anahtar yoktur; POSTA bağlantısı korunur, panelde konan sırlar keep_bindings ile kalır. */
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const [klasor, mesaj = 'guncelleme'] = process.argv.slice(2);
if (!klasor) { console.error('Kullanım: node araclar/yukleme-hazirla.mjs <klasor> "<mesaj>"'); process.exit(1); }
const kod = readFileSync(join(klasor, 'worker.js'));
let etiket = 'yerel';
try { etiket = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}
const b64 = gzipSync(kod, { level: 9 }).toString('base64');
const metadata = {
  main_module: 'worker.js', compatibility_date: '2026-11-01', compatibility_flags: [], usage_model: 'standard',
  bindings: [{ type: 'service', name: 'POSTA', service: 'cukurovadefteri', entrypoint: 'Posta' }],
  keep_bindings: ['secret_text', 'plain_text'],
  annotations: { 'workers/message': String(mesaj).slice(0, 100), 'workers/tag': etiket }
};
writeFileSync(join(klasor, 'upload.js'), `async () => {
  const b64 = "${b64}";
  const bin = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
  const ds = new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"));
  const workerBytes = new Uint8Array(await new Response(ds).arrayBuffer());
  const metadata = ${JSON.stringify(metadata)};
  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("worker.js", new Blob([workerBytes], { type: "application/javascript+module" }), "worker.js");
  const res = await cloudflare.request({ method: "PUT", path: \`/accounts/\${accountId}/workers/scripts/konkordatotakip\`, body: form });
  const r = res.result || res;
  return { success: res.success !== false, errors: res.errors || [], id: r.id, etag: r.etag, modified_on: r.modified_on, bytes: workerBytes.byteLength };
}
`);
console.log(`upload.js hazır: ${join(klasor, 'upload.js')} (${kod.length} bayt, gzip+base64 ${b64.length})`);
