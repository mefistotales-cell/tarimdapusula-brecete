/* Çukurova Defteri: arama motorları ve yapay zekâ tarayıcıları için sabit sayfa üreteci.
 *
 * Neden: Yazılar sayfada JavaScript ile haber/icerik.json dosyasından çiziliyor. JavaScript
 * çalıştırmayan tarayıcılar (ChatGPT, Claude, Perplexity botları) yazı metnini göremiyor.
 * Bu modül her yazı ve kategori için metni HTML'in içinde olan sabit bir sayfa üretir,
 * ana sayfa ile arşivin ham HTML'ine yazı listesini koyar, site haritasını ve llms.txt'yi
 * yeniler, sayfa betiklerini sabit adreslere yönlendirir.
 *
 * Bağımlılığı yoktur: Node'da (cli.mjs) ve Wix'in betik ortamında aynen çalışır.
 * Girdi: uret({ icerik, dosyalar, bugun }) — dosyalar: sitedeki şablon dosyalarının metni.
 * Çıktı: { dosyalar: { 'yol': 'içerik' }, ozet } — yalnızca değişen ya da yeni dosyalar. */
(function (kok) {
  'use strict';

  var SITE = 'https://www.cukurovadefteri.com';
  var SITE_ADI = 'Çukurova Defteri';
  var OG_GORSEL = SITE + '/assets/og.jpg';
  var LOGO = SITE + '/assets/app/icon-512.png';
  var SOSYAL = ['https://www.youtube.com/@CukurovaDefteri', 'https://www.instagram.com/cukurova.defteri/'];
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var KATAD = { 'sorunlar': 'Sorunlar', 'yapilmasi-gerekenler': 'Yapılması Gerekenler', 'destekler-ve-mevzuat': 'Destekler ve Mevzuat', 'muhasebe-ve-vergi': 'Muhasebe ve Vergi', 'b-recete': 'B-Reçete', 'hava-ve-iklim': 'Hava ve iklim', 'dunyadan': 'Dünyadan', 'arastirma': 'Araştırma', 'teknoloji': 'Akıllı Tarla' };
  var KATOZET = {
    'sorunlar': 'Tarlada, piyasada ve kurum kapısında yaşanan somut sorunlar.',
    'yapilmasi-gerekenler': 'Mevzuatta yazan, sahada tutulmayan veya tutulması gereken işler.',
    'destekler-ve-mevzuat': 'Resmî kararlar, destek tutarları ve kayıt şartları.',
    'muhasebe-ve-vergi': 'Makbuz, kesinti, Katma Değer Vergisi ve defter işleri. Eğitim yazısıdır; mali müşavirlik değildir.',
    'b-recete': 'Bitki koruma ürünü satışı, reçete ve üretici kaydı.',
    'hava-ve-iklim': 'Meteoroloji uyarıları, yağış ve tarımı etkileyen iklim haberleri.',
    'teknoloji': 'Tarım ve hayvancılıkta iş gücünden tasarruf sağlayan, Türkiye\'ye katma değer katan teknolojiler. Dron, sürü izleme ve sulama: dünyada ne işe yarıyor, Türkiye\'de kural ne, Çukurova\'da nerede tutulur.',
    'arastirma': 'Bir konuyu bölüm bölüm, kaynağıyla birlikte inceleyen dosyalar. Şu an yayımlanan dizi: Pestisit Dosyası. Dünyadaki programlar ve destekler, Türkiye\'deki çalışmalar ve Çukurova\'daki üreticinin uygulayabileceği örnekler.',
    'dunyadan': 'Amerika, Güney Amerika, Avrupa ve Çin\'de tarım ve hayvancılıktaki yeni teknolojiler, planlar ve araştırmalar. Yedi günden eski haberler Arşiv\'e geçer ama burada listelenmeye devam eder.'
  };
  /* Arşiv kuralı haber/arsiv-kural.js ile aynıdır. */
  var ANA_SAYFA_GUN = 7;
  var ANA_SAYFA_EN_AZ = 6;
  var YAYIN_GUNU = '2026-11-24';
  var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ISARET = 'statik-sayfa';
  /* IndexNow (Bing, Yandex, Seznam, Naver) anahtarı. Gizli değildir: sitenin kökünde <anahtar>.txt olarak durur. */
  var INDEXNOW_ANAHTAR = '304ac7f3048b8f8f89041ce19ff2ebf9';
  var RSS_YOLU = '/haber/rss.xml';
  var HABER_HARITASI_YOLU = '/haber/haber-haritasi.xml';
  var BORSA_YOLU = '/borsa.html';
  /* Çiftçinin Google'da en çok sorduğu sorulara cevap veren kalıcı yazılar (haber-seo/icerik-plani.md).
   * seoBaslik yalnızca <title> içindir; sayfadaki H1 ve yapısal verideki başlık yazının kendi başlığıdır.
   * seoBaslik'taki her rakam yazının gövdesinde geçer. Yazı silinirse satırı kendiliğinden atlanır. */
  var REHBERLER = [
    { id: '2026-11-26-mazot-gubre-temel-destek-odeme', soru: 'Mazot ve gübre desteği ne zaman yatacak, ne kadar?', seoBaslik: 'Mazot ve gübre desteği 2026 ne zaman yatacak? Temel destek dekara 367 TL' },
    { id: '2026-11-24-temel-destek-367-lira', soru: '2026 temel destek dekar başına ne kadar?', seoBaslik: 'Temel destek 2026: dekara 367 TL, buğday ve mısırda 477,10 TL, pamukta 825,75 TL' },
    { id: '2026-11-26-cks-kaydi-2027-son-basvuru', soru: 'ÇKS kaydı nasıl yapılır, son gün ne zaman?', seoBaslik: 'ÇKS kaydı nasıl yapılır, hangi belgeler gerekir? 2027 için son gün 31 Aralık' },
    { id: '2026-11-24-mustahsil-makbuzu-tescil', soru: 'Müstahsil makbuzunda kesinti (stopaj) oranı kaç?', seoBaslik: 'Müstahsil makbuzu stopaj oranları: borsada tescilli yüzde 2, tescilsiz yüzde 4' },
    { id: '2026-11-24-b-recete-kayit-sart', soru: 'B-Reçete nedir, hangi ilaçlar reçeteye bağlı?', seoBaslik: 'B-Reçete nedir? Reçete zorunlu 5 etken madde ve Bakanlık kaydı şartı' },
    { id: '2026-11-26-tmo-urun-bedeli-ne-zaman-odenir', soru: 'TMO ürün bedeli ne zaman yatar?' }
  ];
  var ISARET_SSS = 'sik-sorulanlar';
  /* YouTube videosu konusu aynı olan yazıya gömülür (yazının kendi video alanı boşsa).
   * Eşleşmeler başlık ve yazı içeriği karşılaştırılarak, yalnızca konusu açıkça örtüşen çiftler için yapıldı.
   * dikey: YouTube Shorts (kapak görseli 1080x1920). */
  var VIDEOLAR = {
    '2026-11-22-kose-yuzde-bir-kurali': { id: 'DVYzRdqxi9w', dikey: true },
    '2026-11-22-kose-faiz-konkordato': { id: 'k7FQD-Niw7M', dikey: true },
    '2026-11-14-bugday-mazot-alim-gucu': { id: 'zaalKwVt0EU', dikey: true },
    '2026-11-29-tzob-ciftci-borclari-yapilandirma-talebi': { id: 'xdhVCSKDq4A', dikey: true },
    '2026-11-25-narenciye-ureticisinin-sesi': { id: 'n-1RyL7dkUM', dikey: true },
    '2026-11-27-narenciye-dalda-kaldi': { id: 'pgy3UARTJY4', dikey: true },
    '2026-11-24-tbmm-tarimsal-borc-yapilandirma-teklifi': { id: 'XWK63WMRySo', dikey: false },
    '2026-11-24-girdi-fiyati-yuzde-32-turuncgil-yuzde-58-dustu': { id: 'B5aJ6IZO3vg', dikey: false },
    '2026-11-19-narenciye-karadeniz-ihracat-dalda': { id: 'Rh20bkTjI1U', dikey: false }
  };
  var VIDEO_ADLARI = {};
  var HAKKIMIZDA_YOLU = '/hakkimizda.html';
  var VARSAYILAN_YAZAR = { ad: 'Mustafa Saygı', id: SITE + '/hakkimizda.html#mustafa-saygi' };
  var ILETISIM_EPOSTA = 'bilgi@cukurovadefteri.com'; /* KVKK sayfasında zaten açık olan adres. */

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tarih(t) { var p = String(t || '').split('-'); return p.length === 3 ? (+p[2]) + ' ' + AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function ayAd(t) { var p = String(t || '').split('-'); return p.length === 3 ? AYLAR[+p[1] - 1] + ' ' + p[0] : ''; }
  function sirala(list) { return (list || []).slice().sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : 0; }); }
  function yaziYolu(y) { return '/yazi/' + y.id + '.html'; }
  function katYolu(id) { return '/kategori/' + id + '.html'; }
  function katAd(y, varsayilan) { return KATAD[y.kategori] || y.etiket || varsayilan || (y.tur === 'kose' ? 'Köşe yazısı' : 'Haber'); }
  function katLink(y) { return y.kategori ? katYolu(y.kategori) : '/#haberler'; }
  function okumaSuresi(y) { var k = (y.govde || []).join(' ').split(/\s+/).length; return Math.max(1, Math.round(k / 200)); }
  function jsonLd(nesne) { return '<script type="application/ld+json">' + JSON.stringify(nesne).replace(/</g, '\\u003c') + '</script>'; }

  /* Meta açıklama: özetin cümle sınırında en fazla 160 karakterlik kısmı. */
  function kisaAciklama(metin, sinir) {
    sinir = sinir || 160;
    var t = String(metin || '').replace(/\s+/g, ' ').trim();
    if (t.length <= sinir) return t;
    /* Cümle sonu: nokta, ünlem ya da soru işaretinden sonra boşluk ve büyük harf (10.00 gibi sayılar bölünmez). */
    var sonuc = '';
    var re = /[.!?](?=\s+["“'(]?[A-ZÇĞİÖŞÜ0-9])/g;
    var m;
    while ((m = re.exec(t)) !== null) {
      var aday = t.slice(0, m.index + 1);
      if (aday.length > sinir) break;
      sonuc = aday;
    }
    if (!sonuc && t.length <= sinir) sonuc = t;
    sonuc = sonuc.trim();
    if (sonuc.length >= 70) return sonuc;
    var kes = t.slice(0, sinir - 1);
    kes = kes.slice(0, kes.lastIndexOf(' ')).replace(/[,;:\s]+$/, '');
    return kes + '…';
  }

  function gunTarihi(t) { var p = String(t || '').split('-'); return p.length === 3 ? Date.UTC(+p[0], +p[1] - 1, +p[2]) : null; }
  function arsivdeMi(y, bugun) {
    var t = gunTarihi(y && y.tarih);
    if (t == null) return true;
    if (t < gunTarihi(YAYIN_GUNU)) return true;
    return t < gunTarihi(bugun) - (ANA_SAYFA_GUN - 1) * 864e5;
  }
  function anaSayfaYazilari(list, bugun) {
    var hepsi = sirala(list);
    var taze = hepsi.filter(function (y) { return !arsivdeMi(y, bugun); });
    if (taze.length >= ANA_SAYFA_EN_AZ || taze.length === hepsi.length) return taze;
    return hepsi.slice(0, ANA_SAYFA_EN_AZ);
  }
  function arsivYazilari(list, bugun) { return sirala(list).filter(function (y) { return arsivdeMi(y, bugun); }); }

  /* Şablonda tek bir kabın içini değiştirir. Kap bulunamaz ya da birden çok çıkarsa hata verir. */
  function kabiDoldur(html, id, ic) {
    var say = html.split('id="' + id + '"').length - 1;
    var ac = new RegExp('<(div|ul|section|article|p|h1|span)\\b[^>]*\\bid="' + id + '"[^>]*>').exec(html);
    if (say !== 1 || !ac) throw new Error('Şablonda #' + id + ' kabı tek ve beklenen biçimde değil.');
    /* Aynı adlı iç içe etiketleri sayarak kabın kendi kapanışını bul (önceden doldurulmuş kap da olabilir). */
    var etiket = ac[1];
    var bas = ac.index + ac[0].length;
    var tara = new RegExp('<(/?)' + etiket + '\\b[^>]*>', 'g');
    tara.lastIndex = bas;
    var derinlik = 1;
    var t;
    while ((t = tara.exec(html)) !== null) {
      derinlik += t[1] ? -1 : 1;
      if (derinlik === 0) return html.slice(0, bas) + ic + html.slice(t.index);
    }
    throw new Error('#' + id + ' kabının kapanışı bulunamadı.');
  }
  function tekDegistir(html, eski, yeni, ad) {
    var say = html.split(eski).length - 1;
    if (say !== 1) throw new Error((ad || 'Metin') + ' şablonda ' + say + ' kez bulundu, 1 bekleniyordu: ' + eski.slice(0, 80));
    return html.split(eski).join(yeni);
  }
  function metaDegistir(html, ad, deger, ozellik) {
    var nitelik = ozellik ? 'property' : 'name';
    var re = new RegExp('<meta ' + nitelik + '="' + ad + '" content="[^"]*">');
    if (!re.test(html)) throw new Error('meta ' + ad + ' bulunamadı');
    return html.replace(re, '<meta ' + nitelik + '="' + ad + '" content="' + esc(deger) + '">');
  }
  function basligiDegistir(html, baslik) {
    if (!/<title>[^<]*<\/title>/.test(html)) throw new Error('title bulunamadı');
    return html.replace(/<title>[^<]*<\/title>/, '<title>' + esc(baslik) + '</title>');
  }
  /* Daha önceki bir çalıştırmanın eklediği bloğu kaldırıp yenisini </head> öncesine koyar. */
  function basaEkle(html, ek) {
    html = html.replace(new RegExp('<!-- ' + ISARET + ' -->[\\s\\S]*?<!-- /' + ISARET + ' -->\\n?', 'g'), '');
    return tekDegistir(html, '</head>', '<!-- ' + ISARET + ' -->\n' + ek + '\n<!-- /' + ISARET + ' -->\n</head>', '</head>');
  }
  function betikKaldir(html, ad) {
    var re = new RegExp('<script src="/haber/' + ad + '\\.js[^"]*" defer></script>\\n?');
    if (!re.test(html)) throw new Error(ad + '.js betiği şablonda yok');
    return html.replace(re, '');
  }
  function sosyalMeta(o) {
    return [
      '<link rel="canonical" href="' + esc(o.url) + '">',
      '<meta property="og:url" content="' + esc(o.url) + '">',
      '<meta property="og:image" content="' + OG_GORSEL + '">',
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">',
      '<link rel="alternate" type="application/rss+xml" title="' + SITE_ADI + '" href="' + SITE + RSS_YOLU + '">'
    ].join('\n');
  }
  function kurulus() {
    return { '@type': 'NewsMediaOrganization', '@id': SITE + '/#kurulus', 'name': SITE_ADI, 'url': SITE + '/', 'logo': { '@type': 'ImageObject', 'url': LOGO, 'width': 512, 'height': 512 }, 'sameAs': SOSYAL, 'address': { '@type': 'PostalAddress', 'addressLocality': 'Tarsus', 'addressRegion': 'Mersin', 'addressCountry': 'TR' },
      'founder': { '@id': VARSAYILAN_YAZAR.id }, 'email': ILETISIM_EPOSTA, 'correctionsPolicy': SITE + HAKKIMIZDA_YOLU + '#duzeltme' };
  }
  /* Hakkımızda sayfası: Mustafa Saygı'yı kendi işleriyle (köşe yazıları, YouTube serileri) tanıtır.
   * Yalnızca site sahibinin verdiği bilgiler ve sitede zaten yayımlanmış olanlar kullanılır. */
  function hakkimizdaSayfasi(sablon, hepsi, videoListeleri) {
    var url = SITE + HAKKIMIZDA_YOLU;
    var koseler = hepsi.filter(function (y) { return y.tur === 'kose' && yazarAdi(y) === VARSAYILAN_YAZAR.ad; });
    var koseListesi = koseler.length ? '<ul>' + koseler.map(function (y) { return '<li><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a> <span class="ara">' + esc(tarih(y.tarih)) + '</span></li>'; }).join('') + '</ul>' : '';
    var seriler = (videoListeleri || []).filter(function (l) { return l && l.ad; });
    var seriListesi = seriler.length ? '<ul>' + seriler.map(function (l) { return '<li><b>' + esc(l.ad) + '</b>' + (l.aciklama ? ': ' + esc(l.aciklama) : '') + '</li>'; }).join('') + '</ul>' : '';
    var ic = '<div class="govde hakkimizda">' +
      '<h2 id="mustafa-saygi">Mustafa Saygı</h2>' +
      '<p>Çukurova Defteri\'ni Mustafa Saygı kurdu ve yazıyor. 15 yıldır tarım sektöründe çalışıyor. Tarımın içinden geliyor; çiftçinin derdini masa başından değil, sorunun doğduğu yerden, tarladan, bahçeden, ahırdan ve kurum kapısından biliyor.</p>' +
      '<p>Bu yıllar boyunca tarımdaki ve hayvancılıktaki eksikleri sahada gördü; ne işlediğini, neyin işlemediğini yaşayarak öğrendi, bu konularda fikir ve tecrübe sahibi oldu. Çukurova Defteri\'ni de o yüzden kurdu: sorunu kaynağıyla yazmak ve neyin değişmesi gerektiğini açıkça söylemek için.</p>' +
      '<p>Yazılarında çiftçinin hesabını tarladan başlatıyor: ürünün dalda kalması, ekimin pazar belli olmadan yapılması, aynı gün aynı üründe oluşan fiyat uçurumu, yüksek faiz ve borç, ziraat odasının çiftçiye bakışı, kanunda yazan destek hedefinin neden tutmadığı. Çukurova üreticisinin sesini Tarsus\'tan duyuruyor.</p>' +
      (koseListesi ? '<h2>Köşe yazıları</h2>' + koseListesi : '') +
      '<h2>YouTube\'da</h2>' +
      '<p>Aynı dertleri <a href="' + SOSYAL[0] + '">Çukurova Defteri YouTube kanalında</a> videoyla anlatıyor' + (seriListesi ? ':' : '.') + '</p>' + seriListesi +
      '<p>Kısa videolar ve sahadan notlar <a href="' + SOSYAL[1] + '">Instagram\'da</a>.</p>' +
      '<h2>Çukurova Defteri</h2>' +
      '<p>Tarsus, Mersin merkezli bağımsız bir tarım yayını. Çukurova ve Türkiye çiftçisinin gündemini izler: destek ödemeleri, mevzuat, girdi maliyetleri, ürün fiyatları, vergi ve evrak, B-Reçete, iklim ve tarımda yeni teknolojiler. Ticaret borsalarının fiyatlarını her gün yayımlar.</p>' +
      '<h2 id="duzeltme">Hata ve düzeltme</h2>' +
      '<p>Bir yazıda hata görürseniz <a href="mailto:' + ILETISIM_EPOSTA + '">' + ILETISIM_EPOSTA + '</a> adresine yazın. Doğrulanan hata yazının içinde düzeltilir.</p>' +
      '<h2>İletişim</h2>' +
      '<p>E-posta: <a href="mailto:' + ILETISIM_EPOSTA + '">' + ILETISIM_EPOSTA + '</a><br>Yaşadığınız bir sorunu haber yapmamızı istiyorsanız <a href="/#sorun">"Sorununu anlat" formunu</a> kullanın. Adınızı izniniz olmadan yayımlamıyoruz.<br>Kişisel verilerin işlenmesi: <a href="/kvkk.html">KVKK Aydınlatma Metni</a>.</p>' +
      '</div>';
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'ProfilePage', '@id': url, 'url': url, 'name': 'Hakkımızda | ' + SITE_ADI, 'inLanguage': 'tr-TR', 'isPartOf': { '@id': SITE + '/#site' }, 'about': { '@id': SITE + '/#kurulus' }, 'mainEntity': { '@id': VARSAYILAN_YAZAR.id } },
      kisi(),
      kurulus()
    ] };
    var html = sablon;
    html = basligiDegistir(html, 'Mustafa Saygı: Çukurova Defteri\'nin kurucusu ve yazarı | ' + SITE_ADI);
    html = metaDegistir(html, 'description', '15 yıldır tarım sektöründe çalışan, tarımdaki ve hayvancılıktaki eksikleri sahada gören Mustafa Saygı: köşe yazıları, YouTube serileri, iletişim.');
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld) + '\n<style>.hakkimizda h2{margin-top:1.8em}.hakkimizda li{margin:.45em 0}.hakkimizda li .ara{white-space:nowrap}</style>');
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · Hakkımızda');
    html = kabiDoldur(html, 'kat-baslik', 'Hakkımızda');
    html = kabiDoldur(html, 'kat-ozet', 'Tarımın içinden, sorunun kaynağından yazan bağımsız bir yayın.');
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="yazi"$1');
    html = kabiDoldur(html, 'kat-liste', ic);
    html = kabiDoldur(html, 'guncel', '');
    return html;
  }
  /* Yazar alanı boş ya da yayının adı yazılı olan yazılarda yazar, yayını kuran ve yazan Mustafa Saygı'dır
   * (site sahibinin 29 Kasım 2026 talimatı). Başka bir kişi adı yazılıysa o kullanılır. */
  function yazarAdi(y) {
    var ad = (y.yazar || '').trim();
    return !ad || ad === SITE_ADI ? VARSAYILAN_YAZAR.ad : ad;
  }
  function yazarNesnesi(y) {
    var ad = yazarAdi(y);
    if (ad === VARSAYILAN_YAZAR.ad) return { '@id': VARSAYILAN_YAZAR.id };
    return { '@type': 'Person', 'name': ad };
  }
  function kisi() {
    return { '@type': 'Person', '@id': VARSAYILAN_YAZAR.id, 'name': VARSAYILAN_YAZAR.ad, 'url': SITE + HAKKIMIZDA_YOLU, 'jobTitle': 'Kurucu ve yazar', 'description': '15 yıldır tarım sektöründe çalışan, tarımdaki ve hayvancılıktaki eksikleri sahada gören yazar; Çukurova Defteri\'nin kurucusu.', 'worksFor': { '@id': SITE + '/#kurulus' }, 'sameAs': SOSYAL, 'knowsAbout': ['Tarım', 'Hayvancılık', 'Çiftçi sorunları', 'Tarımsal destekler', 'Çukurova'] };
  }
  function yazarBag(y) {
    var ad = yazarAdi(y);
    return ad === VARSAYILAN_YAZAR.ad ? '<a href="' + HAKKIMIZDA_YOLU + '" rel="author">' + esc(ad) + '</a>' : esc(ad);
  }

  /* Ana sayfa ve liste kartları: haber/anasayfa.js ile aynı biçim, sabit adreslerle. */
  function ara(y, varsayilan) {
    var parca = ['<span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y, varsayilan)) + '</a></span>', esc(tarih(y.tarih))];
    if (y.yer) parca.push(esc(y.yer));
    if (y.yazar && y.tur === 'kose') parca.push(esc(y.yazar));
    return '<p class="ara">' + parca.join(' · ') + '</p>';
  }
  function haberKarti(y, buyuk, varsayilan, dizi) {
    return '<article class="haber' + (buyuk ? ' buyuk' : '') + '">' +
      (dizi && y.dizi ? '<p class="dizi-etiket">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</p>' : '') +
      '<h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3>' +
      '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, varsayilan) + '</article>';
  }

  function yaziSayfasi(sablon, y, hepsi) {
    var kose = y.tur === 'kose';
    var url = SITE + yaziYolu(y);
    var kat = katAd(y);
    var aciklama = kisaAciklama(y.ozet);
    var bilgi = [y.kategori ? '<span class="etiket"><a href="' + katYolu(y.kategori) + '">' + esc(kat) + '</a></span>' : '<span class="etiket">' + esc(kat) + '</span>',
      '<time datetime="' + esc(y.tarih) + '">' + esc(tarih(y.tarih)) + '</time>'];
    if (y.yer) bilgi.push(esc(y.yer));
    bilgi.push('Yazan: ' + yazarBag(y));
    bilgi.push(okumaSuresi(y) + ' dk okuma');
    var paylas = encodeURIComponent(url);
    var video = '';
    if (y.video) {
      video = '<div class="yazi-video"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(y.video) + '" title="' + esc(y.baslik) + '" allowfullscreen loading="lazy"></iframe></div>';
    } else if (VIDEOLAR[y.id]) {
      var v = VIDEOLAR[y.id];
      var vAd = VIDEO_ADLARI[v.id] || y.baslik;
      video = '<div class="yazi-video"' + (v.dikey ? ' style="aspect-ratio:9/16;max-width:340px;margin-left:auto;margin-right:auto"' : '') + '><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '" title="' + esc(vAd) + '" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>' +
        '<p class="ara" style="text-align:center">Video: <a href="https://www.youtube.com/' + (v.dikey ? 'shorts/' : 'watch?v=') + encodeURIComponent(v.id) + '">' + esc(vAd) + '</a> · Çukurova Defteri YouTube</p>';
    }
    var makale = '<article class="yazi' + (kose ? ' kose-yazisi' : '') + '" id="yazi">' +
      (y.kategori ? '<p class="kırıntı"><a href="/">Ana sayfa</a> · <a href="' + katYolu(y.kategori) + '">' + esc(kat) + '</a></p>' : '') +
      '<p class="ara">' + bilgi.join(' · ') + '</p>' +
      (y.dizi ? '<p class="dizi-etiket"><a href="' + katYolu('arastirma') + '">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</a></p>' : '') +
      '<h1>' + esc(y.baslik) + '</h1>' +
      '<p class="yazi-ozet">' + esc(y.ozet) + '</p>' + video +
      '<div class="govde">' + (y.govde || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      ((y.kaynaklar || []).length ? '<aside class="kaynaklar" aria-labelledby="kaynak-baslik"><h2 id="kaynak-baslik">Kaynaklar</h2><ol>' + y.kaynaklar.map(function (k) { return '<li><a href="' + esc(k.url) + '" target="_blank" rel="noopener nofollow">' + esc(k.ad) + '</a></li>'; }).join('') + '</ol></aside>' : '') +
      '<div class="paylas"><span>Paylaş</span>' +
      '<a href="https://wa.me/?text=' + encodeURIComponent(y.baslik + ' ') + paylas + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a href="https://x.com/intent/post?text=' + encodeURIComponent(y.baslik) + '&amp;url=' + paylas + '" target="_blank" rel="noopener">X</a>' +
      '<button type="button" id="kopyala">Bağlantıyı kopyala</button></div></article>';

    var ayni = y.dizi ? hepsi.filter(function (x) { return x.id !== y.id && x.dizi && x.dizi.ad === y.dizi.ad; }) : [];
    ayni = ayni.concat(hepsi.filter(function (x) { return x.id !== y.id && y.kategori && x.kategori === y.kategori && ayni.indexOf(x) < 0; }));
    var digerleri = ayni.concat(hepsi.filter(function (x) { return x.id !== y.id && ayni.indexOf(x) < 0; })).slice(0, 3);
    var diger = digerleri.map(function (x) {
      return '<article class="haber"><h3><a href="' + yaziYolu(x) + '">' + esc(x.baslik) + '</a></h3><p class="ozet">' + esc(x.ozet) + '</p><p class="ara"><span class="etiket">' + esc(x.etiket || '') + '</span> · ' + esc(tarih(x.tarih)) + '</p></article>';
    }).join('');

    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': kose ? 'OpinionNewsArticle' : 'NewsArticle', '@id': url + '#yazi', 'mainEntityOfPage': url, 'url': url,
        'headline': y.baslik, 'description': aciklama, 'inLanguage': 'tr-TR', 'datePublished': y.tarih, 'dateModified': y.tarih,
        'image': [OG_GORSEL], 'author': [yazarNesnesi(y)], 'publisher': { '@id': SITE + '/#kurulus' },
        'articleSection': kat, 'wordCount': (y.govde || []).join(' ').split(/\s+/).length,
        'contentLocation': y.yer ? { '@type': 'Place', 'name': y.yer } : undefined,
        'isPartOf': y.dizi ? { '@type': 'CreativeWorkSeries', 'name': y.dizi.ad } : undefined,
        'citation': (y.kaynaklar || []).filter(function (k) { return k.url; }).map(function (k) { return { '@type': 'CreativeWork', 'name': k.ad, 'url': k.url }; }) },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': kat, 'item': SITE + (y.kategori ? katYolu(y.kategori) : '/') },
        { '@type': 'ListItem', 'position': 3, 'name': y.baslik } ] },
      kurulus(),
      kisi()
    ] };

    var rehber = REHBERLER.filter(function (r) { return r.id === y.id && r.seoBaslik; })[0];
    var html = sablon;
    html = basligiDegistir(html, (rehber ? rehber.seoBaslik : y.baslik) + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', aciklama);
    html = metaDegistir(html, 'og:type', 'article', true);
    html = metaDegistir(html, 'og:title', y.baslik, true);
    html = metaDegistir(html, 'og:description', aciklama, true);
    html = betikKaldir(html, 'yazi');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n<meta property="article:published_time" content="' + esc(y.tarih) + '">\n<meta property="article:section" content="' + esc(kat) + '">\n' + jsonLd(ld) +
      '\n<script>document.documentElement.classList.add(\'js\');document.addEventListener(\'DOMContentLoaded\',function(){if(window.CD_REKLAM&&CD_REKLAM.yaziyaKoy)CD_REKLAM.yaziyaKoy();var b=document.getElementById(\'kopyala\');if(b)b.addEventListener(\'click\',function(){try{navigator.clipboard.writeText(location.href).then(function(){b.textContent=\'Kopyalandı\';});}catch(e){b.textContent=\'Kopyalanamadı\';}});});</script>');
    html = html.replace(/<article class="yazi" id="yazi"[^>]*>[\s\S]*?<\/article>/, function () { return makale; });
    if (html.indexOf(makale) < 0) throw new Error('yazi.html şablonunda #yazi bulunamadı');
    html = kabiDoldur(html, 'diger', diger);
    return html;
  }

  function kategoriSayfasi(sablon, id, hepsi, guncelleme) {
    var ad = KATAD[id];
    var url = SITE + katYolu(id);
    var liste = hepsi.filter(function (y) { return y.kategori === id || (y.ekKategoriler || []).indexOf(id) >= 0; });
    var kartlar = liste.map(function (y) {
      return '<article class="haber">' +
        (y.dizi ? '<p class="dizi-etiket">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</p>' : '') +
        '<h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3>' +
        '<p class="ozet">' + esc(y.ozet) + '</p>' +
        '<p class="ara">' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + (y.yazar ? ' · ' + esc(y.yazar) : '') + '</p></article>';
    }).join('') || '<p class="yer-tutucu">Bu kategoride henüz yazı yok.</p>';
    var aciklama = kisaAciklama(ad + ': ' + KATOZET[id]);
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, 'url': url, 'name': ad + ' | ' + SITE_ADI, 'description': aciklama, 'inLanguage': 'tr-TR', 'isPartOf': { '@id': SITE + '/#site' },
        'mainEntity': { '@type': 'ItemList', 'numberOfItems': liste.length, 'itemListElement': liste.slice(0, 50).map(function (y, i) { return { '@type': 'ListItem', 'position': i + 1, 'url': SITE + yaziYolu(y), 'name': y.baslik }; }) } },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': ad } ] }
    ] };
    var html = sablon;
    html = basligiDegistir(html, ad + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', aciklama);
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld));
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · ' + esc(ad));
    html = kabiDoldur(html, 'kat-baslik', esc(ad));
    html = kabiDoldur(html, 'kat-ozet', esc(KATOZET[id]));
    html = kabiDoldur(html, 'kat-liste', kartlar);
    html = kabiDoldur(html, 'guncel', 'İçerik son güncelleme: ' + esc(tarih(guncelleme)));
    return html;
  }

  function anaSayfa(sablon, hepsi, bugun, bo) {
    var dunya = hepsi.filter(function (y) { return y.kategori === 'dunyadan'; });
    var arastirma = hepsi.filter(function (y) { return y.kategori === 'arastirma'; });
    var teknoloji = hepsi.filter(function (y) { return y.kategori === 'teknoloji'; });
    var yurt = hepsi.filter(function (y) { return y.kategori !== 'dunyadan' && y.kategori !== 'arastirma' && y.kategori !== 'teknoloji'; });
    var ana = anaSayfaYazilari(yurt, bugun);
    var haber = ana.filter(function (y) { return y.tur === 'haber'; });
    var kose = ana.filter(function (y) { return y.tur === 'kose'; });
    var mansetAdaylari = haber.filter(function (y) { return !y.sonYazilar; });
    var bas = mansetAdaylari[0];
    var kalan = haber.filter(function (y) { return y.sonYazilar; }).concat(mansetAdaylari.slice(3));
    var tazeDunya = dunya.filter(function (y) { return !arsivdeMi(y, bugun); });
    var arsivSayisi = arsivYazilari(hepsi, bugun).length;

    var html = sablon;
    html = kabiDoldur(html, 'manset', bas ? ara(bas, 'Haber') + '<h2><a href="' + yaziYolu(bas) + '">' + esc(bas.baslik) + '</a></h2><p class="ozet">' + esc(bas.ozet) + '</p><a class="devam" href="' + yaziYolu(bas) + '">Yazının tamamı ' + OK + '</a>' : '');
    html = kabiDoldur(html, 'manset-yan', mansetAdaylari.slice(1, 3).map(function (y) {
      return '<article class="yan-haber">' + ara(y, 'Haber') + '<h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p></article>';
    }).join(''));
    html = kabiDoldur(html, 'haber-listesi', kalan.map(function (y, i) { return haberKarti(y, i === 0, 'Haber'); }).join(''));
    html = kabiDoldur(html, 'arsiv-bag', arsivSayisi ? '<a href="/arsiv.html">Daha eski ' + arsivSayisi + ' yazı Arşiv\'de</a>' : '');
    html = kabiDoldur(html, 'koseler', kose.slice(0, 4).map(function (y) {
      return '<article class="kose"><span class="tirnak" aria-hidden="true">“</span><h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, 'Köşe yazısı') + '</article>';
    }).join(''));
    html = kabiDoldur(html, 'dunya-listesi', (tazeDunya.length ? tazeDunya : dunya.slice(0, 3)).slice(0, 4).map(function (y, i) { return haberKarti(y, i === 0, 'Dünyadan'); }).join(''));
    html = kabiDoldur(html, 'arastirma-listesi', arastirma.slice(0, 4).map(function (y, i) { return haberKarti(y, i === 0, 'Araştırma', true); }).join(''));
    html = kabiDoldur(html, 'akilli-tarla-listesi', teknoloji.slice(0, 4).map(function (y, i) { return haberKarti(y, i === 0, 'Akıllı Tarla'); }).join(''));
    html = html.replace(/\s*<noscript><p>Yazıları görmek için tarayıcınızda JavaScript'i açın\.<\/p><\/noscript>/, '');
    html = sikSorulanlar(html, hepsi, bo);
    if (bo && (bo.borsalar || []).length) {
      html = kabiDoldur(html, 'borsa-tablolar', borsaTablolari(bo));
      html = kabiDoldur(html, 'borsa-guncel', 'Güncelleme: ' + esc(tarih(bo.guncelleme)) + ' · <a href="' + BORSA_YOLU + '">Tüm borsa fiyatları</a>');
    }
    var ld = { '@context': 'https://schema.org', '@graph': [
      kurulus(),
      { '@type': 'WebSite', '@id': SITE + '/#site', 'url': SITE + '/', 'name': SITE_ADI, 'inLanguage': 'tr-TR', 'publisher': { '@id': SITE + '/#kurulus' },
        'description': 'Tarımdaki sorunları ve hayata geçmesi gereken konuları kaynağıyla yazan bağımsız tarım yayını. Tarsus, Mersin.' }
    ] };
    html = basaEkle(html, sosyalMeta({ url: SITE + '/' }) + '\n' + jsonLd(ld));
    return html;
  }

  /* Ana sayfada borsa bölümünden önce "Çiftçinin sık sorduğu" kutusu. Betikler bu bölüme dokunmaz.
   * Önceki çalıştırmanın eklediği kutu işaretlerinden bulunup yenisiyle değiştirilir. */
  function sikSorulanlar(html, hepsi, bo) {
    html = html.replace(new RegExp('<!-- ' + ISARET_SSS + ' -->[\\s\\S]*?<!-- /' + ISARET_SSS + ' -->\\n?', 'g'), '');
    var kartlar = REHBERLER.map(function (r) {
      var y = hepsi.filter(function (x) { return x.id === r.id; })[0];
      if (!y) return '';
      return '<article class="haber"><h3><a href="' + yaziYolu(y) + '">' + esc(r.soru) + '</a></h3><p class="ozet">' + esc(kisaAciklama(y.ozet, 170)) + '</p><p class="ara"><span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y)) + '</a></span> · ' + esc(tarih(y.tarih)) + '</p></article>';
    }).join('');
    if (bo && (bo.borsalar || []).length) {
      kartlar += '<article class="haber"><h3><a href="' + BORSA_YOLU + '">Borsada mısır, pamuk ve buğday kaç lira?</a></h3><p class="ozet">Adana, Konya, Polatlı ve Mersin ticaret borsalarının son resmi fiyatları, kaynağıyla. TL/kg.</p><p class="ara"><span class="etiket"><a href="' + BORSA_YOLU + '">Borsa</a></span> · ' + esc(tarih(bo.guncelleme)) + '</p></article>';
    }
    if (!kartlar) return html;
    var bolum = '<!-- ' + ISARET_SSS + ' -->\n<section class="bolum" id="sik-sorulanlar" aria-labelledby="sss-baslik"><div class="kap"><div class="bolum-bas"><div><h2 id="sss-baslik">Çiftçinin sık sorduğu</h2><p>Destek ödemeleri, kayıtlar, vergi ve fiyatlar: kaynağıyla, güncel cevaplar.</p></div></div><div class="haber-izgara diger">' + kartlar + '</div></div></section>\n<!-- /' + ISARET_SSS + ' -->\n';
    var hedef = html.search(/<section class="bolum borsa"/);
    if (hedef < 0) hedef = html.search(/<\/main>/);
    if (hedef < 0) return html; /* Şablon değişmişse kutu atlanır; yayın durmaz. */
    return html.slice(0, hedef) + bolum + html.slice(hedef);
  }

  /* Borsa tabloları: haber/anasayfa.js ile aynı işaretleme. */
  function borsaTablolari(bo) {
    var tl = function (v) { return v == null || v === '' ? '–' : esc(v); };
    return (bo.borsalar || []).map(function (b) {
      var ortVar = (b.satirlar || []).some(function (s) { return s.ort; });
      return '<div class="borsa-kart"><h3>' + esc(b.ad) + '</h3><p class="ara">' + esc(b.tarih || '') + '</p>' +
        '<table><thead><tr><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th>' + (ortVar ? '<th scope="col" class="sayi">Ortalama</th>' : '') + '</tr></thead><tbody>' +
        (b.satirlar || []).map(function (s) {
          return '<tr><td>' + esc(s.urun) + '</td><td class="sayi">' + tl(s.enAz) + '</td><td class="sayi">' + tl(s.enCok) + '</td>' + (ortVar ? '<td class="sayi"><b>' + tl(s.ort) + '</b></td>' : '') + '</tr>';
        }).join('') + '</tbody></table>' +
        '<p class="borsa-kaynak">TL/kg · Kaynak: <a href="' + esc(b.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(b.ad) + '</a>' + (b.not ? ' · ' + esc(b.not) : '') + '</p></div>';
    }).join('');
  }
  /* "Adana ticaret borsası mısır fiyatları", "pamuk fiyatı" gibi aramalar için sabit borsa sayfası. */
  function borsaSayfasi(sablon, bo) {
    var url = SITE + BORSA_YOLU;
    var adlar = (bo.borsalar || []).map(function (b) { return b.ad.replace(' Ticaret Borsası', ''); });
    var baslik = 'Borsa fiyatları: ' + adlar.join(', ') + ' (' + tarih(bo.guncelleme) + ')';
    var urunler = ['mısır', 'pamuk', 'buğday', 'arpa', 'ayçiçeği'].filter(function (u) { return JSON.stringify(bo).toLocaleLowerCase('tr').indexOf(u) >= 0; });
    var aciklama = kisaAciklama(adlar.join(', ') + ' ticaret borsalarında ' + urunler.join(', ') + ' fiyatları: en düşük, en yüksek ve ortalama TL/kg. Son güncelleme ' + tarih(bo.guncelleme) + '.');
    var ozet = 'Adana, Konya, Polatlı ve Mersin ticaret borsalarının son yayımlanan resmi fiyatları, kaynağıyla. Fiyatlar TL/kg; her tablonun altında bültenin tarihi ve bağlantısı vardır. Son güncelleme: ' + tarih(bo.guncelleme) + '.';
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': url, 'url': url, 'name': baslik, 'description': aciklama, 'inLanguage': 'tr-TR', 'dateModified': bo.guncelleme, 'isPartOf': { '@id': SITE + '/#site' }, 'publisher': { '@id': SITE + '/#kurulus' } },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Borsa fiyatları' } ] }
    ] };
    var html = sablon;
    html = basligiDegistir(html, baslik + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', aciklama);
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld));
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · Borsa fiyatları');
    html = kabiDoldur(html, 'kat-baslik', esc('Borsa fiyatları: mısır, pamuk, buğday'));
    html = kabiDoldur(html, 'kat-ozet', esc(ozet));
    /* Kategori ızgarası yerine borsa ızgarası (iç içe ızgara tabloları dar sütuna sıkıştırıyor). */
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', borsaTablolari(bo));
    html = kabiDoldur(html, 'guncel', 'Borsa güncelleme: ' + esc(tarih(bo.guncelleme)));
    return html;
  }

  function arsivSayfasi(sablon, hepsi, bugun, guncelleme) {
    var liste = arsivYazilari(hepsi, bugun);
    var parca = '';
    var sonAy = '';
    liste.forEach(function (y) {
      var ay = ayAd(y.tarih);
      if (ay !== sonAy) { if (sonAy) parca += '</div>'; parca += '<div class="arsiv-ay-blok"><h2 class="arsiv-ay">' + esc(ay) + '</h2>'; sonAy = ay; }
      parca += '<article class="haber"><h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p><p class="ara"><span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y)) + '</a></span> · ' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p></article>';
    });
    if (sonAy) parca += '</div>';
    var html = sablon;
    html = kabiDoldur(html, 'arsiv-ozet', liste.length ? 'Ana sayfada son 7 günün yazıları durur. Daha eski ' + liste.length + ' yazı burada, ay ay sıralıdır.' : 'Şu an arşive düşmüş yazı yok. Ana sayfada son 7 günün yazıları duruyor.');
    html = kabiDoldur(html, 'arsiv-liste', parca || '<p class="yer-tutucu">Bu süzgeçte yazı yok.</p>');
    html = kabiDoldur(html, 'guncel', 'İçerik son güncelleme: ' + esc(tarih(guncelleme)));
    html = html.replace(/\s*<noscript><p>Yazıları görmek için tarayıcınızda JavaScript'i açın\.<\/p><\/noscript>/, '');
    html = basaEkle(html, sosyalMeta({ url: SITE + '/arsiv.html' }));
    return html;
  }

  /* Sayfa betiklerini sabit adreslere yönlendirir. haber/statik.js, sabit sayfası olan kimlikleri tutar;
   * sabit sayfası henüz üretilmemiş yeni bir yazı eski adresinde (yazi.html?id=…) açılmaya devam eder. */
  var LINK_ESKI = "function link(y) { return '/yazi.html?id=' + encodeURIComponent(y.id); }";
  var LINK_YENI = "function link(y) { var S = window.CDStatik; return S && S.yazi[y.id] ? '/yazi/' + y.id + '.html' : '/yazi.html?id=' + encodeURIComponent(y.id); }";
  function katLinkYardimci() {
    return "  function katUrl(id) { var S = window.CDStatik; return S && S.kategori[id] ? '/kategori/' + id + '.html' : '/kategori.html?id=' + encodeURIComponent(id); }\n";
  }
  function betikGuncelle(ad, metin) {
    if (metin.indexOf('window.CDStatik') >= 0) return metin; /* Daha önce güncellenmiş. */
    var m = tekDegistir(metin, LINK_ESKI, LINK_YENI, ad + ' link()');
    /* Önce eski kategori adreslerini yardımcıya çevir, sonra yardımcıyı ekle (yardımcının içi değişmesin). */
    m = m.split("'/kategori.html?id=' + encodeURIComponent(").join("katUrl(");
    m = tekDegistir(m, "  function $(id) {", katLinkYardimci() + "  function $(id) {", ad + ' $()');
    if (ad === 'anasayfa') m = tekDegistir(m, "katUrl(y.kategori) : '/#haberler'", "katUrl(y.kategori) : '/#haberler'", ad + ' katLink');
    if (ad === 'yazi') {
      m = tekDegistir(m, "    var id = new URLSearchParams(location.search).get('id');\n", "    var id = new URLSearchParams(location.search).get('id');\n", ad + ' id');
      m = tekDegistir(m, "  document.addEventListener('DOMContentLoaded', function () {\n",
        "  (function () { var id = new URLSearchParams(location.search).get('id'); var S = window.CDStatik;\n" +
        "    if (id && S && S.yazi[id]) location.replace('/yazi/' + id + '.html' + location.hash); })();\n\n" +
        "  document.addEventListener('DOMContentLoaded', function () {\n", ad + ' DOMContentLoaded');
    }
    if (ad === 'kategori') {
      m = tekDegistir(m, "  document.addEventListener('DOMContentLoaded', function () {\n",
        "  (function () { var id = new URLSearchParams(location.search).get('id'); var S = window.CDStatik;\n" +
        "    if (id && S && S.kategori[id]) location.replace('/kategori/' + id + '.html' + location.hash); })();\n\n" +
        "  document.addEventListener('DOMContentLoaded', function () {\n", ad + ' DOMContentLoaded');
    }
    return m;
  }
  /* HTML'de statik.js'i sayfa betiklerinden önce yükler ve güncellenen betiklerin önbelleğini tazeler. */
  /* yazi.html ve kategori.html, ?id= ile açılan eski şablon sayfalarıdır. Wix'in kendi site haritası bunları
   * parametresiz gönderiyor ve parametresiz hâlleri "Yazı bulunamadı" diyor. Bu ikisi dizine alınmaz;
   * sabit sayfalar bu şablonlardan üretildiği için işaret şablon okunurken her seferinde önce sökülür. */
  var ISARET_NOINDEX = 'sorgu-sablonu-noindex';
  function noindexSok(html) { return html.replace(new RegExp('<!-- ' + ISARET_NOINDEX + ' -->[\\s\\S]*?<!-- /' + ISARET_NOINDEX + ' -->\\n?', 'g'), ''); }
  function noindexEkle(html) { return tekDegistir(noindexSok(html), '</head>', '<!-- ' + ISARET_NOINDEX + ' -->\n<meta name="robots" content="noindex, follow">\n<!-- /' + ISARET_NOINDEX + ' -->\n</head>', '</head>'); }

  function htmlBetikleri(html, surum) {
    html = noindexSok(html);
    html = html.replace(/<script src="\/haber\/statik\.js[^"]*" defer><\/script>\n?/g, '');
    html = html.replace(/(<script src="\/haber\/(?:anasayfa|arsiv|kategori|yazi)\.js)\?v=[^"]*(" defer><\/script>)/g, '$1?v=' + surum + '$2');
    /* Menü ve alt bilgideki kategori bağlantıları sabit adrese. */
    html = html.replace(/\/kategori\.html\?id=([a-z0-9-]+)/g, function (tam, id) { return KATAD[id] ? katYolu(id) : tam; });
    /* Google Fonts stil dosyası sayfanın çizilmesini bekletiyordu (mobilde LCP 4,6 sn). Bekletmeden yükle;
     * yazı tipi gelene kadar metin yedek yazı tipiyle görünür (display=swap). JavaScript kapalıysa noscript yedeği. */
    if (html.indexOf('<link rel="preload" as="style" href="https://fonts.googleapis.com/') < 0) html = html.replace(/<link rel="stylesheet" href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)">/, function (_, href) {
      return '<link rel="preload" as="style" href="' + href + '" onload="this.onload=null;this.rel=\'stylesheet\'">' +
        '<noscript><link rel="stylesheet" href="' + href + '"></noscript>';
    });
    /* Menüdeki "Borsa" bağlantısı sabit borsa sayfasına. */
    html = html.split('href="/#borsa"').join('href="' + BORSA_YOLU + '"');
    /* Alt bilgideki "Bilgi" listesine Hakkımızda bağlantısı (bir kez). */
    if (html.indexOf('href="' + HAKKIMIZDA_YOLU + '"') < 0) html = html.replace('<li><a href="/kvkk.html">KVKK</a></li>', '<li><a href="' + HAKKIMIZDA_YOLU + '">Hakkımızda</a></li>\n        <li><a href="/kvkk.html">KVKK</a></li>');
    var ilk = html.search(/<script src="\/haber\/(?:arsiv-kural|reklam|anasayfa|arsiv|kategori|yazi)\.js/);
    if (ilk < 0) throw new Error('Sayfa betiği bulunamadı');
    return html.slice(0, ilk) + '<script src="/haber/statik.js?v=' + surum + '" defer></script>\n' + html.slice(ilk);
  }

  function siteHaritasi(hepsi) {
    var adresler = [SITE + '/', SITE + BORSA_YOLU, SITE + HAKKIMIZDA_YOLU, SITE + '/arsiv.html', SITE + '/tarimda-pusula.html', SITE + '/blog/tarimsal-yazilim-pilot-saha-testleri.html'];
    Object.keys(KATAD).forEach(function (id) { adresler.push(SITE + katYolu(id)); });
    hepsi.forEach(function (y) { adresler.push(SITE + yaziYolu(y)); });
    adresler.push(SITE + '/kvkk.html', SITE + '/cerezler.html', SITE + '/veri-guvenligi.html');
    return adresler.join('\n') + '\n';
  }

  function xmlEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]; }); }
  var GUN_AD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var AY_AD = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  /* Yazı saati tutulmuyor; gün başı İstanbul saatiyle (+0300) yazılır. */
  function rssTarih(t) {
    var p = String(t).split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    return GUN_AD[d.getUTCDay()] + ', ' + ('0' + p[2]).slice(-2) + ' ' + AY_AD[+p[1] - 1] + ' ' + p[0] + ' 00:00:00 +0300';
  }
  function rss(hepsi, guncelleme) {
    var ogeler = hepsi.slice(0, 50).map(function (y) {
      var url = SITE + yaziYolu(y);
      return '<item><title>' + xmlEsc(y.baslik) + '</title><link>' + url + '</link><guid isPermaLink="true">' + url + '</guid>' +
        '<pubDate>' + rssTarih(y.tarih) + '</pubDate><category>' + xmlEsc(katAd(y)) + '</category>' +
        '<dc:creator>' + xmlEsc(yazarAdi(y)) + '</dc:creator><description>' + xmlEsc(y.ozet) + '</description></item>';
    }).join('\n');
    return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">\n<channel>\n' +
      '<title>' + SITE_ADI + '</title><link>' + SITE + '/</link><language>tr-TR</language>\n' +
      '<description>Tarımdaki sorunları ve hayata geçmesi gereken konuları kaynağıyla yazan bağımsız tarım yayını. Tarsus, Mersin.</description>\n' +
      '<atom:link href="' + SITE + RSS_YOLU + '" rel="self" type="application/rss+xml"/>\n' +
      '<lastBuildDate>' + rssTarih(guncelleme) + '</lastBuildDate>\n' + ogeler + '\n</channel>\n</rss>\n';
  }
  /* Google Haberler site haritası: yalnızca son iki günün yazıları (Google'ın kuralı). */
  function haberHaritasi(hepsi, bugun) {
    var sinir = gunTarihi(bugun) - 864e5;
    var yeni = hepsi.filter(function (y) { return gunTarihi(y.tarih) >= sinir; });
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n' +
      yeni.map(function (y) {
        return '<url><loc>' + SITE + yaziYolu(y) + '</loc><news:news><news:publication><news:name>' + SITE_ADI + '</news:name><news:language>tr</news:language></news:publication>' +
          '<news:publication_date>' + y.tarih + '</news:publication_date><news:title>' + xmlEsc(y.baslik) + '</news:title></news:news></url>';
      }).join('\n') + '\n</urlset>\n';
  }

  function llmsTxt(hepsi, guncelleme) {
    var arastirma = hepsi.filter(function (y) { return y.dizi; });
    var satir = function (y) { return '- [' + y.baslik + '](' + SITE + yaziYolu(y) + '): ' + kisaAciklama(y.ozet, 200); };
    return [
      '# ' + SITE_ADI, '',
      '> Tarımdaki sorunları ve hayata geçmesi gereken konuları kaynağıyla yazan bağımsız tarım yayını. Tarsus, Mersin merkezli; Çukurova ve Türkiye çiftçisinin destek, mevzuat, maliyet, vergi, B-Reçete, iklim ve teknoloji gündemini izler. Her haberin sonunda kaynak listesi vardır.', '',
      'Son güncelleme: ' + guncelleme + '. Toplam ' + hepsi.length + ' yazı. Yazıların tamamı ' + SITE + '/yazi/<kimlik>.html adreslerinde, düz HTML olarak durur.', '',
      '## Bölümler', '',
      Object.keys(KATAD).map(function (id) { return '- [' + KATAD[id] + '](' + SITE + katYolu(id) + '): ' + KATOZET[id]; }).join('\n'), '',
      '## Çiftçinin sık sorduğu', '',
      REHBERLER.map(function (r) { var y = hepsi.filter(function (x) { return x.id === r.id; })[0]; return y ? '- [' + r.soru + '](' + SITE + yaziYolu(y) + '): ' + kisaAciklama(y.ozet, 200) : ''; }).filter(Boolean).join('\n'), '',
      '## Araştırma dizileri', '',
      sirala(arastirma).map(satir).join('\n'), '',
      '## Son yazılar', '',
      hepsi.filter(function (y) { return !y.dizi; }).slice(0, 25).map(satir).join('\n'), '',
      '## Diğer', '',
      '- [Borsa fiyatları](' + SITE + BORSA_YOLU + '): Adana, Konya, Polatlı ve Mersin ticaret borsalarında mısır, pamuk, buğday ve arpa fiyatları, kaynağıyla; her gün güncellenir.',
      '- [Hakkımızda](' + SITE + HAKKIMIZDA_YOLU + '): Kurucu ve yazar Mustafa Saygı; köşe yazıları, YouTube serileri, iletişim.',
      '- [Yazı arşivi](' + SITE + '/arsiv.html): Yedi günden eski bütün yazılar, ay ay.',
      '- [Tarımda Pusula](' + SITE + '/tarimda-pusula.html): Girdi maliyetleri, TMO ve borsa fiyatları, destekler.',
      '- [Site haritası](' + SITE + '/haber/yazilar-sitemap.txt)',
      '- [YouTube kanalı](' + SOSYAL[0] + ')', ''
    ].join('\n');
  }

  function uret(girdi) {
    var icerik = girdi.icerik;
    var d = girdi.dosyalar;
    var bugun = girdi.bugun || icerik.guncelleme;
    var surum = 'statik-' + String(icerik.guncelleme || bugun).replace(/-/g, '');
    var hepsi = sirala(icerik.yazilar || []);
    VIDEO_ADLARI = {};
    (icerik.videoListeleri || []).forEach(function (l) { (l.videolar || []).forEach(function (x) { if (x && x.id && x.baslik) VIDEO_ADLARI[x.id] = x.baslik; }); });
    (icerik.videolar || []).forEach(function (x) { if (x && x.id && x.baslik) VIDEO_ADLARI[x.id] = x.baslik; });
    hepsi.forEach(function (y) { if (!/^[a-z0-9-]+$/.test(y.id)) throw new Error('Yazı kimliği adres için uygun değil: ' + y.id); });
    var cikti = {};
    var yaziSablon = htmlBetikleri(d['yazi.html'], surum);
    var katSablon = htmlBetikleri(d['kategori.html'], surum);
    hepsi.forEach(function (y) { cikti['yazi/' + y.id + '.html'] = yaziSayfasi(yaziSablon, y, hepsi); });
    Object.keys(KATAD).forEach(function (id) { cikti['kategori/' + id + '.html'] = kategoriSayfasi(katSablon, id, hepsi, icerik.guncelleme); });
    cikti['index.html'] = anaSayfa(htmlBetikleri(d['index.html'], surum), hepsi, bugun, icerik.borsa);
    if (icerik.borsa && (icerik.borsa.borsalar || []).length) cikti['borsa.html'] = borsaSayfasi(katSablon, icerik.borsa);
    cikti['hakkimizda.html'] = hakkimizdaSayfasi(katSablon, hepsi, icerik.videoListeleri);
    cikti['arsiv.html'] = arsivSayfasi(htmlBetikleri(d['arsiv.html'], surum), hepsi, bugun, icerik.guncelleme);
    cikti['yazi.html'] = noindexEkle(yaziSablon);
    cikti['kategori.html'] = noindexEkle(katSablon);
    ['anasayfa', 'arsiv', 'kategori', 'yazi'].forEach(function (ad) { cikti['haber/' + ad + '.js'] = betikGuncelle(ad, d['haber/' + ad + '.js']); });
    var statik = { yazi: {}, kategori: {} };
    hepsi.forEach(function (y) { statik.yazi[y.id] = 1; });
    Object.keys(KATAD).forEach(function (id) { statik.kategori[id] = 1; });
    cikti['haber/statik.js'] = '/* Otomatik üretilir (haber-seo/uret.js). Sabit sayfası olan yazı ve kategoriler. */\nwindow.CDStatik = ' + JSON.stringify(statik) + ';\n';
    cikti['haber/yazilar-sitemap.txt'] = siteHaritasi(hepsi);
    cikti['llms.txt'] = llmsTxt(hepsi, icerik.guncelleme);
    cikti['haber/rss.xml'] = rss(hepsi, icerik.guncelleme);
    cikti['haber/haber-haritasi.xml'] = haberHaritasi(hepsi, bugun);
    cikti[INDEXNOW_ANAHTAR + '.txt'] = INDEXNOW_ANAHTAR;
    return { dosyalar: cikti, indexNow: { anahtar: INDEXNOW_ANAHTAR, adresler: siteHaritasi(hepsi).trim().split('\n') }, ozet: { yazi: hepsi.length, kategori: Object.keys(KATAD).length, dosya: Object.keys(cikti).length, surum: surum } };
  }

  var disa = { uret: uret, kisaAciklama: kisaAciklama, arsivdeMi: arsivdeMi, KATAD: KATAD };
  if (typeof module !== 'undefined' && module.exports) module.exports = disa;
  else kok.HaberSeo = disa;
})(typeof globalThis !== 'undefined' ? globalThis : this);
