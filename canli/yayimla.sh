#!/bin/bash
# Kullanım: yayimla.sh <worker.js> <beklenen-modified_on>
# Canlı sürüm beklenen sürümden farklıysa (başka bir kopya arada yayımladıysa) YAYIMLAMAZ.
set -e; W="$1"; BEK="$2"; D=$(dirname "$0"); A=a48b67cc313c48d75bdcb3893d543a25
SIMDI=$(curl -s -H "Authorization: Bearer proxy-injected" "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts" | python3 -c "import json,sys;print([s['modified_on'] for s in json.load(sys.stdin)['result'] if s['id']=='cukurovadefteri'][0])")
[ "$SIMDI" = "$BEK" ] || { echo "DUR: canlı sürüm değişmiş ($SIMDI != $BEK). Yeniden indirip baştan başla."; exit 2; }
node --check "$W"; BOY=$(gzip -c "$W" | wc -c); [ "$BOY" -lt 3000000 ] || { echo "DUR: sıkıştırılmış boyut $BOY >= 3 MB"; exit 3; }
echo '{"main_module":"worker.js","compatibility_date":"2026-11-01","keep_bindings":["secret_text","secret_key"]}' > /tmp/cd-meta.json
curl -s -X PUT -H "Authorization: Bearer proxy-injected" "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts/cukurovadefteri" \
 -F "metadata=@/tmp/cd-meta.json;type=application/json" -F "worker.js=@$W;filename=worker.js;type=application/javascript+module" \
 | python3 -c "import json,sys;d=json.load(sys.stdin);print('yayın',d['success'],d['errors'],(d['result'] or {}).get('modified_on'));sys.exit(0 if d['success'] else 1)"
