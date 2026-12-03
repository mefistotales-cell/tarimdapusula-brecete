#!/usr/bin/env bash
# Çukurova Defteri günlük borsa ve hal fiyat güncellemesi.
# Kullanım: /workspace/fiyatlar/guncelle.sh YYYY-MM-DD [--dry]
# Görünüm: build/sablon.js. Veri ve dağıtım: cek.py, build/patch.js, deploy/build-deploy.js.
set -euo pipefail
ROOT=/workspace/fiyatlar
DATE="${1:-}"
MODE="${2:-}"

if [[ ! "$DATE" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
  echo "Kullanım: $ROOT/guncelle.sh YYYY-MM-DD [--dry]" >&2
  echo "Önce kaynakları çeker, ardından Cloudflare MCP ile çalıştırılacak dry.js (ve --dry değilse live.js) betiğini üretir." >&2
  exit 2
fi
if [[ -n "$MODE" && "$MODE" != "--dry" ]]; then
  echo "İkinci argüman yalnız --dry olabilir." >&2
  exit 2
fi

echo "==> Kaynaklar çekiliyor: $DATE"
python3 "$ROOT/cek.py" "$DATE"
test -f "$ROOT/$DATE/borsa.json" && test -f "$ROOT/$DATE/hal.json"

echo "==> Kuru deneme betiği üretiliyor"
node "$ROOT/deploy/build-deploy.js" "$DATE" --dry

if [[ "$MODE" != "--dry" ]]; then
  echo "==> Canlı dağıtım betiği üretiliyor"
  node "$ROOT/deploy/build-deploy.js" "$DATE" --live
fi

python3 - "$ROOT/$DATE" << 'PY'
import json, sys, os
d = sys.argv[1]
b = json.load(open(os.path.join(d, "borsa.json"), encoding="utf-8"))
h = json.load(open(os.path.join(d, "hal.json"), encoding="utf-8"))
print("borsa.gun", b.get("gun"), "olusturma", b.get("olusturma"))
for x in b.get("borsalar", []):
    tabl = [(t.get("tarih"), len(t.get("satirlar") or [])) for t in x.get("tablolar") or []]
    print(f"  BORSA {x.get('id')} {x.get('durum')} {tabl}  not={x.get('not') or '-'}")
print("hal.gun", h.get("gun"))
for c in h.get("haller", []):
    print(f"  HAL {c.get('id')} {c.get('durum')} {c.get('tarih')} {len(c.get('satirlar') or [])} ürün")
if b.get("alinamayan") or h.get("alinamayan"):
    print("ALINAMAYAN", b.get("alinamayan"), h.get("alinamayan"))
PY

echo
echo "Sonraki adım (Cloudflare MCP execute, hesap a48b67cc313c48d75bdcb3893d543a25, Worker cukurovadefteri):"
echo "  1) $ROOT/deploy/dry.js  çalıştırın."
echo "  2) Sonuç noop veya fiyatSatirDegisti=false ve bantDegisti=false ise durun; canlı dağıtım yok."
echo "  3) Fiyat gerçekten değiştiyse ve dry temizse: bu betiği --dry olmadan çalıştırıp $ROOT/deploy/live.js dosyasını çalıştırın."
echo "  4) live.js, dağıtım kimliğinin değişmediğini PUT öncesi doğrular; başarısız olursa önceki sürüme döner."
echo "  5) Dağıtımdan sonra /borsa.html, /haller.html, ana sayfa ve /hal/adana (301) adreslerini curl ile kontrol edin."
