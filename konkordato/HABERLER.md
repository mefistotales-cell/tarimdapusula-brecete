# Son konkordato haberleri: günlük güncelleme

Sayfa: https://www.konkordatotakip.org/haberler/ (ana sayfada son 5 haber, menüde "Haberler", sitemap'te `/haberler/`).
Veri: `icerik/haberler.json`. Sayfayı `uret.mjs` üretir; elle HTML düzenlenmez.

## Ne girer (tür alanı)

| `tur` | Etiket | Örnek |
|---|---|---|
| `sirket` | Şirket | Geçici/kesin mühlet, mühlet uzatma veya kaldırma, tasdik, ret, iflastan dönüş, KAP konkordato açıklamaları |
| `mevzuat` | Mevzuat | İİK değişikliği, Resmî Gazete'de yönetmelik/tarife (Konkordato Talebine Eklenecek Belgeler Yönetmeliği, Gider Avansı Tarifesi), kanun teklifi TBMM'den geçti |
| `karar` | Karar | Anayasa Mahkemesi iptal kararları, Yargıtay HGK / 6. HD emsal kararları, BAM'ın dikkat çeken kararları |
| `istatistik` | İstatistik | Aylık/yıllık konkordato sayıları, il bazlı ilan sayıları, sektör dağılımı |
| `gelisme` | Gelişme | Sektör eğilimleri, KGK / Adalet Bakanlığı / TOBB / meslek odalarının duyuruları, büyük alacaklı bankaların açıklamaları |

## Alanlar

```json
{"tarih":"2026-11-30","tur":"sirket","baslik":"Şirketin tam unvanı ya da haber başlığı","yer":"Mahkeme / il (yoksa boş)","ozet":"1-2 cümle, kendi cümlemizle","kaynak":"Yayın adı","url":"https://..."}
```

- `tarih`: haberin yayın tarihi (YYYY-AA-GG). Gelecek tarih kabul edilmez.
- `ozet`: kaynaktan kopya değil, iki cümleyi geçmeyen özet. Rakam ve tarihler kaynakla birebir aynı olmalı.
- `url`: https, doğrudan habere giden adres. Bağlantılar sayfada yeni sekmede, `rel="nofollow noopener"` ile açılır.

## Kaynak kuralları

1. Yalnızca basın kaynağı (ulusal/yerel gazete, ajans, ekonomi sitesi), KAP açıklamasını aktaran haber, resmî kurum (resmigazete.gov.tr, adalet.gov.tr, kgk.gov.tr, anayasa.gov.tr) ya da kararın tam metnini veren hukuk yayını.
2. Son ~30 gün; en yeni üstte. Haber 200 dönmeli ve içerik tarihle birlikte doğrulanmalı (başlık + tarih kaynakta görülmeli).
3. Gerçek kişi adı yazılmaz (şirket ortakları, komiserler, avukatlar). Yalnızca şirket unvanı, mahkeme ve il.
4. Aynı olay için tek kayıt; aynı mahkemenin aynı gün birden çok kararı tek maddede toplanabilir.
5. Rakip danışmanlık sitelerine ve konkordatotakip.**com** gibi ad benzerliği olan sitelere bağlantı verilmez; ilan toplayıcı siteler yalnızca basın kaynağı yoksa ve resmî ilanı birebir veriyorsa.
6. Söylenti, "iddia edildi" türü haber ve yalnızca sosyal medya paylaşımı girmez.

## Her gün

```bash
cd konkordato
# 1) Son 1-2 günün haberlerini topla (aramalar: "konkordato geçici mühlet", "kesin mühlet verildi",
#    "konkordato tasdik", "KAP konkordato", "Resmî Gazete konkordato", "Yargıtay konkordato", "konkordato sayısı").
#    Her haberi kaynağında aç, tarih ve rakamları doğrula, yeni-haberler.json'a yaz.
node haber-ekle.mjs /tmp/yeni-haberler.json      # denetler, tekrarı atlar, sıralar, siteyi üretir ve paketler
# 2) Bağlantıları denetle
python3 -c "import json,subprocess;[print(subprocess.run(['curl','-sL','-o','/dev/null','-w','%{http_code}','-m','20','-A','Mozilla/5.0',h['url']],capture_output=True,text=True).stdout,h['url']) for h in json.load(open('icerik/haberler.json'))[:10]]"
# 3) Yayına al
npx wrangler@4 deploy --dry-run --outdir /workspace/konkordato-paket-gunluk
node araclar/yukleme-hazirla.mjs /workspace/konkordato-paket-gunluk "haberler: $(date +%F)"
#    upload.js'yi Cloudflare MCP `execute` ile account_id a48b67cc313c48d75bdcb3893d543a25 üzerinde çalıştır
#    (code: "$file:/workspace/konkordato-paket-gunluk/upload.js"). POSTA bağlantısı ve sırlar korunur.
# 4) Kontrol: https://www.konkordatotakip.org/haberler/ 200 ve en üstteki haber yeni; form sayfası çalışıyor.
# 5) Değişikliği git'e işle (icerik/haberler.json + site/).
```

Yeni haber yoksa hiçbir şey yayınlanmaz. `haber-ekle.mjs` en fazla 60 haberi tutar; eskiler JSON'dan düşer.
