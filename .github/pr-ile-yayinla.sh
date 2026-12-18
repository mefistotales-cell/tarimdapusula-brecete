#!/usr/bin/env bash
# Kullanım: .github/pr-ile-yayinla.sh <dal-öneki> <PR başlığı>
#
# Zamanlanmış iş akışlarının main'e doğrudan push yerine kullandığı yayın adımı. "Protect main" kural seti
# main'de PR zorunlu tutar; bu betik kuralı atlatmaz, kuralın istediği yoldan gider:
#   1. Hazır commit'i (HEAD) otomatik/<önek>-<çalışma> dalına gönderir (kural seti yalnız main'i kapsar).
#   2. main'e PR açar ve beklenen commit'i (sha) şart koşarak squash ile birleştirir.
#   3. main ilerlediyse dalı main üzerine yeniden kurar, en çok 3 kez dener.
#   4. Başaramazsa PR'ı kapatır, dalı siler, hata ile çıkar (sitede son geçerli hâl kalır).
# Yetki: yalnız iş akışının kendi GITHUB_TOKEN'ı (contents: write, pull-requests: write). Muafiyet (bypass) yok.
# Çıktı: birleşirse GITHUB_ENV'e YAYINLANDI=1 ve BIRLESME_SHA=<main'deki commit> yazılır.
set -euo pipefail

ONEK="$1"; BASLIK="$2"
DEPO="${GITHUB_REPOSITORY:?}"
DAL="otomatik/${ONEK}-${GITHUB_RUN_ID:?}-${GITHUB_RUN_ATTEMPT:-1}"
GOVDE="Zamanlanmış iş akışı: ${GITHUB_WORKFLOW:-?} · çalışma ${GITHUB_SERVER_URL:-https://github.com}/${DEPO}/actions/runs/${GITHUB_RUN_ID}

Bu PR iş akışı tarafından açılır ve main'in kurallarına uyarak birleştirilir; elle işlem gerekmez."

dal_sil() { gh api -X DELETE "repos/${DEPO}/git/refs/heads/${DAL}" >/dev/null 2>&1 || true; }
# Hangi yoldan çıkılırsa çıkılsın (set -e dahil): birleşmediyse PR kapatılır, dal silinir; main'e bir şey yazılmaz.
NO=""; BIRLESTI=0
temizle() {
  [ "$BIRLESTI" = 1 ] && return 0
  [ -n "$NO" ] && gh api -X PATCH "repos/${DEPO}/pulls/${NO}" -f state=closed >/dev/null 2>&1 || true
  dal_sil
}
trap temizle EXIT

git push -q --force origin "HEAD:refs/heads/${DAL}"
if ! NO=$(gh api "repos/${DEPO}/pulls" -f title="${BASLIK}" -f head="${DAL}" -f base=main -f body="${GOVDE}" --jq .number); then
  NO=""
  echo "::error::PR açılamadı. Depo ayarı gerekebilir: Settings > Actions > General > Workflow permissions >"
  echo "::error::'Allow GitHub Actions to create and approve pull requests'. Sitede son geçerli hâl kalır."
  exit 1
fi
echo "PR #${NO} açıldı (${DAL})"

for i in 1 2 3; do
  SHA=$(git rev-parse HEAD)
  if SONUC=$(gh api -X PUT "repos/${DEPO}/pulls/${NO}/merge" -f merge_method=squash -f sha="${SHA}" \
        -f commit_title="${BASLIK} (#${NO})" --jq .sha 2>&1); then
    echo "PR #${NO} birleşti: ${SONUC}"
    BIRLESTI=1
    dal_sil
    { echo "YAYINLANDI=1"; echo "BIRLESME_SHA=${SONUC}"; } >> "${GITHUB_ENV:-/dev/null}"
    exit 0
  fi
  echo "::warning::Birleştirme denemesi ${i} olmadı: ${SONUC}"
  sleep $((i * 10))
  # main ilerlediyse dalı onun üzerine yeniden kur (aynı iş akışları sıraya girdiği için çakışma beklenmez)
  git fetch -q origin main
  if ! git rebase -q origin/main; then
    git rebase --abort || true
    echo "::error::Dal main üzerine kurulamadı (çakışma)"; break
  fi
  git push -q --force origin "HEAD:refs/heads/${DAL}"
  sleep 5
done

echo "::error::PR #${NO} birleştirilemedi; sitede son geçerli hâl kalır"
exit 1
