#!/usr/bin/env python3
"""Canlı kopyaya (canli/) SEO değişikliklerini uygular, sonucu cikti/ klasörüne yazar.
Kullanım: python3 -I seo_uygula.py <canli-klasoru> <cikti-klasoru>
- hal/mersin.html, hal/adana.html, hal/antalya.html: şehir başına hal sayfası + SSS + FAQPage
- borsa/*.html: SSS bölümü olanlara FAQPage, olmayanlara kısa SSS + FAQPage
- araclar/donum-maliyet-hesaplama.html: dönüm başı maliyet ve kâr hesaplayıcı
- haller.html, araclar/*, sitemap.xml, llms.txt: yeni sayfalara bağlantı
"""
import html as H
import json
import os
import re
import shutil
import sys

SITE = 'https://www.cukurovadefteri.com'
ADI = 'Çukurova Defteri'
kaynak, cikti = sys.argv[1], sys.argv[2]
if os.path.exists(cikti):
    shutil.rmtree(cikti)
shutil.copytree(kaynak, cikti)


def oku(p):
    return open(os.path.join(cikti, p), encoding='utf-8').read()


def yaz(p, s):
    d = os.path.join(cikti, p)
    os.makedirs(os.path.dirname(d), exist_ok=True)
    open(d, 'w', encoding='utf-8').write(s)


def tekdegistir(s, eski, yeni, sayi=1):
    n = s.count(eski)
    if n != sayi:
        raise SystemExit('beklenen %d eşleşme, bulunan %d: %r' % (sayi, n, eski[:80]))
    return s.replace(eski, yeni)


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + '</script>'


def faq(url, ciftler):
    return {'@type': 'FAQPage', '@id': url + '#sss', 'inLanguage': 'tr-TR',
            'mainEntity': [{'@type': 'Question', 'name': s, 'acceptedAnswer': {'@type': 'Answer', 'text': c}} for s, c in ciftler]}


def metin(s):
    return H.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s))).strip()


def sss_html(kimlik, ciftler):
    return ('<!-- seo:%s-sss --><section class="sss" aria-labelledby="%s-sss"><h2 id="%s-sss">Sık sorulan sorular</h2>' % (kimlik, kimlik, kimlik) +
            ''.join('<h3>%s</h3><p>%s</p>' % (H.escape(s, False), H.escape(c, False)) for s, c in ciftler) + '</section>')


def bas_degistir(s, eski_url, url, baslik, aciklama, ldobj):
    """<head> içindeki başlık, açıklama, canonical/og:url ve JSON-LD'yi değiştirir."""
    bas, govde = s.split('</head>', 1)
    bas = re.sub(r'<title>.*?</title>', '<title>' + H.escape(baslik, False) + '</title>', bas, count=1, flags=re.S)
    e = H.escape(aciklama)
    bas = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + e, bas, count=1)
    bas = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + e, bas, count=1)
    bas = re.sub(r'(<meta name="twitter:description" content=")[^"]*', lambda m: m.group(1) + e, bas, count=1)
    bas = re.sub(r'(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*', lambda m: m.group(1) + H.escape(baslik), bas)
    bas = bas.replace(eski_url, url)
    bas = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: ld(ldobj), bas, count=1, flags=re.S)
    return bas + '</head>' + govde


def kap_degistir(s, kimlik, icerik):
    """id'li öğenin içini değiştirir (iç içe olmayan p/h1 için)."""
    return re.sub(r'(<(\w+)[^>]* id="%s"[^>]*>).*?(</\2>)' % kimlik, lambda m: m.group(1) + icerik + m.group(3), s, count=1, flags=re.S)


# ---------------------------------------------------------------- 1. Şehir hal sayfaları
haller = oku('haller.html')
SEHIRLER = [('mersin', 'Mersin'), ('adana', 'Adana'), ('antalya', 'Antalya')]
bas_i = {k: haller.index('<div class="borsa-kart hal-kart" id="%s">' % k) for k, _ in SEHIRLER}
kap_son = haller.index('</div>\n  </div>\n</main>')  # #kat-liste kapanışı
sinirlar = sorted(bas_i.values()) + [kap_son]
kartlar = {}
for k, _ in SEHIRLER:
    i = bas_i[k]
    kartlar[k] = haller[i:sinirlar[sinirlar.index(i) + 1]]
izgara_bas = haller.index('<div class="borsa-izgara hal-tek" id="kat-liste"')
izgara_ac = haller[izgara_bas:haller.index('>', izgara_bas) + 1]
hal_git = re.search(r'<p class="hal-git">.*?</p>', haller, re.S).group(0)

for k, ad in SEHIRLER:
    kart = kartlar[k]
    ozet = metin(re.search(r'<p class="ara hal-ozet">(.*?)</p>', kart, re.S).group(1))  # "Mersin Büyükşehir Belediyesi · 4 Aralık 2026 · 233 ürün"
    parca = [x.strip() for x in ozet.split('·')]
    kurum, tarih_m = parca[0], parca[1]
    kisa = re.search(r'<table class="kisa">.*?</table>', kart, re.S).group(0)
    satirlar = []
    for tr in re.findall(r'<tr><td>(.*?)</td><td class="sayi">(.*?)</td>(?:<td class="sayi">(.*?)</td>)?</tr>', kisa, re.S):
        satirlar.append((metin(tr[0]), metin(tr[1]), metin(tr[2] or '')))
    url = SITE + '/hal/%s.html' % k
    baslik = '%s hal fiyatları bugün (%s) | %s' % (ad, tarih_m, ADI)
    aciklama = ('%s hali sebze ve meyve toptan fiyatları, %s tarihli resmi listeden: en düşük, en yüksek TL/kg. Kaynak: %s.' % (ad, tarih_m, kurum))
    ciftler = []
    if satirlar:
        ornek = satirlar[:4]
        ciftler.append(('%s halinde bugün domates, biber ve diğer ürünlerin fiyatı ne?' % ad,
                        '%s tarihli %s listesine göre: ' % (tarih_m, kurum) +
                        '; '.join('%s kilosu %s lira%s' % (u, a.replace('–', ' ile ') + ' arasında' if '–' in a else a, (', ortalama ' + o + ' lira') if o else '') for u, a, o in ornek) +
                        '. Bütün ürünler aşağıdaki tabloda.'))
    ciftler.append(('Hal fiyatı ile market fiyatı neden farklı?',
                    'Haldeki fiyat, üreticinin ya da komisyoncunun toptan sattığı fiyattır. Markete ve pazara giden üründe nakliye, fire, ambalaj ve satıcı payı eklenir; bu yüzden raf fiyatı daha yüksektir.'))
    ciftler.append(('En düşük ve en yüksek fiyat neden bu kadar açık?',
                    'Belediye listesi gün içindeki işlemlerin uç değerlerini verir. Kalite, boy, ambalaj ve satış saatine göre aynı ürün çok farklı fiyattan el değiştirebilir; ortalama varsa o daha iyi bir göstergedir.'))
    ciftler.append(('%s hal fiyatları ne zaman güncellenir?' % ad,
                    'Liste belediye yayımladıkça güncellenir; sayfadaki tarih listenin kendi tarihidir. O günün listesi yayımlanmadıysa son yayımlanan liste gösterilir ve bu sayfada belirtilir.'))
    diger = ' · '.join('<a href="/hal/%s.html">%s hali</a>' % (x, y) for x, y in SEHIRLER if x != k)
    ldobj = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebPage', '@id': url, 'url': url, 'name': baslik.split(' | ')[0], 'description': aciklama, 'inLanguage': 'tr-TR',
         'isPartOf': {'@id': SITE + '/#site'}, 'publisher': {'@id': SITE + '/#kurulus'},
         'about': {'@type': 'Place', 'name': ad + ' hali'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/'},
            {'@type': 'ListItem', 'position': 2, 'name': 'Hal fiyatları', 'item': SITE + '/haller.html'},
            {'@type': 'ListItem', 'position': 3, 'name': ad + ' hali', 'item': url}]},
        faq(url, ciftler)]}
    s = bas_degistir(haller, SITE + '/haller.html', url, baslik, aciklama, ldobj)
    s = kap_degistir(s, 'kat-yol', '<a href="/">Ana sayfa</a> · <a href="/haller.html">Hal fiyatları</a> · %s hali' % ad)
    s = kap_degistir(s, 'kat-baslik', '%s hal fiyatları bugün' % ad)
    s = kap_degistir(s, 'kat-ozet', H.escape(
        '%s halinde sebze ve meyve toptan fiyatları, %s tarihli resmi listeden (%s). Bunlar haldeki toptan fiyatlardır, market fiyatı değildir. Fiyatlar TL/kg; adet ya da bağ olarak satılanlarda birim ürün adının yanında yazılıdır.' % (ad, tarih_m, kurum), False) +
        '<br>Diğer haller: ' + diger + ' · Hububat ve soya için: <a href="/borsa.html">Borsa fiyatları</a>')
    yeni_izgara = izgara_ac + kart + '<div class="borsa-kart" style="grid-column:1/-1">' + sss_html('hal-' + k, ciftler) + '</div></div>'
    s = s[:s.index(hal_git)] + yeni_izgara + s[s.index('\n  </div>\n</main>'):]
    yaz('hal/%s.html' % k, s)

# haller.html: her karttan şehir sayfasına bağlantı
for k, ad in SEHIRLER:
    haller = tekdegistir(haller, '<div class="borsa-kart hal-kart" id="%s"><h2>%s hali</h2>' % (k, ad),
                         '<div class="borsa-kart hal-kart" id="%s"><h2><a href="/hal/%s.html">%s hali</a></h2>' % (k, k, ad))
haller = tekdegistir(haller, hal_git, hal_git[:-4] + '<br>Şehir sayfaları: ' +
                     ' · '.join('<a href="/hal/%s.html">%s hal fiyatları</a>' % (k, ad) for k, ad in SEHIRLER) + '</p>')
yaz('haller.html', haller)

# ---------------------------------------------------------------- 2. Ürün sayfalarına SSS / FAQPage
NARENCIYE = {'limon', 'mandalina', 'portakal', 'greyfurt'}
for dosya in sorted(os.listdir(os.path.join(cikti, 'borsa'))):
    kimlik = dosya[:-5]
    p = 'borsa/' + dosya
    s = oku(p)
    url = SITE + '/' + p
    m = re.search(r'<section class="sss".*?</section>', s, re.S)
    if m:
        bolum = m.group(0)
        ciftler = [(metin(q), metin(a)) for q, a in re.findall(r'<h3>(.*?)</h3>\s*<p>(.*?)</p>', bolum, re.S)]
    else:
        ad = metin(re.search(r'id="kat-baslik">(.*?)<', s, re.S).group(1)).replace(' fiyatı bugün', '')
        ozet = metin(re.search(r'id="kat-ozet">(.*?)</p>', s, re.S).group(1))
        ozet = re.split(r'<br>|Ürüne göre:', ozet)[0].strip()
        kucuk = ad[0].lower() + ad[1:] if ad[0] != 'I' else 'ı' + ad[1:]
        ciftler = [('Bugün %s kilosu kaç lira?' % (kucuk + ('nın' if kimlik in ('limon', 'portakal', 'arpa') else 'nin' if kimlik in ('greyfurt',) else 'ın' if kimlik in ('misir', 'mandalina') else 'un')), ozet)]
        if kimlik in NARENCIYE:
            ciftler.append(('Hal fiyatı ile market fiyatı neden farklı?',
                            'Haldeki fiyat, üreticinin ya da komisyoncunun toptan sattığı fiyattır. Markete ve pazara giden üründe nakliye, fire, ambalaj ve satıcı payı eklenir; bu yüzden raf fiyatı daha yüksektir.'))
            ciftler.append(('Cins ve şube neden ayrı yazılıyor?',
                            'Belediye bülteni fiyatı hal şubesine (Merkez, Tarsus, Erdemli gibi) ve ürünün cinsine göre ayrı verir. Aynı gün aynı üründe cinse ve hale göre fiyat farklı olabilir; tabloda her satır ayrı gösterilir.'))
        else:
            ciftler.append(('Borsa fiyatı nasıl belirlenir?',
                            'Ticaret borsasındaki fiyat, alıcı ile satıcı arasında yapılıp borsaya tescil edilen işlemlerden çıkar. Tabloda borsanın kendi bülteninde yayımladığı en düşük, en yüksek ve varsa ortalama fiyat var.'))
            ciftler.append(('Ton fiyatı nasıl hesaplanır?',
                            '1 ton 1.000 kilogramdır; kilo fiyatını 1.000 ile çarpın. Örneğin kilosu 15 lira olan ürünün tonu 15.000 lira eder.'))
        ciftler.append(('Dekar başına kâr nasıl hesaplanır?',
                        'Verimi (kg/dekar) satış fiyatıyla çarpıp dekar başına girdileri düşün. Hesabı dönüm başı maliyet ve kâr hesaplayıcısıyla yapabilirsiniz.'))
        bolum_yeni = '<div class="borsa-kart" style="grid-column:1/-1">' + sss_html(kimlik, ciftler) + \
            '<p class="konu-bag"><a href="/araclar/donum-maliyet-hesaplama.html">Dönüm başı maliyet ve kâr hesaplayıcı</a></p></div>'
        # tablo kartının hemen arkasına ekle
        i = s.index('<p class="borsa-kaynak">')
        j = s.index('</div>', i) + len('</div>')
        s = s[:j] + bolum_yeni + s[j:]
    # FAQPage'i var olan @graph'a ekle
    def ekle(mm):
        obj = json.loads(mm.group(1))
        obj['@graph'] = [g for g in obj['@graph'] if g.get('@type') != 'FAQPage'] + [faq(url, ciftler)]
        return ld(obj)
    s = re.sub(r'<script type="application/ld\+json">(.*?)</script>', ekle, s, count=1, flags=re.S)
    yaz(p, s)

# ---------------------------------------------------------------- 3. Dönüm başı maliyet ve kâr hesaplayıcı
sab = oku('araclar/temel-destek-hesaplama.html')
ARAC = '/araclar/donum-maliyet-hesaplama.html'
url = SITE + ARAC
baslik = 'Dönüm başı maliyet ve kâr hesaplama 2026 | ' + ADI
aciklama = 'Buğday, mısır, pamuk, soya ve narenciyede dekar başına girdi maliyetini, verimi ve satış fiyatını yazın; net kârı ve başabaş fiyatı görün.'
URUNLER = [  # (değer, ad, temel destek katsayısı veya None, fiyat sayfası)
    ('bugday', 'Buğday', 1.3, '/borsa/bugday.html'),
    ('arpa', 'Arpa', 1.3, '/borsa/arpa.html'),
    ('misir', 'Dane mısır', 1.3, '/borsa/misir.html'),
    ('pamuk', 'Kütlü pamuk', 2.25, '/borsa/pamuk.html'),
    ('soya', 'Soya', 1.5, '/borsa.html'),
    ('limon', 'Limon', None, '/borsa/limon.html'),
    ('portakal', 'Portakal', None, '/borsa/portakal.html'),
    ('mandalina', 'Mandalina', None, '/borsa/mandalina.html'),
    ('diger', 'Diğer', None, '/borsa.html'),
]
GIDER = [('tohum', 'Tohum / fide'), ('gubre', 'Gübre'), ('ilac', 'İlaç (bitki koruma)'), ('mazot', 'Mazot ve makine'),
         ('sulama', 'Sulama (su ve elektrik)'), ('iscilik', 'İşçilik'), ('hasat', 'Hasat ve nakliye'), ('kira', 'Arazi kirası'), ('diger', 'Diğer')]
secenek = ''.join('<option value="%s"%s>%s</option>' % (v, ' selected' if v == 'bugday' else '', a) for v, a, _, _ in URUNLER)
giderler = ''.join('<div><label for="g-%s">%s (TL/dekar)</label><input id="g-%s" class="gider" type="number" inputmode="decimal" min="0" step="any" placeholder="0"></div>' % (k, a, k) for k, a in GIDER)
veri = json.dumps({v: {'k': k, 'f': f, 'a': a} for v, a, k, f in URUNLER}, ensure_ascii=False)
form = ('<div class="arac"><form class="form hesap" id="hesap" novalidate>'
        '<div class="tam"><label for="h-urun">Ürün</label><select id="h-urun">' + secenek + '</select></div>'
        '<div><label for="h-dekar">Alan (dekar)</label><input id="h-dekar" type="number" inputmode="decimal" min="0" step="any" placeholder="ör. 50"></div>'
        '<div><label for="h-verim">Verim (kg/dekar)</label><input id="h-verim" type="number" inputmode="decimal" min="0" step="any" placeholder="kendi tarlanızın verimi"></div>'
        '<div><label for="h-fiyat">Satış fiyatı (TL/kg)</label><input id="h-fiyat" type="number" inputmode="decimal" min="0" step="any" placeholder="ör. 15"></div>'
        '<div class="tam"><p class="ara" id="h-fiyat-bag"></p></div>'
        '<div class="tam"><p><b>Girdi maliyetleri</b> (dekar başına; bilmediğinizi boş bırakın)</p></div>' + giderler +
        '<div class="secim tam"><label for="h-destek"><input id="h-destek" type="checkbox"> 2026 temel desteğini gelire ekle (dekar başına 367 TL × ürün katsayısı)</label></div>'
        '<div class="tam" id="h-sonuc" aria-live="polite"><p class="ara">Alan, verim ve fiyatı yazınca sonuç burada çıkar.</p></div>'
        '</form>'
        '<div class="govde" style="margin-top:var(--b6)">'
        '<p>Hesap şöyle yapılır: <b>gelir</b> = verim × satış fiyatı; <b>maliyet</b> = yazdığınız girdilerin toplamı. İkisinin farkı dekar başına net kârdır; alanla çarpılınca tarlanın toplamı çıkar. <b>Başabaş fiyat</b>, masrafı tam karşılayan kilo fiyatıdır: bunun altında satılan ürün zarar ettirir. <b>Başabaş verim</b> ise yazdığınız fiyatla masrafı karşılamak için gereken dekar başı verimdir.</p>'
        '<p>Güncel fiyatlar: <a href="/borsa/bugday.html">buğday</a> · <a href="/borsa/misir.html">mısır</a> · <a href="/borsa/pamuk.html">pamuk</a> · <a href="/borsa/arpa.html">arpa</a> · <a href="/borsa.html">soya ve bütün borsalar</a> · <a href="/borsa/limon.html">limon</a> · <a href="/borsa/portakal.html">portakal</a> · <a href="/borsa/mandalina.html">mandalina</a>. Satış fiyatı olarak eline geçecek fiyatı yazın; tüccara satışta müstahsil makbuzu kesintisi düşülür (<a href="/araclar/mustahsil-kesinti-hesaplama.html">kesinti hesaplama</a>).</p>'
        '<p>Temel destek yalnız ÇKS kaydı olan ve şartları sağlayan üreticiye ödenir; katsayılar buğday, arpa ve dane mısırda 1,3, soyada 1,5, kütlü pamukta 2,25\'tir. Narenciye için bu hesapta destek yoktur. Ayrıntı: <a href="/araclar/temel-destek-hesaplama.html">temel destek hesaplama</a>.</p>'
        '<p class="ara">Bu araç bilgi içindir; sonuç yazdığınız rakamlar kadar doğrudur. Hesap tarayıcınızda yapılır, girdiğiniz rakamlar hiçbir yere gönderilmez.</p>'
        '</div><p class="konu-bag">Diğer araçlar: <a href="/araclar/temel-destek-hesaplama.html">Temel destek hesaplama</a> · <a href="/araclar/mustahsil-kesinti-hesaplama.html">Müstahsil makbuzu kesinti hesaplama</a></p></div>')
betik = ('<script>(function(){var U=' + veri + ';'
         "var f=new Intl.NumberFormat('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});"
         "function $(i){return document.getElementById(i);}"
         "function s(el){var v=parseFloat(String(el.value).replace(',','.'));return isFinite(v)&&v>0?v:0;}"
         "function bag(){var u=U[$('h-urun').value];$('h-fiyat-bag').innerHTML='Güncel fiyat için: <a href=\"'+u.f+'\">'+u.a+' fiyatı bugün</a>';"
         "var d=$('h-destek');d.disabled=!u.k;if(!u.k)d.checked=false;}"
         "function h(){var u=U[$('h-urun').value],dk=s($('h-dekar')),v=s($('h-verim')),p=s($('h-fiyat')),o=$('h-sonuc');"
         "var m=0;Array.prototype.forEach.call(document.querySelectorAll('.gider'),function(e){m+=s(e);});"
         "if(!dk||!v||!p){o.innerHTML='<p class=\"ara\">Alan, verim ve fiyatı yazınca sonuç burada çıkar.</p>';return;}"
         "var g=v*p,ds=$('h-destek').checked&&u.k?367*u.k:0,n=g+ds-m;"
         "var bf=v?(m-ds)/v:0,bv=p?(m-ds)/p:0;"
         "function r(a,b,k){return '<tr><th scope=\"row\">'+a+'</th><td class=\"sayi\">'+(k?'<b>':'')+b+(k?'</b>':'')+'</td></tr>';}"
         "o.innerHTML='<table><tbody>'+r('Gelir (dekar başına)',f.format(g)+' TL')+(ds?r('Temel destek (dekar başına)',f.format(ds)+' TL'):'')"
         "+r('Maliyet (dekar başına)',f.format(m)+' TL')+r('Net kâr (dekar başına)',f.format(n)+' TL',1)"
         "+r('Net kâr ('+f.format(dk)+' dekar)',f.format(n*dk)+' TL',1)"
         "+(m?r('Başabaş satış fiyatı',(bf>0?f.format(bf):'0,00')+' TL/kg')+r('Başabaş verim',(bv>0?f.format(bv):'0,00')+' kg/dekar'):'')"
         "+'</tbody></table>'+(n<0?'<p><b>Bu rakamlarla zarar ediliyor.</b> Fiyatın başabaş fiyatın üstüne çıkması ya da maliyetin düşmesi gerekiyor.</p>':'');}"
         "$('h-urun').addEventListener('change',function(){bag();h();});"
         "Array.prototype.forEach.call(document.querySelectorAll('#hesap input'),function(e){e.addEventListener('input',h);e.addEventListener('change',h);});"
         "bag();})();</script>")
ciftler = [('Dönüm başı kâr nasıl hesaplanır?', 'Dekar başına verimi satış fiyatıyla çarpın, çıkan gelirden tohum, gübre, ilaç, mazot, sulama, işçilik, hasat ve kira gibi dekar başına girdileri düşün. Fark dekar başına net kârdır; alanla çarpınca tarlanın toplam kârı çıkar.'),
           ('Başabaş fiyat nedir?', 'Dekar başına toplam maliyetin dekar başına verime bölünmesiyle bulunan kilo fiyatıdır. Ürün bu fiyatın altında satılırsa masraf karşılanmaz.'),
           ('Temel destek hesaba katılmalı mı?', 'ÇKS kaydı olan ve şartları sağlayan üretici için 2026 temel desteği dekar başına 367 lira çarpı ürün katsayısıdır; buğday, arpa ve dane mısırda katsayı 1,3, soyada 1,5, kütlü pamukta 2,25. Destek kesin değilse hesabı desteksiz de yapın.'),
           ('Dönüm ile dekar aynı mı?', 'Evet. Bugün resmî ölçüde 1 dönüm 1 dekardır, yani 1.000 metrekare. 1 hektar 10 dekardır.')]
ldobj = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebPage', '@id': url, 'url': url, 'name': 'Dönüm başı maliyet ve kâr hesaplama', 'description': aciklama, 'inLanguage': 'tr-TR',
     'isPartOf': {'@id': SITE + '/#site'}, 'publisher': {'@id': SITE + '/#kurulus'}},
    {'@type': 'WebApplication', '@id': url + '#arac', 'name': 'Dönüm başı maliyet ve kâr hesaplayıcı', 'url': url, 'applicationCategory': 'FinanceApplication',
     'operatingSystem': 'Web', 'inLanguage': 'tr-TR', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'TRY'},
     'publisher': {'@id': SITE + '/#kurulus'}},
    {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'Ana sayfa', 'item': SITE + '/'},
        {'@type': 'ListItem', 'position': 2, 'name': 'Dönüm başı maliyet ve kâr hesaplama', 'item': url}]},
    faq(url, ciftler)]}
s = bas_degistir(sab, SITE + '/araclar/temel-destek-hesaplama.html', url, baslik, aciklama, ldobj)
s = kap_degistir(s, 'kat-yol', '<a href="/">Ana sayfa</a> · Araçlar · Dönüm başı maliyet')
s = kap_degistir(s, 'kat-baslik', 'Dönüm başı maliyet ve kâr hesaplama')
s = kap_degistir(s, 'kat-ozet', H.escape('Ürününüzü, alanınızı, veriminizi, satış fiyatını ve dekar başına girdilerinizi yazın: dekar başına ve tarlanın toplamında net kârı, başabaş fiyatı ve başabaş verimi görün.', False))
i = s.index('<div class="arac">')
j = s.index('\n  </div>\n</main>')
s = s[:i] + form + '<div class="borsa-kart" style="grid-column:1/-1">' + sss_html('donum-maliyet', ciftler) + '</div></div>' + s[j:]
# eski hesaplayıcının satır içi betiğini yenisiyle değiştir
eski_betikler = [b for b in re.findall(r'<script>.*?</script>', s, re.S) if 'h-dekar' in b]
if len(eski_betikler) != 1:
    raise SystemExit('hesaplayıcı betiği bulunamadı')
s = s.replace(eski_betikler[0], betik)
yaz(ARAC[1:], s)

for p, ad in [('araclar/temel-destek-hesaplama.html', 'Temel'), ('araclar/mustahsil-kesinti-hesaplama.html', 'Müstahsil')]:
    t = oku(p)
    t2 = re.sub(r'(<p class="konu-bag">Diğer araç)(?:lar)?(: .*?)</p>', lambda m: m.group(1) + 'lar' + m.group(2) + ' · <a href="' + ARAC + '">Dönüm başı maliyet ve kâr hesaplama</a></p>', t, count=1, flags=re.S)
    if t2 == t:
        raise SystemExit('araç bağlantısı eklenemedi: ' + p)
    yaz(p, t2)

# ---------------------------------------------------------------- 4. Site haritası ve llms.txt
sm = oku('sitemap.xml')
bugun = '2026-12-05'
yeni = [ARAC] + ['/hal/%s.html' % k for k, _ in SEHIRLER]
ek = ''.join('<url><loc>%s%s</loc><lastmod>%s</lastmod></url>\n' % (SITE, y, bugun) for y in yeni if (SITE + y + '<') not in sm)
sm = tekdegistir(sm, '</urlset>', ek + '</urlset>')
yaz('sitemap.xml', sm)

ll = oku('llms.txt')
ll = tekdegistir(ll, '\n## Ürün fiyatları\n',
                 '- [Dönüm başı maliyet ve kâr hesaplama](%s%s): Verim, satış fiyatı ve dekar başına girdilerle net kârı, başabaş fiyatı ve başabaş verimi hesaplayın; buğday, mısır, pamuk, soya ve narenciye.\n\n## Ürün fiyatları\n' % (SITE, ARAC))
ll = tekdegistir(ll, '\n## Diğer\n', ''.join(
    '- [%s hal fiyatları](%s/hal/%s.html): %s Büyükşehir Belediyesinin resmi günlük hal listesinden sebze ve meyve toptan fiyatları, tarih ve kaynağıyla.\n' % (ad, SITE, k, ad)
    for k, ad in SEHIRLER) + '\n## Diğer\n')
yaz('llms.txt', ll)
print('tamam:', ', '.join(yeni))
