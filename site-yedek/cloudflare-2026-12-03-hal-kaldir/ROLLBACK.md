# Cloudflare yedek: Adana hal sayfası kaldırıldı, 3 Aralık 2026

Hesap: mefistotales@gmail.com (a48b67cc313c48d75bdcb3893d543a25). Worker: cukurovadefteri.
Yedek, dağıtımdan hemen önce alınan canlı betiktir (Istanbul saati 13:13).

## Öncesi (canlı sürüm)

Dağıtım kimliği: `a1da179a-0f95-45b5-b3ac-bb65375dd471`
Sürüm kimliği: `e00ca2d2-3f40-4d78-8c89-f013c9510faf`
Oluşturma: 3 Aralık 2026, 13:13:53 (Europe/Istanbul)
Not: Bu sürüm, aynı gün 13:03'teki tıklama çalışmasının üzerine gelen "Borsa buğday tablosu 2 Aralık; yazı başlıkları kısaltıldı" dağıtımıdır. Betik özeti (SHA-256): `391bf93a9825b8e281c27d9ff019436b4263b9128c3e113382de6c06027c2e0f`.

## Sonrası (canlıya alınan sürüm)

Dağıtım kimliği: `2ada2df2-ff50-407c-9204-0e32fd1786a1`
Sürüm kimliği: `f79615df-84cf-4c22-90e3-7dc039caae2c`
Oluşturma: 3 Aralık 2026, 13:16:25 (Europe/Istanbul)
Betik özeti (SHA-256): `d8fcb6cb8f103b065fd9d2357080498e2db46e64eed0a5b1253e23bdfdf3532f`.

Bağlamalar korundu: yalnızca `BREVO_API_KEY` (`secret_text`). Bu Worker'da `POSTA` adlı bir bağlama yok; `Posta` sınıfı betikten dışa aktarılan giriş noktası olarak duruyor. `compatibility_date` 2026-11-01.

## Dosyalar

- cukurovadefteri/worker.original.js : değişiklik öncesi canlı betik (kutuda, ~7 MB; depoya konmadı)
- cukurovadefteri/worker.sonra.js : dağıtılan betik (kutuda, ~7 MB; depoya konmadı)
- cukurovadefteri/worker-settings-deployments.json : bağlamalar ve dağıtım kimlikleri
- once/ ve sonra/ : etkilenen örnek sayfaların yedeği (Adana hal sayfası yalnızca once/ altında)
- araclar/ : uygulanan dönüştürme betiği

## Geri alma

1. Cloudflare panelinde Worker > Deployments > sürüm `e00ca2d2-3f40-4d78-8c89-f013c9510faf` > Rollback. Ya da API: POST /accounts/a48b67cc313c48d75bdcb3893d543a25/workers/scripts/cukurovadefteri/deployments, strategy percentage, versions [{version_id: "e00ca2d2-3f40-4d78-8c89-f013c9510faf", percentage: 100}].
2. Olmazsa: worker.original.js dosyasını aynı ayarlarla PUT /workers/scripts/cukurovadefteri (keep_bindings: ["secret_text"], BREVO_API_KEY korunur).

## Neler değişti

- `/hal/adana.html` sayfası tamamen kaldırıldı.
- `/hal/adana`, `/hal/adana.html` ve `/hal/adana/` (sonundaki eğik çizgi `/hal/adana/index.html` olur) adresleri 301 ile `/borsa.html` sayfasına yönlendirildi. Onaylanan hedef `/borsa/` idi; o adres sitede 404 veriyor, gerçek borsa sayfası `/borsa.html` (`/borsa` zaten oraya 301 yapıyor). `/borsa/` davranışına dokunulmadı.
- `/hal` veya `/hal/` adında bir bölüm sayfası yoktu (zaten 404); silinmedi.
- sitemap.xml ve haber/yazilar-sitemap.txt içinden çıkarıldı (186 → 185 adres). llms.txt'teki Adana hali maddesi kaldırıldı.
- Menü ve alt bilgideki "Adana hali" öğeleri kaldırıldı (Borsa zaten duruyor). Ana sayfa ve narenciye sayfasındaki "Fiyatlar" satırından ve borsa sayfasındaki "resmi rayiç bedelleri" bağlantısından çıkarıldı.
- Üstteki fiyat bandındaki limon/portakal/mandalina bağlantıları `/borsa.html` oldu (etiketler aynı). İki yazıdaki "güncel fiyatlar" bağlantısı da `/borsa.html` oldu.
- Başlık, meta, buğday tablosu, yazı içeriği, icerik.json (149 yazı) ve diğer bağlamalar değişmedi.

## Doğrulama (canlı, curl, 13:16 sonrası)

- `https://www.cukurovadefteri.com/hal/adana`, `/hal/adana.html` ve `/hal/adana/` → 301 `https://www.cukurovadefteri.com/borsa.html`
- `/borsa.html` 200; `/borsa/` ve `/hal`, `/hal/` hâlâ 404
- sitemap.xml içinde `/hal/adana` yok
- Ana sayfa, borsa, arşiv, çerezler, Kozan muz yazısı, llms.txt, yazilar-sitemap.txt içinde `/hal/adana` yok
- Önceki dağıtımın kısaltılmış başlıkları duruyor (TİGEM süt ihalesi, makine parkı hibesi, Adana sağanak uyarısı). Buğday sayfasında 2 Aralık tarihleri duruyor. Ana sayfada en yeni yazılar (Adana sağanak, Kozan muz) ve "Kalıcı rehberler" bölümü duruyor.
