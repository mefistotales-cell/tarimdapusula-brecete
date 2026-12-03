# Cloudflare yedek 2026-12-03 (değişiklik öncesi)
- cukurovadefteri/worker.original.js : canlı Worker betiği (7,3 MB, tüm statik dosyalar VARLIKLAR içinde gömülü). Geri alma: bu dosyayı aynı ayarlarla PUT /workers/scripts/cukurovadefteri (BREVO_API_KEY secret_text ve POSTA servis bağı korunur, keep_bindings).
- cukurovadefteri/assets/ : gömülü dosyaların açılmış hali (227 dosya)
- */worker-settings-deployments.json : ayarlar, bağlamalar (yalnız adlar), dağıtım geçmişi. Eski sürüm kimliği: b8b6297a-1e9a-485f-b7e9-a023c540ad19 (cukurovadefteri v39) - Cloudflare panelinden/ API ile bu sürüme geri dağıtılabilir.
- zones-dns-settings-routes.json : 3 bölgenin ayarları (min_tls_version 1.0, always_use_https), DNS, rotalar.
