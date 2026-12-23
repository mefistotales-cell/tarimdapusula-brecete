/* Çukurova Defteri: arama motorları ve yapay zekâ tarayıcıları için sabit sayfa üreteci.
 *
 * Neden: Yazılar sayfada JavaScript ile haber/icerik.json dosyasından çiziliyor. JavaScript
 * çalıştırmayan tarayıcılar (ChatGPT, Claude, Perplexity botları) yazı metnini göremiyor.
 * Bu modül her yazı ve kategori için metni HTML'in içinde olan sabit bir sayfa üretir,
 * ana sayfa ile arşivin ham HTML'ine yazı listesini koyar, site haritasını ve llms.txt'yi
 * yeniler, sayfa betiklerini sabit adreslere yönlendirir.
 *
 * Bağımlılığı yoktur: Node'da (cli.mjs) çalışır. Çıktı yayin/site altına yazılır, Cloudflare Worker yayımlar.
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
  var KATAD = { 'sorunlar': 'Eleştirel Çalışmalar', 'yapilmasi-gerekenler': 'Yapılması Gerekenler', 'destekler-ve-mevzuat': 'Destekler ve Mevzuat', 'muhasebe-ve-vergi': 'Muhasebe ve Vergi', 'b-recete': 'B-Reçete', 'hava-ve-iklim': 'Hava ve iklim', 'dunyadan': 'Dünyadan', 'arastirma': 'Araştırma', 'teknoloji': 'Akıllı Tarla' };
  var KATOZET = {
    'sorunlar': 'Tarlada, piyasada ve kurum kapısında yaşanan somut sorunlar.',
    'yapilmasi-gerekenler': 'Mevzuatta yazan, sahada tutulmayan veya tutulması gereken işler.',
    'destekler-ve-mevzuat': 'Resmî kararlar, destek tutarları ve kayıt şartları.',
    'muhasebe-ve-vergi': 'Makbuz, kesinti, Katma Değer Vergisi ve defter işleri. Eğitim yazısıdır; mali müşavirlik değildir.',
    'b-recete': 'Bitki koruma ürünü satışı, reçete ve üretici kaydı.',
    'hava-ve-iklim': 'Meteoroloji uyarıları, yağış ve tarımı etkileyen iklim haberleri.',
    'teknoloji': 'Tarım ve hayvancılıkta iş gücünden tasarruf sağlayan, Türkiye\'ye katma değer katan teknolojiler. Dron, sürü izleme ve sulama: dünyada ne işe yarıyor, Türkiye\'de kural ne, Çukurova\'da nerede tutulur.',
    'arastirma': 'Bir konuyu bölüm bölüm, kaynağıyla birlikte inceleyen dosyalar. Şu an yayımlanan dizi: Pestisit Dosyası. Dünyadaki programlar ve destekler, Türkiye\'deki çalışmalar ve Çukurova\'daki üreticinin uygulayabileceği örnekler.',
    'dunyadan': 'Amerika, Güney Amerika, Avrupa ve Çin\'de tarım ve hayvancılıktaki yeni teknolojiler, planlar ve araştırmalar. Haberler yayımlandığı günün ertesinde Arşiv\'e geçer ama burada listelenmeye devam eder.'
  };
  /* Arşiv kuralı haber/arsiv-kural.js ile aynıdır. */
  var ANA_SAYFA_GUN = 1; /* haber yayımlandığı günün ertesinde arşive geçer */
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
    { id: '2026-12-01-rehber-hayvan-kupesi-turkvet-kayit-sorgulama', soru: 'Hayvan küpesi nasıl alınır, TÜRKVET kaydı ve sorgulama nasıl yapılır?', seoBaslik: 'Hayvan küpesi nasıl alınır, sorgulanır?' },
    { id: '2026-12-01-rehber-tarimsal-destek-odemeleri-e-devlet-sorgulama', soru: 'Tarımsal destek ödemeleri e-Devlet’ten nasıl sorgulanır?', seoBaslik: 'Tarımsal destek e-Devlet sorgulama' },
    { id: '2026-12-01-rehber-tarim-kredi-kooperatifi-tarimsal-kredi', soru: 'Tarım Kredi Kooperatifi tarımsal kredi nasıl alınır, faiz nasıl işler?', seoBaslik: 'Tarım Kredi kooperatifi kredisi' },
    { id: '2026-11-26-mazot-gubre-temel-destek-odeme', soru: 'Mazot ve gübre desteği ne zaman yatacak, ne kadar?', seoBaslik: 'Mazot ve gübre desteği 2026 ne zaman yatacak? Temel destek dekara 367 TL' },
    { id: '2026-11-24-temel-destek-367-lira', soru: '2026 temel destek dekar başına ne kadar?', seoBaslik: 'Temel destek 2026: dekara 367 TL, buğday ve mısırda 477,10 TL, pamukta 825,75 TL' },
    { id: '2026-11-26-cks-kaydi-2027-son-basvuru', soru: 'ÇKS kaydı nasıl yapılır, son gün ne zaman?', seoBaslik: 'ÇKS kaydı nasıl yapılır, hangi belgeler gerekir? 2027 için son gün 31 Aralık' },
    { id: '2026-11-24-mustahsil-makbuzu-tescil', soru: 'Müstahsil makbuzunda kesinti (stopaj) oranı kaç?', seoBaslik: 'Müstahsil makbuzu stopaj oranları: borsada tescilli yüzde 2, tescilsiz yüzde 4' },
    { id: '2026-11-24-b-recete-kayit-sart', soru: 'B-Reçete nedir, hangi ilaçlar reçeteye bağlı?', seoBaslik: 'B-Reçete nedir? Reçete zorunlu 5 etken madde ve Bakanlık kaydı şartı' },
    { id: '2026-11-30-rehber-hayvancilik-destekleri-2026', soru: 'Buzağı, malak, kuzu ve oğlak desteği şartları neler, son gün ne zaman?' },
    { id: '2026-11-30-rehber-mustahsil-makbuzu-nasil-kesilir', soru: 'Müstahsil makbuzu nasıl kesilir, neler yazılır?' },
    { id: '2026-11-26-tmo-urun-bedeli-ne-zaman-odenir', soru: 'TMO ürün bedeli ne zaman yatar?', seoBaslik: 'TMO parası (ürün bedeli) ne zaman yatar? 21-45 gün' },
    { id: '2026-12-06-rehber-tmo-randevu-nasil-alinir', soru: 'TMO randevusu nasıl alınır, randevu ekranında yer yoksa ne yapılır?', seoBaslik: 'TMO randevusu nasıl alınır, yer yoksa?' },
    { id: '2026-12-06-rehber-sap-hastaligi-belirtileri-ne-yapilmali', soru: 'Şap hastalığı belirtileri neler, insana bulaşır mı, şüphede ne yapılır?', seoBaslik: 'Şap hastalığı belirtileri ve ne yapılmalı' }
  ];
  var ISARET_SSS = 'sik-sorulanlar';
  var ISARET_HATIRLATMA = 'ana-sayfa-hatirlatma';
  /* Ana sayfadaki süreli kutular. sonGun, üretimin İstanbul tarihiyle karşılaştırılır (o gün dahil).
   * Süresi biteni bu listeden silmek yeter; bir sonraki üretimde kutu kalkar.
   * 2 Aralık'tan itibaren üreteç kutuyu koymaz. Yayımlanmış kutu, data-son-gun dolunca
   * tarayıcıda da gizlenir (yeniden yayımlama beklenmeden). */
  var ANA_SAYFA_HATIRLATMALAR = [
    {
      sonGun: '2026-12-01',
      id: 'hayvancilik-destek-2026-1',
      yaziId: '2026-11-30-rehber-hayvancilik-destekleri-2026',
      etiket: 'Son gün',
      metin: "2026 yılı birinci dönem buzağı, malak, kuzu ve oğlak (büyükbaş ve küçükbaş) destek başvuruları bugün, 1 Aralık 2026 mesai bitiminde kapanıyor. Birlik üyeleri birliğe, birliği olmayanlar il veya ilçe tarım müdürlüğüne başvurur; küçükbaşta başvuru yetiştirici birliğine yapılır.",
      bag: 'Şartlar ve başvuru yeri'
    }
  ];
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
  var VARSAYILAN_YAZAR = { ad: SITE_ADI, id: SITE + '/#kurulus' };
  var KURUM_YAZARLAR = { AgroEngine: true }; /* kişi değil, sistem/kurum */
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

  /* Arama başlığı: en fazla 60 karakter, kelime sınırında. H1 değişmez.
     Site adı sığarsa sonda kalır. */
  function kisaTitle(baslik, sinir) {
    sinir = sinir || 60;
    var t = String(baslik || '').replace(/\s+/g, ' ').trim();
    if (t.length <= sinir) return t;
    var ek = ' | ' + SITE_ADI;
    var govde = t.length > ek.length && t.slice(-ek.length) === ek ? t.slice(0, -ek.length).replace(/\s+$/, '') : t;
    var butce = sinir - ek.length;
    function kelimedeKes(s, butce) {
      if (s.length <= butce) return s.replace(/[,;:.\s]+$/, '');
      var kes = s.slice(0, butce);
      var bos = kes.lastIndexOf(' ');
      while (bos >= 16) {
        var aday = kes.slice(0, bos).replace(/[,;:.\s]+$/, '');
        if (!/\($/.test(aday) && !/\(\d+$/.test(aday)) return aday;
        kes = kes.slice(0, bos);
        bos = kes.lastIndexOf(' ');
      }
      return kes.replace(/[,;:.\s]+$/, '');
    }
    if (butce >= 24) {
      var kes = kelimedeKes(govde, butce);
      if (kes) return kes + ek;
    }
    return kelimedeKes(t, sinir);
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
    baslik = kisaTitle(baslik);
    if (!/<title>[^<]*<\/title>/.test(html)) throw new Error('title bulunamadı');
    return html.replace(/<title>[^<]*<\/title>/, '<title>' + esc(baslik) + '</title>');
  }
  function markayiH2Yap(html) {
    var eski = '<a class="isim" href="/">\n      <h1>Çukurova Defteri</h1>';
    var yeni = '<a class="isim" href="/">\n      <h2>Çukurova Defteri</h2>';
    if (html.indexOf(eski) >= 0) return html.split(eski).join(yeni);
    return html.replace(/<a class="isim" href="\/">\s*<h1>Çukurova Defteri<\/h1>/, '<a class="isim" href="/"><h2>Çukurova Defteri</h2>');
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
      'email': ILETISIM_EPOSTA, 'correctionsPolicy': SITE + HAKKIMIZDA_YOLU + '#duzeltme' };
  }
  /* Hakkımızda sayfası: yayını, köşe yazılarını ve YouTube serilerini tanıtır.
   * Kişisel ad ve unvan kullanılmaz. */
  function hakkimizdaSayfasi(sablon, hepsi, videoListeleri) {
    var url = SITE + HAKKIMIZDA_YOLU;
    var koseler = hepsi.filter(function (y) { return y.tur === 'kose' && yazarAdi(y) === VARSAYILAN_YAZAR.ad; });
    var koseListesi = koseler.length ? '<ul>' + koseler.map(function (y) { return '<li><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a> <span class="ara">' + esc(tarih(y.tarih)) + '</span></li>'; }).join('') + '</ul>' : '';
    var seriler = (videoListeleri || []).filter(function (l) { return l && l.ad; });
    var seriListesi = seriler.length ? '<ul>' + seriler.map(function (l) { return '<li><b>' + esc(l.ad) + '</b>' + (l.aciklama ? ': ' + esc(l.aciklama) : '') + '</li>'; }).join('') + '</ul>' : '';
    var ic = '<div class="govde hakkimizda">' +
      '<h2 id="yayin">Çukurova Defteri</h2>' +
      '<p>Tarsus, Mersin merkezli bağımsız bir tarım yayınıyız. Çukurova ve çevresindeki üretim, pazar ve tarım politikasını yerinden izler; çiftçinin, tüccarın ve meraklı okurun aynı metinden yararlanmasını isteriz.</p>' +
      '<p>Yayın, 15 yıldır tarım sektörünün içinden gelen bir bakışla yazılıyor. Çiftçinin derdini masa başından değil, sorunun doğduğu yerden yazar: tarladan, bahçeden, ahırdan ve kurum kapısından.</p>' +
      '<p>Tarımdaki ve hayvancılıktaki eksikleri sahada görmek, neyin işleyip işlemediğini yaşayarak izlemek bu yayının çıkış noktasıdır: sorunu kaynağıyla yazmak ve neyin değişmesi gerektiğini açıkça söylemek.</p>' +
      '<p>Yazılarda çiftçinin hesabı tarladan başlar: ürünün dalda kalması, ekimin pazar belli olmadan yapılması, aynı gün aynı üründe oluşan fiyat uçurumu, yüksek faiz ve borç, ziraat odasının çiftçiye bakışı, kanunda yazan destek hedefinin neden tutmadığı. Çukurova üreticisinin sesi Tarsus\'tan duyurulur.</p>' +
      (koseListesi ? '<h2>Köşe yazıları</h2>' + koseListesi : '') +
      '<h2>YouTube\'da</h2>' +
      '<p>Aynı dertler <a href="' + SOSYAL[0] + '">Çukurova Defteri YouTube kanalında</a> videoyla anlatılır' + (seriListesi ? ':' : '.') + '</p>' + seriListesi +
      '<p>Kısa videolar ve sahadan notlar <a href="' + SOSYAL[1] + '">Instagram\'da</a>.</p>' +
      '<h2>Çukurova Defteri</h2>' +
      '<p>Tarsus, Mersin merkezli bağımsız bir tarım yayını. Çukurova ve Türkiye çiftçisinin gündemini izler: destek ödemeleri, mevzuat, girdi maliyetleri, ürün fiyatları, vergi ve evrak, B-Reçete, iklim ve tarımda yeni teknolojiler. Ticaret borsalarının fiyatlarını her gün yayımlar.</p>' +
      '<h2 id="duzeltme">Hata ve düzeltme</h2>' +
      '<p>Bir yazıda hata görürseniz <a href="mailto:' + ILETISIM_EPOSTA + '">' + ILETISIM_EPOSTA + '</a> adresine yazın. Doğrulanan hata yazının içinde düzeltilir.</p>' +
      '<h2>İletişim</h2>' +
      '<p>E-posta: <a href="mailto:' + ILETISIM_EPOSTA + '">' + ILETISIM_EPOSTA + '</a><br>Yaşadığınız bir sorunu haber yapmamızı istiyorsanız <a href="/#sorun">"Sorununu anlat" formunu</a> kullanın. Adınızı izniniz olmadan yayımlamıyoruz.<br>Kişisel verilerin işlenmesi: <a href="/kvkk.html">KVKK Aydınlatma Metni</a>.</p>' +
      '</div>';
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'AboutPage', '@id': url, 'url': url, 'name': 'Hakkımızda | ' + SITE_ADI, 'inLanguage': 'tr-TR', 'isPartOf': { '@id': SITE + '/#site' }, 'about': { '@id': SITE + '/#kurulus' }, 'mainEntity': { '@id': SITE + '/#kurulus' } },
      kurulus()
    ] };
    var html = sablon;
    html = basligiDegistir(html, 'Hakkımızda | ' + SITE_ADI);
    html = metaDegistir(html, 'description', 'Tarsus, Mersin merkezli bağımsız tarım yayını: köşe yazıları, YouTube serileri, iletişim.');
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
  /* Yazar alanı boş, yayının adı ya da kaldırılmış kurucu adı yazılıysa yazar Çukurova Defteri'dir.
   * Başka bir kişi adı yazılıysa o kullanılır. AgroEngine kişi değildir; JSON-LD'de Organization olur. */
  function yazarAdi(y) {
    var ad = (y.yazar || '').trim();
    return !ad || ad === SITE_ADI || ad === 'Mustafa Saygı' ? VARSAYILAN_YAZAR.ad : ad;
  }
  function yazarNesnesi(y) {
    var ad = yazarAdi(y);
    if (ad === VARSAYILAN_YAZAR.ad) return { '@id': VARSAYILAN_YAZAR.id };
    if (KURUM_YAZARLAR[ad]) return { '@type': 'Organization', 'name': ad };
    return { '@type': 'Person', 'name': ad };
  }
  function yazarBag(y) {
    var ad = yazarAdi(y);
    return ad === VARSAYILAN_YAZAR.ad ? '<a href="' + HAKKIMIZDA_YOLU + '" rel="author">' + esc(ad) + '</a>' : esc(ad);
  }

  /* Ana sayfa ve liste kartları: haber/anasayfa.js ile aynı biçim, sabit adreslerle. */
  function ara(y, varsayilan) {
    var parca = ['<span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y, varsayilan)) + '</a></span>', esc(tarih(y.tarih))];
    if (y.yer) parca.push(esc(y.yer));
    if (y.tur === 'kose') parca.push(esc(yazarAdi(y)));
    return '<p class="ara">' + parca.join(' · ') + '</p>';
  }
  function haberKarti(y, buyuk, varsayilan, dizi) {
    return '<article class="haber' + (buyuk ? ' buyuk' : '') + '">' +
      (dizi && y.dizi ? '<p class="dizi-etiket">' + esc(y.dizi.ad) + ' · Bölüm ' + esc(y.dizi.bolum) + '</p>' : '') +
      '<h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3>' +
      '<p class="ozet">' + esc(y.ozet) + '</p>' + ara(y, varsayilan) + '</article>';
  }

  function sssMaddeleri(govde) {
    var list = govde || [];
    var i = -1;
    for (var k = 0; k < list.length; k++) {
      if (String(list[k]).trim() === 'Sık sorulanlar') { i = k; break; }
    }
    if (i < 0) return [];
    var out = [];
    for (var j = i + 1; j < list.length; j++) {
      var par = String(list[j] || '').trim();
      var q = par.indexOf('?');
      if (q < 0) continue;
      var soru = par.slice(0, q + 1).trim();
      var cevap = par.slice(q + 1).trim();
      if (soru.length > 8 && cevap.length > 8) out.push({ soru: soru, cevap: cevap });
    }
    return out;
  }

  function yaziSayfasi(sablon, y, hepsi, bo) {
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
      '<div class="govde">' + (function () {
        var ps = (y.govde || []).map(function (p) { return '<p>' + esc(p) + '</p>'; });
        if (ps.length >= 2) ps.splice(ps.length >= 3 ? 3 : 2, 0, '<div class="reklam-alani reklam-yazi-ici" aria-label="Reklam"></div>');
        return ps.join('');
      })() + '</div>' + konuBaglari(y, hepsi, bo) +
      '<div class="reklam-alani reklam-yazi-sonu" aria-label="Reklam"></div>' +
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
      kurulus()
    ] };
    var sss = sssMaddeleri(y.govde);
    if (sss.length) {
      ld['@graph'].push({
        '@type': 'FAQPage',
        '@id': url + '#sss',
        'inLanguage': 'tr-TR',
        'mainEntity': sss.map(function (m) {
          return { '@type': 'Question', 'name': m.soru, 'acceptedAnswer': { '@type': 'Answer', 'text': m.cevap } };
        })
      });
    }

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
    /* Kenar reklam yuvası ilk boyamada durur; JS sonradan sınıf ekleyince sütun kaymaz. */
    html = html.replace('<div class="kap">\n    <article class="yazi', '<div class="kap yazi-kap-kenarli">\n    <article class="yazi');
    if (html.indexOf('reklam-kenar') < 0) html = html.replace('</article>', '</article>\n    <div class="reklam-alani reklam-kenar" aria-label="Reklam"></div>');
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
        '<p class="ara">' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + (y.tur === 'kose' ? ' · ' + esc(yazarAdi(y)) : '') + '</p></article>';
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
    /* "manset": "YYYY-AA-GG" alanı olan yazı o tarihe kadar (dahil) manşette kalır. */
    var pin = function (y) { return y.manset && y.manset >= bugun ? 1 : 0; };
    mansetAdaylari = mansetAdaylari.map(function (y, i) { return [y, i]; }).sort(function (a, b) { return pin(b[0]) - pin(a[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    var bas = mansetAdaylari[0];
    /* Akış en yeni yazıyla başlar (Son dakika). */
    var kalan = sirala(haber.filter(function (y) { return y.sonYazilar; }).concat(mansetAdaylari.slice(3)));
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
    html = anaSayfaHatirlatma(html, bugun);
    return html;
  }

  /* Ana sayfada, künyenin hemen altında süreli hatırlatma. Önceki çalıştırmanın
   * işaretli bloğu silinir; bugün listede ve son günü geçmemişse yeniden yazılır. */
  function anaSayfaHatirlatma(html, bugun) {
    html = html.replace(new RegExp('<!-- ' + ISARET_HATIRLATMA + ' -->[\\s\\S]*?<!-- /' + ISARET_HATIRLATMA + ' -->\\n?', 'g'), '');
    var liste = ANA_SAYFA_HATIRLATMALAR.filter(function (h) { return h.sonGun && bugun === h.sonGun; });
    if (!liste.length) return html;
    var kutular = liste.map(function (h) {
      var href = yaziYolu({ id: h.yaziId });
      return '<aside class="hatirlatma" id="' + esc(h.id) + '" data-son-gun="' + esc(h.sonGun) + '" role="region" aria-label="' + esc(h.etiket) + '">' +
        '<div class="kap">' +
        '<style>' +
        '.hatirlatma{background:var(--kagit-2);border-top:1px solid var(--cizgi);border-bottom:3px solid var(--kiremit);padding-block:var(--b4) var(--b5)}' +
        '.hatirlatma p{font:500 1rem/1.5 var(--f-arayuz);max-width:54rem}' +
        '.hatirlatma strong{color:var(--kiremit);font:700 0.875rem/1.3 var(--f-arayuz);margin-right:0.35rem}' +
        '.hatirlatma a{color:var(--yesil);font-weight:700}' +
        '</style>' +
        '<p><strong>' + esc(h.etiket) + '.</strong> ' + esc(h.metin) + ' <a href="' + href + '">' + esc(h.bag) + '</a></p>' +
        '</div></aside>';
    }).join('');
    var betik = '<script>(function(){var k=document.querySelectorAll(".hatirlatma[data-son-gun]");if(!k.length)return;var b=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());for(var i=0;i<k.length;i++){if(b>k[i].getAttribute("data-son-gun"))k[i].setAttribute("hidden","");}})();</script>';
    var bolum = '<!-- ' + ISARET_HATIRLATMA + ' -->\n' + kutular + betik + '\n<!-- /' + ISARET_HATIRLATMA + ' -->\n';
    var hedef = html.search(/<main\b/);
    if (hedef < 0) hedef = html.search(/<section class="giris/);
    if (hedef < 0) return html;
    return html.slice(0, hedef) + bolum + html.slice(hedef);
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
    var bolum = '<!-- ' + ISARET_SSS + ' -->\n<section class="bolum" id="sik-sorulanlar" aria-labelledby="sss-baslik"><div class="kap"><div class="bolum-bas"><div><h2 id="sss-baslik">Çiftçinin sık sorduğu</h2><p>Destek ödemeleri, kayıtlar, vergi ve fiyatlar: kaynağıyla, güncel cevaplar.</p></div></div><div class="haber-izgara diger">' + kartlar + '</div><p class="konu-bag" style="margin-top:1.2em">Konular: ' + KONULAR.map(function (k) { return '<a href="' + konuYolu(k.id) + '">' + esc(k.ad) + '</a>'; }).join(' · ') + '<br>Hesapla: ' + ARACLAR.map(function (a) { return '<a href="' + aracYolu(a.id) + '">' + esc(a.kisa) + '</a>'; }).join(' · ') + (urunListesi(bo).length ? '<br>Fiyatlar: ' + urunListesi(bo).map(function (u) { return '<a href="' + urunYolu(u.id) + '">' + esc(u.ad) + '</a>'; }).join(' · ') + ' · <a href="/hal/adana.html">Adana hali</a>' : '<br><a href="/hal/adana.html">Adana hali resmi fiyatları</a>') + '</p></div></section>\n<!-- /' + ISARET_SSS + ' -->\n';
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
    var urunBag = urunListesi(bo).map(function (u) { return '<a href="' + urunYolu(u.id) + '">' + esc(u.ad) + ' fiyatı</a>'; }).join(' · ');
    html = kabiDoldur(html, 'kat-ozet', esc(ozet) + (urunBag ? '<br>Ürüne göre: ' + urunBag : '') + '<br><a href="/hal/adana.html">Adana hali resmi rayiç bedelleri</a>');
    /* Kategori ızgarası yerine borsa ızgarası (iç içe ızgara tabloları dar sütuna sıkıştırıyor). */
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', borsaTablolari(bo));
    html = kabiDoldur(html, 'guncel', 'Borsa güncelleme: ' + esc(tarih(bo.guncelleme)));
    return html;
  }

  /* Ürün başına fiyat sayfaları: "mısır fiyatı", "pamuk fiyatı" gibi aramalar için. Satırlar borsa verisinden süzülür. */
  var URUNLER = [
    { id: 'misir', ad: 'Mısır', satir: /mısır/i, yazi: /mısır/i },
    { id: 'pamuk', ad: 'Pamuk', satir: /pamuk|çiğit/i, yazi: /pamuk|çiğit/i, gruplar: [{ ad: 'kütlü pamuk', re: /kütlü/i }, { ad: 'pamuk lifi', re: /lif/i }, { ad: 'çiğit', re: /çiğit/i }] },
    { id: 'bugday', ad: 'Buğday', satir: /buğday/i, yazi: /buğday|TMO|hububat/i },
    { id: 'arpa', ad: 'Arpa', satir: /arpa\b/i, yazi: /arpa\b/i }
  ];
  /* Konu sayfaları: birden çok kategoriye dağılmış yazıları tek kalıcı adreste toplar. Eşleşme yalnızca başlığa bakar. */
  var KONULAR = [
    { id: 'ciftci-borc-yapilandirma', ad: 'Çiftçi borç yapılandırması', baslik: 'Çiftçi borç yapılandırması: son durum',
      re: /borç|borc|yapılandırma|konkordato/i,
      ozet: 'Çiftçinin Ziraat Bankası ve Tarım Kredi borçlarının yapılandırılması, ertelenmesi ve faiz yükü: Meclis\'teki teklifler, TZOB\'un ve ziraat odalarının talepleri, Bakanlığın cevabı. Yeni gelişme oldukça bu sayfaya eklenir.' },
    { id: 'narenciye', ad: 'Narenciye', baslik: 'Narenciye: fiyat, ihracat ve üreticinin son durumu',
      re: /narenciye|turunçgil|portakal|limon|mandalina|greyfurt/i,
      ozet: 'Çukurova ve Akdeniz narenciyesinde son durum: dalda kalan ürün, tarla ile market arasındaki fiyat farkı, Rusya ve Karadeniz ihracatı, ihracat desteği, meyve sineği ve diğer zararlılarla mücadele.' },
    { id: 'tarim', ad: 'Tarım', baslik: 'Tarım haberleri: ürün, tarla, fiyat ve üreticinin son durumu',
      re: /tarım|tarim|tarla|çiftçi|üretici|hasat|ekim|rekolte|buğday|mısır|pamuk|arpa|soya|ayçiçeği|narenciye|limon|portakal|mandalina|sebze|meyve|domates|biber|zeytin|üzüm|fındık|gübre|ilaç|tohum|sulama|zirai|don |kuraklık|sera|toprak|hal |borsa/i,
      haric: function (y) { return /hayvan|büyükbaş|küçükbaş|çiğ süt|besici|sığır|koyun|keçi|tavuk|yumurta|kanatlı/i.test(y.baslik) && !/tarla|ürün|bitki/i.test(y.baslik); },
      ozet: 'Bitkisel üretimde son durum: buğday, mısır, pamuk, narenciye ve sebze-meyvede ekim, hasat ve rekolte; girdi maliyetleri, hal ve borsa fiyatları, don ve kuraklık, sulama, tohum ve ilaç kararları. Türkiye\'den ve Çukurova\'dan, kaynağıyla.' },
    { id: 'hayvancilik', ad: 'Hayvancılık', baslik: 'Hayvancılık: destekler, çiğ süt, hastalıklar ve maliyetler',
      re: /hayvan|büyükbaş|küçükbaş|çiğ süt|\bsüt\b|besici|şap |kuş gribi|kanatlı|sığır|koyun|keçi|küspe|tavuk|yumurta/i,
      ozet: 'Hayvancılık destekleri ve şartları, çiğ süt fiyatı, yem ve küspe maliyeti, şap, kuş gribi ve koyun-keçi çiçeği gibi salgınlar, karantina ve pazar kararları; Türkiye\'den ve dünyadan.' },
    { id: 'tarimsal-destek-odemeleri', ad: 'Tarımsal destek ödemeleri', baslik: 'Tarımsal destek ödemeleri 2026: temel destek, mazot, gübre, ÇKS',
      re: /destek|ödeme|mazot|ÇKS|hibe/i, haric: function (y) { return y.kategori === 'dunyadan'; },
      ozet: 'Temel destek, mazot ve gübre ödemeleri ne zaman yatar, dekar başına ne kadar; ÇKS kaydı, hibe ve ihracat destekleri, başvuru şartları ve son günler. Her yazının sonunda resmî kaynak bağlantısı vardır.' }
  ];
  function urunYolu(id) { return '/borsa/' + id + '.html'; }
  function konuYolu(id) { return '/konu/' + id + '.html'; }
  function konuYazilari(k, hepsi) { return hepsi.filter(function (y) { return k.re.test(y.baslik) && !(k.haric && k.haric(y)); }); }
  function urunYazilari(u, hepsi) { return hepsi.filter(function (y) { return u.yazi.test(y.baslik); }); }
  function sayi(v) { var n = parseFloat(String(v == null ? '' : v).replace(/\./g, '').replace(',', '.')); return isFinite(n) ? n : null; }
  function tlYaz(n) { return n.toFixed(2).replace('.', ','); }
  function urunSatirlari(u, bo) {
    var sonuc = [];
    (bo.borsalar || []).forEach(function (b) { (b.satirlar || []).forEach(function (s) { if (u.satir.test(s.urun)) sonuc.push({ borsa: b, s: s }); }); });
    return sonuc;
  }
  /* Var olan ürün sayfaları (en az bir fiyat satırı olanlar). */
  function urunListesi(bo) { return bo && (bo.borsalar || []).length ? URUNLER.filter(function (u) { return urunSatirlari(u, bo).length; }) : []; }
  function yaziListesi(liste) {
    return liste.map(function (y) {
      return '<article class="haber"><h3><a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></h3><p class="ozet">' + esc(y.ozet) + '</p><p class="ara"><span class="etiket"><a href="' + katLink(y) + '">' + esc(katAd(y)) + '</a></span> · ' + esc(tarih(y.tarih)) + (y.yer ? ' · ' + esc(y.yer) : '') + '</p></article>';
    }).join('');
  }
  function urunSayfasi(sablon, u, bo, hepsi, gecmis) {
    var url = SITE + urunYolu(u.id);
    var satirlar = urunSatirlari(u, bo);
    var borsaAdlari = [];
    satirlar.forEach(function (r) { var a = r.borsa.ad.replace(' Ticaret Borsası', ''); if (borsaAdlari.indexOf(a) < 0) borsaAdlari.push(a); });
    var gruplar = u.gruplar || [{ ad: u.ad.toLocaleLowerCase('tr'), re: /./ }];
    var parcalar = gruplar.map(function (g) {
      var d = [];
      satirlar.forEach(function (r) { if (g.re.test(r.s.urun)) [r.s.enAz, r.s.enCok].forEach(function (v) { var n = sayi(v); if (n != null && n > 0) d.push(n); }); });
      if (!d.length) return '';
      var en = Math.min.apply(null, d), ust = Math.max.apply(null, d);
      return g.ad + ' kilosu ' + (en === ust ? tlYaz(en) + ' lira' : tlYaz(en) + ' ile ' + tlYaz(ust) + ' lira arasında');
    }).filter(Boolean);
    var aralik = parcalar.length ? parcalar.join(', ') : u.ad.toLocaleLowerCase('tr') + ' son bültenlerde işlem görmedi';
    var tek = borsaAdlari.length === 1;
    var cevap = tarih(bo.guncelleme) + ' itibarıyla ' + borsaAdlari.join(', ') + (tek ? ' Ticaret Borsası\'nda ' : ' ticaret borsalarında ') + aralik + '. Fiyat, ürünün sınıfına ve borsasına göre değişir; aşağıdaki tabloda her satırın en düşük, en yüksek ve varsa ortalama fiyatı, bültenin tarihi ve kaynağı var.';
    var baslik = u.ad + ' fiyatı bugün: ' + borsaAdlari.join(', ') + (tek ? ' borsası' : ' borsaları') + ' (' + tarih(bo.guncelleme) + ')';
    var ortVar = satirlar.some(function (r) { return r.s.ort; });
    var tl = function (v) { return v == null || v === '' ? '–' : esc(v); };
    var tablo = '<div class="borsa-kart" style="grid-column:1/-1"><h2>' + esc(u.ad) + ' borsa fiyatları (TL/kg)</h2>' +
      '<table><thead><tr><th scope="col">Borsa</th><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th>' + (ortVar ? '<th scope="col" class="sayi">Ortalama</th>' : '') + '</tr></thead><tbody>' +
      satirlar.map(function (r) {
        return '<tr><td><a href="' + esc(r.borsa.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(r.borsa.ad.replace(' Ticaret Borsası', '')) + '</a><br><span class="ara">' + esc(r.borsa.tarih || '') + '</span></td><td>' + esc(r.s.urun) + '</td><td class="sayi">' + tl(r.s.enAz) + '</td><td class="sayi">' + tl(r.s.enCok) + '</td>' + (ortVar ? '<td class="sayi"><b>' + tl(r.s.ort) + '</b></td>' : '') + '</tr>';
      }).join('') + '</tbody></table>' +
      '<p class="borsa-kaynak">Kaynak: ilgili ticaret borsasının günlük bülteni. <a href="' + BORSA_YOLU + '">Bütün borsa fiyatları</a></p></div>';
    var diger = urunListesi(bo).filter(function (x) { return x.id !== u.id; }).map(function (x) { return '<a href="' + urunYolu(x.id) + '">' + esc(x.ad) + ' fiyatı</a>'; }).join(' · ');
    var yazilar = urunYazilari(u, hepsi).slice(0, 12);
    var ic = tablo + gecmisTablosu(u, gecmis) +
      (yazilar.length ? '<div style="grid-column:1/-1"><h2>' + esc(u.ad) + ' ile ilgili yazılar</h2><div class="haber-izgara diger">' + yaziListesi(yazilar) + '</div></div>' : '') +
      (diger ? '<p style="grid-column:1/-1">Diğer ürünler: ' + diger + '</p>' : '');
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': url, 'url': url, 'name': baslik, 'description': kisaAciklama(cevap), 'inLanguage': 'tr-TR', 'dateModified': bo.guncelleme, 'isPartOf': { '@id': SITE + '/#site' }, 'publisher': { '@id': SITE + '/#kurulus' } },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Borsa fiyatları', 'item': SITE + BORSA_YOLU },
        { '@type': 'ListItem', 'position': 3, 'name': u.ad + ' fiyatı' } ] }
    ] };
    var html = sablon;
    html = basligiDegistir(html, baslik + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', kisaAciklama(cevap));
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld));
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · <a href="' + BORSA_YOLU + '">Borsa fiyatları</a> · ' + esc(u.ad));
    html = kabiDoldur(html, 'kat-baslik', esc(u.ad + ' fiyatı bugün'));
    html = kabiDoldur(html, 'kat-ozet', esc(cevap));
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', ic);
    html = kabiDoldur(html, 'guncel', 'Borsa güncelleme: ' + esc(tarih(bo.guncelleme)));
    return html;
  }

  function destekYanitKutusu() {
    return '<div class="yanit-kutu" style="grid-column:1/-1">' +
      '<h2>Destek yattı mı, ne kadar alırım?</h2>' +
      '<p>2026 üretim yılı temel desteği, dekar başına <b>367 lira</b> katsayı değeri üzerinden hesaplanıyor. Bu tutar, 8 Eylül 2026 tarihli ve 33364 sayılı Resmî Gazete\'de yayımlanan <a href="https://www.resmigazete.gov.tr/eskiler/2026/09/20260908-7.pdf">11781 sayılı Cumhurbaşkanı Kararı</a>yla belirlendi; 1 Ocak 2026\'dan geçerli. Ödenecek miktar, bu değerin ürün katsayısıyla çarpılmasıyla bulunur. Buğday, arpa ve dane mısırda katsayı 1,3\'tür (dekara 477,10 lira); kütlü pamuk ve çeltikte katsayı 2,25\'tir (dekara 825,75 lira). Hesabı <a href="/araclar/temel-destek-hesaplama.html">temel destek hesaplama</a> sayfasında, karardaki katsayılarla yapabilirsiniz. Ayrıntı: <a href="/yazi/2026-11-24-temel-destek-367-lira.html">2026 temel desteği nasıl hesaplanıyor</a>.</p>' +
      '<p>Çiftçinin "mazot ve gübre desteği" diye aradığı ödeme, 2025-2027 modelinde temel destek adıyla yatıyor. Bunu <a href="https://www.tarimorman.gov.tr/Sayfalar/Detay.aspx?TermId=fb841593-eb13-4a7b-90e6-762d1dc46795&amp;TermStoreId=368e785b-af33-487d-a98d-c11d5495130b&amp;UrlSuffix=6375%2FBitkisel-Uretimde-Yeni-Destekleme-Modeli-Uygulamada">Tarım ve Orman Bakanlığı 29 Ağustos 2024\'te</a> açıkladı. 26 Kasım 2026\'ya kadar taranan resmî duyurularda, 2026 üretim yılı için ayrı bir ödeme takvimi yoktu. Yeni bir resmî takvim yayımlanırsa bu sayfa güncellenir. <a href="/yazi/2026-11-26-mazot-gubre-temel-destek-odeme.html">Mazot ve gübre desteği nasıl alınır</a>.</p>' +
      '<p>2027 üretim yılı <a href="/yazi/2026-11-26-cks-kaydi-2027-son-basvuru.html">ÇKS kaydı</a> başvuruları 1 Eylül 2026\'da başladı; il müdürlüklerinin duyurusuna göre son gün 31 Aralık 2026 mesai bitimi. 2026 yılı birinci dönem buzağı, malak, kuzu ve oğlak desteği başvurularının son günü, il müdürlüklerinin duyurusuna göre 1 Aralık 2026 mesai bitimidir. <a href="/yazi/2026-11-30-rehber-hayvancilik-destekleri-2026.html">Hayvancılık destekleri 2026</a>.</p>' +
      '<p class="ara">Kaynaklar resmî metinlerdir; bu kutu özetler, yazılar ayrıntıyı ve şartları verir.</p>' +
      '</div>';
  }
  function tlVirgul(n) {
    return Number(n).toFixed(2).replace('.', ',');
  }
  function adanaHalSayfasi(sablon, veri, hepsi, guncelleme) {
    var url = SITE + '/hal/adana.html';
    var satirlar = (veri && veri.satirlar) || [];
    var tarihMetin = veri && veri.guncelleme ? tarih(veri.guncelleme) : '';
    var tablo = satirlar.length ? '<table class="hal-tablo"><thead><tr><th>Ürün</th><th>Birim</th><th>En düşük</th><th>En yüksek</th></tr></thead><tbody>' +
      satirlar.map(function (s) {
        return '<tr><td>' + esc(s.urun) + '</td><td>' + esc(s.birim) + '</td><td>' + esc(tlVirgul(s.enAz)) + '</td><td>' + esc(tlVirgul(s.enCok)) + '</td></tr>';
      }).join('') + '</tbody></table>' : '';
    var kaynak = veri ? '<p>Kaynak: <a href="' + esc(veri.bulten || veri.kaynak) + '">' + esc(veri.bultenBaslik || veri.ad || 'Adana Büyükşehir Belediyesi günlük hal rayiç bedeli') + '</a>' +
      (veri.kaynak ? ' · <a href="' + esc(veri.kaynak) + '">hal fiyat listesi</a>' : '') + '.</p>' : '';
    var ic = '<div class="yazi" style="grid-column:1/-1">' +
      (veri && tarihMetin ? '<p>Aşağıdaki fiyatlar, Adana Büyükşehir Belediyesinin <b>' + esc(tarihMetin) + '</b> tarihli günlük hal rayiç bedeli bülteninden alındı. Bunlar haldeki toptan fiyatlardır; market veya pazar fiyatı değildir. Sıfır yazılan satırlar bültende böyle duruyor.</p>' : '<p>Adana hali günlük rayiç bedelleri belediyenin resmî sayfasında yayımlanır. Bu turda bülten satırları alınamadı; fiyat uydurulmaz. Güncel liste için <a href="https://www.adana.bel.tr/tr/hal-fiyat-listesi">Adana Büyükşehir Belediyesi hal fiyat listesine</a> bakın.</p>') +
      tablo + kaynak +
      (veri && veri.not ? '<p class="ara">' + esc(veri.not) + '</p>' : '') +
      '<p>Mersin ve Tarsus hali narenciye fiyatları: <a href="/borsa/limon.html">limon</a> · <a href="/borsa/mandalina.html">mandalina</a> · <a href="/borsa/portakal.html">portakal</a> · <a href="/borsa/greyfurt.html">greyfurt</a>. Ticaret borsası fiyatları: <a href="/borsa.html">borsa sayfası</a>.</p>' +
      '</div>';
    var aciklama = veri && tarihMetin
      ? kisaAciklama('Adana hali toptan rayiç bedelleri, ' + tarihMetin + ' tarihli resmi bülten. Kaynak: Adana Büyükşehir Belediyesi.')
      : kisaAciklama('Adana hali resmi günlük rayiç bedelleri. Kaynak: Adana Büyükşehir Belediyesi hal fiyat listesi.');
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, 'url': url, 'name': 'Adana hal fiyatları | ' + SITE_ADI, 'description': aciklama, 'inLanguage': 'tr-TR', 'dateModified': (veri && veri.guncelleme) || guncelleme, 'isPartOf': { '@id': SITE + '/#site' }, 'about': { '@type': 'Thing', 'name': 'Adana hali fiyatları' } },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Adana hali' } ] }
    ] };
    var html = sablon;
    html = basligiDegistir(html, 'Adana hal fiyatları' + (tarihMetin ? ' (' + tarihMetin + ')' : '') + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', aciklama);
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld));
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · <a href="/borsa.html">Borsa</a> · Adana hali');
    html = kabiDoldur(html, 'kat-baslik', 'Adana hali fiyatları' + (tarihMetin ? ' (' + esc(tarihMetin) + ')' : ''));
    html = kabiDoldur(html, 'kat-ozet', 'Adana Büyükşehir Belediyesinin resmi günlük hal rayiç bedelleri, kaynağı ve tarihiyle.');
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', ic);
    html = kabiDoldur(html, 'guncel', veri && tarihMetin ? 'Bülten tarihi: ' + esc(tarihMetin) : '');
    return html;
  }
  function konuSayfasi(sablon, k, hepsi, guncelleme) {

    var url = SITE + konuYolu(k.id);
    var liste = konuYazilari(k, hepsi);
    var son = liste[0];
    var sonGelisme = son ? '<div class="son-gelisme"><h2>Son gelişme (' + esc(tarih(son.tarih)) + ')</h2><p><a href="' + yaziYolu(son) + '"><b>' + esc(son.baslik) + '</b></a></p><p>' + esc(son.ozet) + '</p></div>' : '';
    var digerKonular = KONULAR.filter(function (x) { return x.id !== k.id; }).map(function (x) { return '<a href="' + konuYolu(x.id) + '">' + esc(x.ad) + '</a>'; }).join(' · ');
    var halKutu = k.id === 'narenciye' && HAL_GUNCEL && halListesi(HAL_GUNCEL).length ? '<p class="konu-bag" style="grid-column:1/-1">Bugünün hal fiyatları (' + esc(tarih(HAL_GUNCEL.guncelleme)) + ', Mersin ve Tarsus hali): ' + halListesi(HAL_GUNCEL).map(function (u) { return '<a href="' + urunYolu(u.id) + '">' + esc(u.ad) + '</a>'; }).join(' · ') + ' · <a href="/hal/adana.html">Adana hali</a></p>' : (k.id === 'narenciye' ? '<p class="konu-bag" style="grid-column:1/-1"><a href="/hal/adana.html">Adana hali resmi fiyatları</a></p>' : '');
    var destekKutu = k.id === 'tarimsal-destek-odemeleri' ? destekYanitKutusu() : '';
    var ic = sonGelisme + destekKutu + halKutu +
      '<div style="grid-column:1/-1"><h2>Bu konudaki bütün yazılar (' + liste.length + ')</h2><div class="haber-izgara diger">' + (yaziListesi(liste) || '<p class="yer-tutucu">Bu konuda henüz yazı yok.</p>') + '</div></div>' +
      '<p style="grid-column:1/-1">Diğer konular: ' + digerKonular + '</p>';
    var aciklama = kisaAciklama(k.ozet);
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, 'url': url, 'name': k.baslik + ' | ' + SITE_ADI, 'description': aciklama, 'inLanguage': 'tr-TR', 'dateModified': son ? son.tarih : guncelleme, 'isPartOf': { '@id': SITE + '/#site' }, 'about': { '@type': 'Thing', 'name': k.ad },
        'mainEntity': { '@type': 'ItemList', 'numberOfItems': liste.length, 'itemListElement': liste.slice(0, 50).map(function (y, i) { return { '@type': 'ListItem', 'position': i + 1, 'url': SITE + yaziYolu(y), 'name': y.baslik }; }) } },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': k.ad } ] }
    ] };
    var html = sablon;
    html = basligiDegistir(html, k.baslik + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', aciklama);
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld));
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · Konu · ' + esc(k.ad));
    html = kabiDoldur(html, 'kat-baslik', esc(k.baslik));
    html = kabiDoldur(html, 'kat-ozet', esc(k.ozet));
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', ic);
    html = kabiDoldur(html, 'guncel', 'Son yazı: ' + esc(tarih(son ? son.tarih : guncelleme)));
    return html;
  }
  /* Yazının altına: girdiği konu ve ürün sayfalarına bağlantı (iç bağlantı ağı). */
  function konuBaglari(y, hepsi, bo) {
    var bag = [];
    KONULAR.forEach(function (k) { if (konuYazilari(k, [y]).length) bag.push('<a href="' + konuYolu(k.id) + '">' + esc(k.ad) + ': bu konudaki bütün yazılar</a>'); });
    if (HAL_GUNCEL && halListesi(HAL_GUNCEL).length && KONULAR.some(function (k) { return k.id === 'narenciye' && konuYazilari(k, [y]).length; })) bag.push('<a href="' + urunYolu('limon') + '">Güncel narenciye hal fiyatları: limon</a> · <a href="' + urunYolu('mandalina') + '">mandalina</a> · <a href="' + urunYolu('portakal') + '">portakal</a>');
    ARACLAR.forEach(function (a) { if (a.kaynakYazi === y.id) bag.push('<a href="' + aracYolu(a.id) + '">Hesapla: ' + esc(a.ad) + '</a>'); });
    urunListesi(bo).forEach(function (u) { if (u.yazi.test(y.baslik)) bag.push('<a href="' + urunYolu(u.id) + '">Güncel ' + esc(u.ad.toLocaleLowerCase('tr')) + ' fiyatı</a>'); });
    return bag.length ? '<p class="konu-bag">' + bag.join('<br>') + '</p>' : '';
  }

  /* Olmayan adres için sayfa (Cloudflare Pages 404 koduyla gösterir). Dizine girmez. */
  function bulunamadiSayfasi(sablon, hepsi) {
    var ic = '<div class="yazi" style="grid-column:1/-1"><p>Aradığınız sayfa taşınmış ya da silinmiş olabilir. Ana sayfadan, konulardan veya son yazılardan devam edebilirsiniz.</p>' +
      '<p><a href="/">Ana sayfa</a> · <a href="' + BORSA_YOLU + '">Borsa fiyatları</a> · <a href="/arsiv.html">Arşiv</a></p>' +
      '<p>Konular: ' + KONULAR.map(function (k) { return '<a href="' + konuYolu(k.id) + '">' + esc(k.ad) + '</a>'; }).join(' · ') + '</p></div>' +
      '<div style="grid-column:1/-1"><h2>Son yazılar</h2><div class="haber-izgara diger">' + yaziListesi(hepsi.slice(0, 6)) + '</div></div>';
    var html = sablon;
    html = basligiDegistir(html, 'Sayfa bulunamadı | ' + SITE_ADI);
    html = metaDegistir(html, 'description', 'Aradığınız sayfa bulunamadı.');
    html = betikKaldir(html, 'kategori');
    html = noindexEkle(html);
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a>');
    html = kabiDoldur(html, 'kat-baslik', 'Sayfa bulunamadı');
    html = kabiDoldur(html, 'kat-ozet', 'Bu adreste bir sayfa yok.');
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', ic);
    html = kabiDoldur(html, 'guncel', '');
    return html;
  }

  /* Narenciye hal fiyatları (Mersin Büyükşehir Belediyesi resmî bülteni; haber-seo/hal-cek.mjs çeker). */
  var HAL_URUNLER = [
    { id: 'limon', ad: 'Limon', tamlayan: 'limonun', re: /^LİMON$/ },
    { id: 'mandalina', ad: 'Mandalina', tamlayan: 'mandalinanın', re: /^MANDALİNA/ },
    { id: 'portakal', ad: 'Portakal', tamlayan: 'portakalın', re: /^PORTAKAL/ },
    { id: 'greyfurt', ad: 'Greyfurt', tamlayan: 'greyfurtun', re: /^GREYFURT/ }
  ];
  function subeAd(s) { return s.charAt(0) + s.slice(1).toLocaleLowerCase('tr'); }
  function halSatirlari(u, hal) { return ((hal && hal.satirlar) || []).filter(function (r) { return u.re.test(r.urun); }); }
  function halListesi(hal) { return HAL_URUNLER.filter(function (u) { return halSatirlari(u, hal).length; }); }
  /* Ortalama fiyatların aralığı (uç işlemler en düşük/en yüksek sütununda kalır). */
  function halAraligi(satirlar) {
    var d = satirlar.map(function (r) { return r.ort; }).filter(function (n) { return n != null && n > 0; });
    return d.length ? { en: Math.min.apply(null, d), ust: Math.max.apply(null, d) } : null;
  }
  function halSayfasi(sablon, u, hal, hepsi, gecmis) {
    var url = SITE + urunYolu(u.id);
    var satirlar = halSatirlari(u, hal);
    var subeler = [];
    satirlar.forEach(function (r) { if (subeler.indexOf(r.sube) < 0) subeler.push(r.sube); });
    var parcalar = subeler.map(function (sb) {
      var a = halAraligi(satirlar.filter(function (r) { return r.sube === sb; }));
      if (!a) return '';
      return subeAd(sb) + ' halinde ' + (a.en === a.ust ? tlYaz(a.en) + ' lira' : tlYaz(a.en) + ' ile ' + tlYaz(a.ust) + ' lira arasında');
    }).filter(Boolean);
    var cevap = esc(tarih(hal.guncelleme)) + ' tarihli Mersin Büyükşehir Belediyesi hal bültenine göre ' + u.tamlayan + ' kilosu ortalama ' + parcalar.join(', ') + ' işlem gördü. Fiyatlar haldeki toptan satış fiyatlarıdır, market fiyatı değildir; cinse ve kaliteye göre değişir.';
    var baslik = u.ad + ' fiyatı bugün: Mersin ve Tarsus hali (' + tarih(hal.guncelleme) + ')';
    var tablo = '<div class="borsa-kart" style="grid-column:1/-1"><h2>' + esc(u.ad) + ' hal fiyatları (TL/kg)</h2>' +
      '<table><thead><tr><th scope="col">Hal</th><th scope="col">Cins</th><th scope="col">Tür</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th><th scope="col" class="sayi">Ortalama</th></tr></thead><tbody>' +
      satirlar.map(function (r) {
        var cins = r.cins === r.urun ? '' : subeAd(r.cins);
        var tur = /İYİ TARIM/.test(r.tur) ? 'İyi tarım' : /ORGAN/.test(r.tur) ? 'Organik' : 'Geleneksel';
        return '<tr><td>' + esc(subeAd(r.sube)) + '</td><td>' + esc(cins || subeAd(r.urun)) + '</td><td>' + tur + '</td><td class="sayi">' + tlYaz(r.enAz) + '</td><td class="sayi">' + tlYaz(r.enCok) + '</td><td class="sayi"><b>' + (r.ort != null ? tlYaz(r.ort) : '–') + '</b></td></tr>';
      }).join('') + '</tbody></table>' +
      '<p class="borsa-kaynak">Kaynak: <a href="' + esc(hal.kaynak) + '" target="_blank" rel="noopener nofollow">' + esc(hal.ad) + '</a>, ' + esc(tarih(hal.guncelleme)) + '. Haldeki toptan satış fiyatları.</p></div>';
    var diger = halListesi(hal).filter(function (x) { return x.id !== u.id; }).map(function (x) { return '<a href="' + urunYolu(x.id) + '">' + esc(x.ad) + ' fiyatı</a>'; }).join(' · ');
    var nar = KONULAR.filter(function (k) { return k.id === 'narenciye'; })[0];
    var yazilar = konuYazilari(nar, hepsi).slice(0, 9);
    var ic = tablo + gecmisTablosu(u, gecmis) +
      (yazilar.length ? '<div style="grid-column:1/-1"><h2>Narenciye üzerine yazılar</h2><div class="haber-izgara diger">' + yaziListesi(yazilar) + '</div><p><a href="' + konuYolu('narenciye') + '">Narenciye konusundaki bütün yazılar</a></p></div>' : '') +
      (diger ? '<p style="grid-column:1/-1">Diğer narenciye: ' + diger + ' · <a href="' + BORSA_YOLU + '">Borsa fiyatları</a></p>' : '');
    var duzCevap = cevap.replace(/&#39;/g, "'");
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': url, 'url': url, 'name': baslik, 'description': kisaAciklama(duzCevap), 'inLanguage': 'tr-TR', 'dateModified': hal.guncelleme, 'isPartOf': { '@id': SITE + '/#site' }, 'publisher': { '@id': SITE + '/#kurulus' } },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Borsa fiyatları', 'item': SITE + BORSA_YOLU },
        { '@type': 'ListItem', 'position': 3, 'name': u.ad + ' fiyatı' } ] }
    ] };
    var html = sablon;
    html = basligiDegistir(html, baslik + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', kisaAciklama(duzCevap));
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld));
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · <a href="' + BORSA_YOLU + '">Borsa fiyatları</a> · ' + esc(u.ad));
    html = kabiDoldur(html, 'kat-baslik', esc(u.ad + ' fiyatı bugün'));
    html = kabiDoldur(html, 'kat-ozet', cevap);
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', ic);
    html = kabiDoldur(html, 'guncel', 'Hal bülteni: ' + esc(tarih(hal.guncelleme)));
    return html;
  }

  /* Hesaplayıcılar: kurallar sitedeki kaynaklı yazılardan (müstahsil makbuzu kesintisi, 2026 temel destek). */
  var HAL_GUNCEL = null;
  var ARACLAR = [
    { id: 'mustahsil-kesinti-hesaplama', ad: 'Müstahsil makbuzu kesinti hesaplama', kisa: 'Müstahsil kesintisi',
      baslik: 'Müstahsil makbuzu kesinti hesaplama: borsada tescilli ve tescilsiz stopaj',
      ozet: 'Ürün bedeli üzerinden yapılan gelir vergisi kesintisini (stopaj) hesaplayın ve borsada tescilin eline geçen parayı ne kadar artırdığını görün. Oranlar 2009/14592 sayılı Bakanlar Kurulu Kararı\'na göredir.',
      kaynakYazi: '2026-11-24-mustahsil-makbuzu-tescil' },
    { id: 'temel-destek-hesaplama', ad: 'Temel destek hesaplama 2026', kisa: 'Temel destek',
      baslik: 'Temel destek hesaplama 2026: dekara 367 TL, ürününüze göre ne kadar alırsınız?',
      ozet: '2026 üretim yılı temel desteğini ürününüze ve ekim alanınıza göre hesaplayın. Katsayı değeri dekar başına 367 lira; ürün katsayıları 8859 sayılı Cumhurbaşkanı Kararı\'ndaki tabloya göredir.',
      kaynakYazi: '2026-11-24-temel-destek-367-lira' }
  ];
  function aracYolu(id) { return '/araclar/' + id + '.html'; }
  function aracFormu(a) {
    if (a.id === 'mustahsil-kesinti-hesaplama') {
      return '<form class="form hesap" id="hesap" novalidate>' +
        '<div class="tam"><label for="h-tur">Ürün türü</label><select id="h-tur"><option value="bitkisel">Bitkisel ürün (buğday, mısır, pamuk, narenciye…)</option><option value="hayvansal">Hayvan ve hayvansal ürün (süt, et, yumurta…)</option></select></div>' +
        '<div><label for="h-miktar">Miktar (kg)</label><input id="h-miktar" type="number" inputmode="decimal" min="0" step="any" placeholder="ör. 20000"></div>' +
        '<div><label for="h-fiyat">Birim fiyat (TL/kg)</label><input id="h-fiyat" type="number" inputmode="decimal" min="0" step="any" placeholder="ör. 14,70"></div>' +
        '<div class="tam" id="h-sonuc" aria-live="polite"><p class="ara">Miktar ve fiyatı yazınca sonuç burada çıkar.</p></div>' +
        '</form>';
    }
    return '<form class="form hesap" id="hesap" novalidate>' +
      '<div class="tam"><label for="h-urun">Ürün</label><select id="h-urun">' +
      '<option value="1">Katsayı 1: mercimek, nohut, patates, kuru soğan, aspir, diğer</option>' +
      '<option value="1.3" selected>Katsayı 1,3: buğday, arpa, dane mısır, yonca</option>' +
      '<option value="1.5">Katsayı 1,5: ayçiçeği, soya, kuru fasulye, kolza, fındık, çay</option>' +
      '<option value="2.25">Katsayı 2,25: kütlü pamuk, çeltik</option>' +
      '<option value="0.3">Katsayı 0,30: nadas alanı</option></select></div>' +
      '<div><label for="h-dekar">Alan (dekar)</label><input id="h-dekar" type="number" inputmode="decimal" min="0" step="any" placeholder="ör. 50"></div>' +
      '<div class="secim"><label for="h-gubre"><input id="h-gubre" type="checkbox"> Katı organik veya organomineral gübre kullandım (ayrı ödeme, katsayı 0,32)</label></div>' +
      '<div class="tam" id="h-sonuc" aria-live="polite"><p class="ara">Alanı yazınca sonuç burada çıkar.</p></div>' +
      '</form>';
  }
  function aracBetigi(a) {
    var ortak = "var f=new Intl.NumberFormat('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});function s(i){var v=parseFloat(String(document.getElementById(i).value).replace(',','.'));return isFinite(v)&&v>0?v:0;}";
    if (a.id === 'mustahsil-kesinti-hesaplama') {
      return '<script>(function(){' + ortak + "function h(){var t=document.getElementById('h-tur').value,m=s('h-miktar'),p=s('h-fiyat'),o=document.getElementById('h-sonuc');if(!m||!p){o.innerHTML='<p class=\"ara\">Miktar ve fiyatı yazınca sonuç burada çıkar.</p>';return;}var b=m*p,r1=t==='hayvansal'?0.01:0.02,r2=t==='hayvansal'?0.02:0.04,k1=b*r1,k2=b*r2;o.innerHTML='<table><tbody><tr><th scope=\"row\">Ürün bedeli</th><td class=\"sayi\">'+f.format(b)+' TL</td></tr><tr><th scope=\"row\">Borsada tescilli: kesinti (%'+(r1*100)+')</th><td class=\"sayi\">'+f.format(k1)+' TL</td></tr><tr><th scope=\"row\">Borsada tescilli: eline geçen</th><td class=\"sayi\"><b>'+f.format(b-k1)+' TL</b></td></tr><tr><th scope=\"row\">Tescilsiz: kesinti (%'+(r2*100)+')</th><td class=\"sayi\">'+f.format(k2)+' TL</td></tr><tr><th scope=\"row\">Tescilsiz: eline geçen</th><td class=\"sayi\">'+f.format(b-k2)+' TL</td></tr></tbody></table><p class=\"hesap-fark\">Borsada tescil ettirirsen kesinti <b>'+f.format(k2-k1)+' TL</b> daha az olur.</p>';}['h-tur','h-miktar','h-fiyat'].forEach(function(i){document.getElementById(i).addEventListener('input',h);});})();</script>";
    }
    return '<script>(function(){' + ortak + "function h(){var k=parseFloat(document.getElementById('h-urun').value),d=s('h-dekar'),g=document.getElementById('h-gubre').checked,o=document.getElementById('h-sonuc');if(!d){o.innerHTML='<p class=\"ara\">Alanı yazınca sonuç burada çıkar.</p>';return;}var td=367*k*d,gd=g?367*0.32*d:0;o.innerHTML='<table><tbody><tr><th scope=\"row\">Dekar başına temel destek</th><td class=\"sayi\">'+f.format(367*k)+' TL</td></tr><tr><th scope=\"row\">Temel destek ('+f.format(d)+' dekar)</th><td class=\"sayi\">'+f.format(td)+' TL</td></tr>'+(g?'<tr><th scope=\"row\">Organik/organomineral gübre desteği</th><td class=\"sayi\">'+f.format(gd)+' TL</td></tr>':'')+'<tr><th scope=\"row\">Toplam</th><td class=\"sayi\"><b>'+f.format(td+gd)+' TL</b></td></tr></tbody></table>';}['h-urun','h-dekar','h-gubre'].forEach(function(i){document.getElementById(i).addEventListener('input',h);document.getElementById(i).addEventListener('change',h);});})();</script>";
  }
  function aracSayfasi(sablon, a, hepsi) {
    var url = SITE + aracYolu(a.id);
    var y = hepsi.filter(function (x) { return x.id === a.kaynakYazi; })[0];
    var notlar = a.id === 'mustahsil-kesinti-hesaplama'
      ? '<p>Kesinti, ürünü alan tüccar, kooperatif, şirket ya da kamu kurumu tarafından ödeme sırasında yapılır (Gelir Vergisi Kanunu madde 94). Bu hesap yalnızca gelir vergisi kesintisini gösterir; makbuzda başka kesintiler de bulunabilir. Doğrudan gelir desteği gibi ödemelerde oran yüzde 0\'dır.</p>'
      : '<p>Ödeme için ilgili üretim yılında Bakanlığın kayıt sistemlerine (ÇKS) kayıtlı olmak gerekir. Planlama kapsamındaki ürünler yalnızca Tarımsal Üretimin Planlanması Kurulu\'nun belirlediği havzalarda desteklenir. Kapalı ortamda üretim yapan kadın çiftçiler ile 41 yaşından gün almamış çiftçilere katsayısı 3 olan ilave destek ödenir; bu hesapta yoktur. 2027 için katsayı değeri dekar başına 442 liradır.</p>';
    var ic = '<div class="arac">' + aracFormu(a) +
      '<div class="govde" style="margin-top:var(--b6)">' + notlar +
      (y ? '<p>Hesabın dayandığı kurallar ve resmî kaynaklar: <a href="' + yaziYolu(y) + '">' + esc(y.baslik) + '</a></p>' : '') +
      '<p class="ara">Bu araç bilgi içindir; kişiye ve olaya göre değişen durumlar için mali müşavirinize ya da il/ilçe tarım müdürlüğüne danışın.</p></div>' +
      '<p class="konu-bag">Diğer araç: ' + ARACLAR.filter(function (x) { return x.id !== a.id; }).map(function (x) { return '<a href="' + aracYolu(x.id) + '">' + esc(x.ad) + '</a>'; }).join(' · ') + '</p></div>';
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': url, 'url': url, 'name': a.baslik, 'description': kisaAciklama(a.ozet), 'inLanguage': 'tr-TR', 'isPartOf': { '@id': SITE + '/#site' }, 'publisher': { '@id': SITE + '/#kurulus' } },
      { '@type': 'BreadcrumbList', 'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/' },
        { '@type': 'ListItem', 'position': 2, 'name': a.ad } ] }
    ] };
    var html = sablon;
    html = basligiDegistir(html, a.baslik + ' | ' + SITE_ADI);
    html = metaDegistir(html, 'description', kisaAciklama(a.ozet));
    html = betikKaldir(html, 'kategori');
    html = basaEkle(html, sosyalMeta({ url: url }) + '\n' + jsonLd(ld));
    html = kabiDoldur(html, 'kat-yol', '<a href="/">Ana sayfa</a> · Araçlar · ' + esc(a.kisa));
    html = kabiDoldur(html, 'kat-baslik', esc(a.ad));
    html = kabiDoldur(html, 'kat-ozet', esc(a.ozet));
    html = html.replace(/<div class="haber-izgara"( id="kat-liste")/, '<div class="borsa-izgara"$1');
    html = kabiDoldur(html, 'kat-liste', ic);
    html = kabiDoldur(html, 'guncel', '');
    return tekDegistir(html, '</body>', aracBetigi(a) + '\n</body>', '</body>');
  }

  /* Ürünün bir borsa günündeki fiyat aralığı (pamukta kütlü pamuk). */
  function urunAraligi(u, bo) {
    var re = (u.gruplar && u.gruplar[0].re) || /./;
    var d = [];
    urunSatirlari(u, bo).forEach(function (r) { if (re.test(r.s.urun)) [r.s.enAz, r.s.enCok].forEach(function (v) { var n = sayi(v); if (n != null && n > 0) d.push(n); }); });
    return d.length ? { en: Math.min.apply(null, d), ust: Math.max.apply(null, d) } : null;
  }
  /* Fiyat geçmişi: her borsa günü için ürün aralıkları. Aynı tarih yeniden üretilirse üzerine yazılır. */
  function gecmisGuncelle(gecmis, bo) {
    var g = { aciklama: 'Ürün başına borsa fiyat aralığı (TL/kg), borsa güncelleme tarihine göre. haber-seo/uret.js yazar.', kayitlar: ((gecmis && gecmis.kayitlar) || []).slice() };
    if (!bo || !(bo.borsalar || []).length || !bo.guncelleme) return g;
    if (bo.halMi) {
      var hu = {};
      HAL_URUNLER.forEach(function (u) { var a = halAraligi(halSatirlari(u, bo.hal)); if (a) hu[u.id] = { en: Math.round(a.en * 100) / 100, ust: Math.round(a.ust * 100) / 100 }; });
      if (!Object.keys(hu).length) return g;
      var var_olan = g.kayitlar.filter(function (k) { return k.tarih === bo.guncelleme; })[0];
      if (var_olan) Object.keys(hu).forEach(function (k) { var_olan.urunler[k] = hu[k]; });
      else g.kayitlar.push({ tarih: bo.guncelleme, urunler: hu });
      g.kayitlar.sort(function (a, b) { return a.tarih < b.tarih ? -1 : a.tarih > b.tarih ? 1 : 0; });
      g.kayitlar = g.kayitlar.slice(-400);
      return g;
    }
    var urunler = {};
    URUNLER.forEach(function (u) { var a = urunAraligi(u, bo); if (a) urunler[u.id] = { en: Math.round(a.en * 100) / 100, ust: Math.round(a.ust * 100) / 100 }; });
    if (!Object.keys(urunler).length) return g;
    var ayni = g.kayitlar.filter(function (k) { return k.tarih === bo.guncelleme; })[0];
    if (ayni) Object.keys(urunler).forEach(function (k) { ayni.urunler[k] = urunler[k]; });
    else g.kayitlar.push({ tarih: bo.guncelleme, urunler: urunler });
    g.kayitlar.sort(function (a, b) { return a.tarih < b.tarih ? -1 : a.tarih > b.tarih ? 1 : 0; });
    g.kayitlar = g.kayitlar.slice(-400);
    return g;
  }
  function gecmisTablosu(u, gecmis) {
    var satirlar = ((gecmis && gecmis.kayitlar) || []).filter(function (k) { return k.urunler && k.urunler[u.id]; }).slice(-30).reverse();
    if (satirlar.length < 2) return '<p class="ara" style="grid-column:1/-1">Fiyat geçmişi ' + esc(tarih('2026-11-28')) + ' tarihinden itibaren birikiyor; birkaç gün sonra burada son 30 günün tablosu görünecek.</p>';
    var ad = u.gruplar ? u.gruplar[0].ad : u.ad.toLocaleLowerCase('tr');
    return '<div class="borsa-kart" style="grid-column:1/-1"><h2>Son 30 gün: ' + esc(ad) + ' (TL/kg)</h2><table><thead><tr><th scope="col">Bülten günü</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th></tr></thead><tbody>' +
      satirlar.map(function (k) { var v = k.urunler[u.id]; return '<tr><td>' + esc(tarih(k.tarih)) + '</td><td class="sayi">' + tlYaz(v.en) + '</td><td class="sayi">' + tlYaz(v.ust) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="borsa-kaynak">Bütün borsaların o günkü bültenlerindeki en düşük ve en yüksek fiyat.</p></div>';
  }

  /* Sayfa başındaki piyasa bandı: her ürünün (pamukta kütlü) bütün borsalardaki en düşük-en yüksek fiyatı. */
  function piyasaBandi(bo) {
    var ogeler = urunListesi(bo).map(function (u) {
      var a = urunAraligi(u, bo);
      if (!a) return '';
      var en = a.en, ust = a.ust;
      var ad = u.gruplar ? u.gruplar[0].ad.charAt(0).toLocaleUpperCase('tr') + u.gruplar[0].ad.slice(1) : u.ad;
      return '<li><a href="' + urunYolu(u.id) + '">' + esc(ad) + ' <b>' + tlYaz(en) + (ust > en ? '–' + tlYaz(ust) : '') + '</b></a></li>';
    }).filter(Boolean);
    var halOgeler = HAL_GUNCEL ? ['limon', 'mandalina'].map(function (id) {
      var u = HAL_URUNLER.filter(function (x) { return x.id === id; })[0];
      var a = halAraligi(halSatirlari(u, HAL_GUNCEL).filter(function (r) { return r.sube === 'MERKEZ'; }));
      return a ? '<li><a href="' + urunYolu(id) + '">' + u.ad + ' (hal) <b>' + tlYaz(a.en) + (a.ust > a.en ? '–' + tlYaz(a.ust) : '') + '</b></a></li>' : '';
    }).filter(Boolean) : [];
    if (!ogeler.length && !halOgeler.length) return '';
    return ogeler.concat(halOgeler).join('') + '<li class="not">TL/kg · borsa ' + esc(tarih(bo.guncelleme)) + (HAL_GUNCEL ? ', hal ' + esc(tarih(HAL_GUNCEL.guncelleme)) : '') + '</li>';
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
    html = kabiDoldur(html, 'arsiv-ozet', liste.length ? 'Her haber yayımlandığı günün ertesinde arşive geçer. Daha eski ' + liste.length + ' yazı burada, ay ay ve gün gün sıralıdır.' : 'Şu an arşive geçmiş yazı yok. Bugünün yazıları ana sayfada duruyor.');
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
  /* yazi.html ve kategori.html, ?id= ile açılan eski şablon sayfalarıdır. Cloudflare Worker bu adresleri
   * /yazi/<id>.html ve /kategori/<id>.html sayfalarına kalıcı yönlendirir. Şablonların kendisi dizine alınmaz;
   * sabit sayfalar bu şablonlardan üretildiği için noindex işareti şablon okunurken her seferinde önce sökülür. */
  var ISARET_NOINDEX = 'sorgu-sablonu-noindex';
  function noindexSok(html) { return html.replace(new RegExp('<!-- ' + ISARET_NOINDEX + ' -->[\\s\\S]*?<!-- /' + ISARET_NOINDEX + ' -->\\n?', 'g'), ''); }
  function noindexEkle(html) { return tekDegistir(noindexSok(html), '</head>', '<!-- ' + ISARET_NOINDEX + ' -->\n<meta name="robots" content="noindex, follow">\n<!-- /' + ISARET_NOINDEX + ' -->\n</head>', '</head>'); }

  /* Üst fiyat bandını güncel veriden dolduran ve akıtan betik (yayin/site/haber/fiyat-bant.js). */
  var FIYAT_BANT_SURUM = '1';
  function htmlBetikleri(html, surum) {
    html = noindexSok(html);
    html = html.replace(/<script src="\/haber\/statik\.js[^"]*" defer><\/script>\n?/g, '');
    html = html.replace(/<script src="\/haber\/fiyat-bant\.js[^"]*" defer><\/script>\n?/g, '');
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
    var bant = html.indexOf('id="piyasa-bant"') >= 0 ? '<script src="/haber/fiyat-bant.js?v=' + FIYAT_BANT_SURUM + '" defer></script>\n' : '';
    return html.slice(0, ilk) + '<script src="/haber/statik.js?v=' + surum + '" defer></script>\n' + bant + html.slice(ilk);
  }

  function siteHaritasi(hepsi, bo) {
    var adresler = [SITE + '/', SITE + BORSA_YOLU, SITE + HAKKIMIZDA_YOLU, SITE + '/ayaz.html', SITE + '/arsiv.html', SITE + '/tarimda-pusula.html', SITE + '/blog/tarimsal-yazilim-pilot-saha-testleri.html'];
    Object.keys(KATAD).forEach(function (id) { adresler.push(SITE + katYolu(id)); });
    KONULAR.forEach(function (k) { adresler.push(SITE + konuYolu(k.id)); });
    ARACLAR.forEach(function (a) { adresler.push(SITE + aracYolu(a.id)); });
    urunListesi(bo).forEach(function (u) { adresler.push(SITE + urunYolu(u.id)); });
    halListesi(HAL_GUNCEL).forEach(function (u) { adresler.push(SITE + urunYolu(u.id)); });
    hepsi.forEach(function (y) { adresler.push(SITE + yaziYolu(y)); });
    adresler.push(SITE + '/hal/adana.html', SITE + '/kvkk.html', SITE + '/cerezler.html', SITE + '/veri-guvenligi.html');
    return adresler.join('\n') + '\n';
  }

  /* Gerçek XML site haritası: yazılarda son değişiklik tarihi yazının tarihi, diğer sayfalarda içerik güncellemesi. */
  function siteHaritasiXml(hepsi, bo, guncelleme) {
    var tarihler = {};
    hepsi.forEach(function (y) { tarihler[SITE + yaziYolu(y)] = y.tarih; });
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      siteHaritasi(hepsi, bo).trim().split('\n').map(function (u) {
        var t = tarihler[u] || guncelleme;
        return '<url><loc>' + xmlEsc(u) + '</loc>' + (t ? '<lastmod>' + t + '</lastmod>' : '') + '</url>';
      }).join('\n') + '\n</urlset>\n';
  }
  function robotsTxt() {
    return ['User-agent: *', 'Allow: /', '', 'Sitemap: ' + SITE + '/sitemap.xml', 'Sitemap: ' + SITE + RSS_YOLU, 'Sitemap: ' + SITE + '/haber/haber-haritasi.xml', 'Sitemap: ' + SITE + '/ayaz/uyari/site-haritasi.xml', 'Sitemap: ' + SITE + '/ayaz/uyari/haber-haritasi.xml', ''].join('\n');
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

  var AYAZ_LLMS = 'Adana, Mersin, Hatay ve Kadirli (Osmaniye) için 35 noktada günde iki kez güncellenen don ve kuraklık bülteni: her bültende önümüzdeki 5 gece baştan değerlendirilir; en düşük sıcaklık, don ihtimali, nem, 7 günlük yağış ve son 30 günün su açığı (MET Norway, ECMWF ENS, NOAA GEFS, NASA POWER, FAO-56; havalimanı ölçümüyle doğrulanır).';
  function llmsTxt(hepsi, guncelleme, bo) {
    var arastirma = hepsi.filter(function (y) { return y.dizi; });
    var satir = function (y) { return '- [' + y.baslik + '](' + SITE + yaziYolu(y) + '): ' + kisaAciklama(y.ozet, 200); };
    return [
      '# ' + SITE_ADI, '',
      '> Tarımdaki sorunları ve hayata geçmesi gereken konuları kaynağıyla yazan bağımsız tarım yayını. Tarsus, Mersin merkezli; Çukurova ve Türkiye çiftçisinin destek, mevzuat, maliyet, vergi, B-Reçete, iklim ve teknoloji gündemini izler. Her haberin sonunda kaynak listesi vardır.', '',
      'Son güncelleme: ' + guncelleme + '. Toplam ' + hepsi.length + ' yazı. Yazıların tamamı ' + SITE + '/yazi/<kimlik>.html adreslerinde, düz HTML olarak durur.', '',
      '## Bölümler', '',
      Object.keys(KATAD).map(function (id) { return '- [' + KATAD[id] + '](' + SITE + katYolu(id) + '): ' + KATOZET[id]; }).join('\n'),
      '- [Ayaz: Don ve Kuraklık Bülteni](' + SITE + '/ayaz.html): ' + AYAZ_LLMS, '',
      '## Çiftçinin sık sorduğu', '',
      REHBERLER.map(function (r) { var y = hepsi.filter(function (x) { return x.id === r.id; })[0]; return y ? '- [' + r.soru + '](' + SITE + yaziYolu(y) + '): ' + kisaAciklama(y.ozet, 200) : ''; }).filter(Boolean).join('\n'), '',
      '## Araştırma dizileri', '',
      sirala(arastirma).map(satir).join('\n'), '',
      '## Son yazılar', '',
      hepsi.filter(function (y) { return !y.dizi; }).slice(0, 25).map(satir).join('\n'), '',
      '## Konu sayfaları', '',
      KONULAR.map(function (k) { return '- [' + k.baslik + '](' + SITE + konuYolu(k.id) + '): ' + k.ozet; }).join('\n'), '',
      '## Hesaplayıcılar', '',
      ARACLAR.map(function (a) { return '- [' + a.ad + '](' + SITE + aracYolu(a.id) + '): ' + a.ozet; }).join('\n'), '',
      '## Ürün fiyatları', '',
      urunListesi(bo).map(function (u) { return '- [' + u.ad + ' fiyatı](' + SITE + urunYolu(u.id) + '): ' + u.ad + ' için ticaret borsalarının son fiyatları, TL/kg, kaynağıyla; her gün güncellenir.'; }).concat(halListesi(HAL_GUNCEL).map(function (u) { return '- [' + u.ad + ' fiyatı](' + SITE + urunYolu(u.id) + '): Mersin ve Tarsus hallerinde ' + u.ad.toLocaleLowerCase('tr') + ' toptan fiyatları, cins cins, Mersin Büyükşehir Belediyesi bülteninden; her gün güncellenir.'; })).join('\n'), '',
      '## Diğer', '',
      '- [Borsa fiyatları](' + SITE + BORSA_YOLU + '): Adana, Konya, Polatlı ve Mersin ticaret borsalarında mısır, pamuk, buğday ve arpa fiyatları, kaynağıyla; her gün güncellenir.',
      '- [Adana hali fiyatları](' + SITE + '/hal/adana.html): Adana Büyükşehir Belediyesinin resmi günlük hal rayiç bedelleri, kaynağıyla.',
      '- [Hakkımızda](' + SITE + HAKKIMIZDA_YOLU + '): Tarsus, Mersin merkezli bağımsız tarım yayını; köşe yazıları, YouTube serileri, iletişim.',
      '- [Yazı arşivi](' + SITE + '/arsiv.html): Yayımlandığı günün ertesinde arşive geçen bütün yazılar, ay ay ve gün gün.',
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
    HAL_GUNCEL = d['haber/hal.json'] ? JSON.parse(d['haber/hal.json']) : null;
    var ADANA_HAL = d['haber/adana-hal.json'] ? JSON.parse(d['haber/adana-hal.json']) : null;
    (icerik.videoListeleri || []).forEach(function (l) { (l.videolar || []).forEach(function (x) { if (x && x.id && x.baslik) VIDEO_ADLARI[x.id] = x.baslik; }); });
    (icerik.videolar || []).forEach(function (x) { if (x && x.id && x.baslik) VIDEO_ADLARI[x.id] = x.baslik; });
    hepsi.forEach(function (y) { if (!/^[a-z0-9-]+$/.test(y.id)) throw new Error('Yazı kimliği adres için uygun değil: ' + y.id); });
    var cikti = {};
    var yaziSablon = htmlBetikleri(d['yazi.html'], surum);
    var katSablon = htmlBetikleri(d['kategori.html'], surum);
    hepsi.forEach(function (y) { cikti['yazi/' + y.id + '.html'] = yaziSayfasi(yaziSablon, y, hepsi, icerik.borsa); });
    Object.keys(KATAD).forEach(function (id) { cikti['kategori/' + id + '.html'] = kategoriSayfasi(katSablon, id, hepsi, icerik.guncelleme); });
    cikti['index.html'] = anaSayfa(htmlBetikleri(d['index.html'], surum), hepsi, bugun, icerik.borsa);
    if (icerik.borsa && (icerik.borsa.borsalar || []).length) cikti['borsa.html'] = borsaSayfasi(katSablon, icerik.borsa);
    var gecmis = gecmisGuncelle(d['haber/borsa-gecmis.json'] ? JSON.parse(d['haber/borsa-gecmis.json']) : null, icerik.borsa);
    var hal = HAL_GUNCEL;
    if (hal && (hal.satirlar || []).length) {
      gecmis = gecmisGuncelle(gecmis, { halMi: true, hal: hal, guncelleme: hal.guncelleme, borsalar: [1] });
      halListesi(hal).forEach(function (u) { cikti['borsa/' + u.id + '.html'] = halSayfasi(katSablon, u, hal, hepsi, gecmis); });
    }
    cikti['haber/borsa-gecmis.json'] = JSON.stringify(gecmis, null, 2) + '\n';
    urunListesi(icerik.borsa).forEach(function (u) { cikti['borsa/' + u.id + '.html'] = urunSayfasi(katSablon, u, icerik.borsa, hepsi, gecmis); });
    KONULAR.forEach(function (k) { cikti['konu/' + k.id + '.html'] = konuSayfasi(katSablon, k, hepsi, icerik.guncelleme); });
    cikti['404.html'] = bulunamadiSayfasi(katSablon, hepsi);
    ARACLAR.forEach(function (a) { cikti['araclar/' + a.id + '.html'] = aracSayfasi(katSablon, a, hepsi); });
    cikti['hakkimizda.html'] = hakkimizdaSayfasi(katSablon, hepsi, icerik.videoListeleri);
    cikti['arsiv.html'] = arsivSayfasi(htmlBetikleri(d['arsiv.html'], surum), hepsi, bugun, icerik.guncelleme);
    cikti['hal/adana.html'] = adanaHalSayfasi(katSablon, ADANA_HAL, hepsi, icerik.guncelleme);
    cikti['yazi.html'] = noindexEkle(yaziSablon);
    cikti['kategori.html'] = noindexEkle(katSablon);
    ['anasayfa', 'arsiv', 'kategori', 'yazi'].forEach(function (ad) { cikti['haber/' + ad + '.js'] = betikGuncelle(ad, d['haber/' + ad + '.js']); });
    var statik = { yazi: {}, kategori: {} };
    hepsi.forEach(function (y) { statik.yazi[y.id] = 1; });
    Object.keys(KATAD).forEach(function (id) { statik.kategori[id] = 1; });
    cikti['haber/statik.js'] = '/* Otomatik üretilir (haber-seo/uret.js). Sabit sayfası olan yazı ve kategoriler. */\nwindow.CDStatik = ' + JSON.stringify(statik) + ';\n';
    cikti['haber/yazilar-sitemap.txt'] = siteHaritasi(hepsi, icerik.borsa);
    cikti['sitemap.xml'] = siteHaritasiXml(hepsi, icerik.borsa, icerik.guncelleme);
    cikti['robots.txt'] = robotsTxt();
    cikti['llms.txt'] = llmsTxt(hepsi, icerik.guncelleme, icerik.borsa);
    cikti['haber/rss.xml'] = rss(hepsi, icerik.guncelleme);
    cikti['haber/haber-haritasi.xml'] = haberHaritasi(hepsi, bugun);
    cikti[INDEXNOW_ANAHTAR + '.txt'] = INDEXNOW_ANAHTAR;
    var bant = icerik.borsa ? piyasaBandi(icerik.borsa) : '';
    Object.keys(cikti).forEach(function (yol) {
      if (/\.html$/.test(yol) && yol !== 'index.html') cikti[yol] = markayiH2Yap(cikti[yol]);
      if (/\.html$/.test(yol) && cikti[yol].indexOf('id="piyasa-bant"') >= 0) cikti[yol] = kabiDoldur(cikti[yol], 'piyasa-bant', bant);
      /* Menüde bulunulan bölümü işaretle (yalnızca üstteki Bölümler menüsünde). */
      var m = /<nav class="menu" aria-label="Bölümler">[\s\S]*?<\/nav>/.exec(cikti[yol] || '');
      if (m && /\.html$/.test(yol)) {
        var menu = m[0].replace(/ aria-current="page"/g, '').split('<a href="/' + yol + '">').join('<a href="/' + yol + '" aria-current="page">');
        cikti[yol] = cikti[yol].slice(0, m.index) + menu + cikti[yol].slice(m.index + m[0].length);
      }
    });
    return { dosyalar: cikti, indexNow: { anahtar: INDEXNOW_ANAHTAR, adresler: siteHaritasi(hepsi, icerik.borsa).trim().split('\n') }, ozet: { yazi: hepsi.length, kategori: Object.keys(KATAD).length, dosya: Object.keys(cikti).length, surum: surum } };
  }

  var disa = { uret: uret, kisaAciklama: kisaAciklama, kisaTitle: kisaTitle, arsivdeMi: arsivdeMi, KATAD: KATAD, KONULAR: KONULAR };
  if (typeof module !== 'undefined' && module.exports) module.exports = disa;
  else kok.HaberSeo = disa;
})(typeof globalThis !== 'undefined' ? globalThis : this);
