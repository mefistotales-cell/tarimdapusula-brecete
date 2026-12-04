const fs=require('fs');
const {loadV}=require('/workspace/site-yedek/cloudflare-2026-12-03-seo/araclar/lib.js');
const {V}=loadV('/workspace/site-yedek/cloudflare-2026-12-03-mersin-teslim/once/worker.js');
const idx=V['/index.html'].s;
const reM = /(<div class="manset" id="manset" aria-live="polite">)(.*?)(<\/div>\n      <div class="manset-yan" id="manset-yan">)(.*?)(<\/div>\n    <\/div>)/s;
const mm=idx.match(reM);
console.log(mm[2]); console.log('-----'); console.log(mm[4]);
