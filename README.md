# cukurovadefteri.com

Bu depo cukurovadefteri.com sitesinin **tek** kaynağıdır. Siteyle ilgili her şey burada durur; başka depo yoktur.

| Klasör | Ne var |
| --- | --- |
| `yayin/` | Canlı sitenin dosyaları (`yayin/site`), Worker kodu, veri tabanı ve görsel araçları. **Yayın talimatı: [`yayin/YAYIN.md`](yayin/YAYIN.md)** |
| `haber-seo/` | Yazı sayfası üreteci. Yalnızca `yayin/araclar/yazi-ekle.mjs` üzerinden çalıştırılır; bütün siteye uygulanmaz. |
| `yonergeler/` | Yazım kuralları, haber araştırma yöntemi ve kaynak listeleri, SEO brifleri ve konu haritası, ön yüz yönergesi. |
| `veri/kuraklik/` | İl bazında SPI/SPEI kuraklık göstergeleri: betikler, veri ve yöntem notu (`YONTEM.md`). |
| `taslaklar/` | Henüz yayımlanmamış yazılar. |
| `test/` | `node --test test/haber-seo.test.js test/yayin-yonlendirme.test.mjs test/yayin-ara.test.mjs test/sema-tamamla.test.mjs` |

## Yayın

`main` dalına yapılan her push, Cloudflare Workers Builds ile yaklaşık bir dakikada kendiliğinden yayına girer (Worker `cukurovadefteri`, Mefistotales@gmail.com hesabı, kök `/yayin`). Başka bir bilgisayardan ya da eski bir kopyadan elle `wrangler deploy` yapılmaz.

Yönergeler ile `yayin/YAYIN.md` çelişirse `YAYIN.md` geçerlidir.

## Taşınanlar (6 Aralık 2026)

- saygitarim.com kaynağı → `saygi-tarim` deposu
- konkordatotakip.org kaynağı → `konkordato-takip` deposu
- Eski B-Reçete paneli, Wix, BKÜ katalog ve bildirim Worker'ı dosyaları silindi (canlı sitede kullanılmıyordu; git geçmişinde duruyor).
- `cukurova-defteri-arastirma`, `-teknoloji`, `-sosyal`, `-youtube`, `-gorevler`, `zeyno`, `zeynep` depoları arşivlendi (salt okunur).

## Kural

Bu depoya gizli anahtar, şifre veya kişisel veri konmaz. `cukurovadefteri` Worker'ındaki `Posta` sınıfı saygitarim ve konkordatotakip sitelerinin formlarınca kullanılır, kaldırılmaz.
