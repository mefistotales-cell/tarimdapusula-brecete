#!/usr/bin/env python3
"""Ürün fiyat sayfalarını sitedeki en güncel resmi verilerle yeniler (yerinde).
Kullanım: python3 -I fiyat_guncelle.py <site-klasoru> <mersin-hal.json>
- borsa/{misir,bugday,pamuk,arpa}.html: tablo ve özet, borsa.html'deki son bülten tablolarından
- borsa/{limon,mandalina,portakal,greyfurt}.html: tablo ve özet, Mersin Büyükşehir hal bülteninden
- haber/hal.json: Mersin hal narenciye verisi
"""
import html as H
import json
import os
import re
import sys

kok, hal_dosya = sys.argv[1], sys.argv[2]
AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']


def oku(p):
    return open(os.path.join(kok, p), encoding='utf-8').read()


def yaz(p, s):
    open(os.path.join(kok, p), 'w', encoding='utf-8').write(s)


def metin(s):
    return H.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s))).strip()


def tarih_yaz(iso):
    y, a, g = iso.split('-')
    return '%d %s %s' % (int(g), AYLAR[int(a) - 1], y)


def tarih_iso(s):
    m = re.search(r'(\d{1,2}) (%s) (\d{4})' % '|'.join(AYLAR), s)
    return '%s-%02d-%02d' % (m.group(3), AYLAR.index(m.group(2)) + 1, int(m.group(1))) if m else None


def sayilar(v):
    """'27,00–28,00' gibi aralıkları da sayılara çevirir."""
    out = []
    for p in re.findall(r'\d+(?:\.\d{3})*(?:,\d+)?', v or ''):
        try:
            out.append(float(p.replace('.', '').replace(',', '.')))
        except ValueError:
            pass
    return [x for x in out if x > 0]


def tl(n):
    return ('%.2f' % n).replace('.', ',')


def tabloyu_degistir(s, baslik_parca, yeni_tbody, yeni_thead=None):
    """h2'si baslik_parca içeren ilk kartın tablosunu değiştirir."""
    i = s.index(baslik_parca)
    t1 = s.index('<table>', i)
    t2 = s.index('</table>', t1) + len('</table>')
    tablo = s[t1:t2]
    thead = yeni_thead or re.search(r'<thead>.*?</thead>', tablo, re.S).group(0)
    return s[:t1] + '<table>' + thead + '<tbody>' + yeni_tbody + '</tbody></table>' + s[t2:]


def ozet_degistir(s, yeni):
    s = re.sub(r'(id="kat-ozet">).*?(</p>)', lambda m: m.group(1) + H.escape(yeni, False) + m.group(2), s, count=1, flags=re.S)
    # head açıklamaları da aynı cümleyle başlıyordu: yalnız açıklama meta etiketleri
    kisa = yeni if len(yeni) <= 160 else yeni[:157].rsplit(' ', 1)[0] + '…'
    for ad in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
        s = re.sub(r'(<meta %s content=")[^"]*' % ad, lambda m: m.group(1) + H.escape(kisa), s, count=1)
    return s


def ld_tarih(s, iso):
    return re.sub(r'"dateModified":"[^"]*"', '"dateModified":"%s"' % iso, s)


# ------------------------------------------------------------ Borsa ürünleri
b = oku('borsa.html')
govde = b[b.index('id="kat-liste"'):b.index('</main>')]
kayitlar = []  # (borsa kısa ad, tarih metni, kaynak url, urun, enAz, enCok, ort)
borsa = None
tarih_m = None
olaylar = list(re.finditer(r'<h2>(.*?)</h2>|<h3>(.*?)</h3>|<p class="ara">(.*?)</p>|<table>(.*?)</table>', govde, re.S))
for k, m in enumerate(olaylar):
    if m.group(1) is not None or m.group(2) is not None:
        borsa = metin(m.group(1) or m.group(2))
    elif m.group(3) is not None:
        tarih_m = metin(m.group(3))
    else:
        if not borsa or 'Borsası' not in borsa:
            continue
        sonra = govde[m.end():m.end() + 600]
        url = re.search(r'<p class="borsa-kaynak">.*?href="([^"]*)"', sonra, re.S).group(1)
        for tr in re.findall(r'<tr><td>(.*?)</td><td class="sayi">(.*?)</td><td class="sayi">(.*?)</td>(?:<td class="sayi">(.*?)</td>)?</tr>', m.group(4), re.S):
            kayitlar.append((borsa.replace(' Ticaret Borsası', ''), tarih_m, url, metin(tr[0]), metin(tr[1]), metin(tr[2]), metin(tr[3] or '')))

URUNLER = {
    'soya': dict(ad='Soya fasulyesi', re=r'\bsoya(?: fasulyesi)?\b', haric=r'yağ|küsp|kspe|unu|kabu|lesitin|full.?fat'),
    'misir': dict(ad='Mısır', re=r'mısır', haric=r'nişasta|gluten|kırık|yağ'),
    'bugday': dict(ad='Buğday', re=r'buğday', haric=r'kepe|aşur|paket|irmik|un\b|natürel|döğme|\(kara\)'),
    'arpa': dict(ad='Arpa', re=r'\barpa\b', haric=r'\bdeğil\b'),
    'pamuk': dict(ad='Pamuk', re=r'pamuk|çiğit|roll', haric=r'yağ|küspe|kspe',
                  gruplar=[('kütlü pamuk', r'kütlü'), ('pamuk lifi', r'^(?!.*çiğit)(?=.*(roll|lif))'), ('çiğit', r'çiğit')]),
}
son_tarihler = []
for kimlik, u in URUNLER.items():
    p = 'borsa/%s.html' % kimlik
    s = oku(p)
    satir = [r for r in kayitlar if re.search(u['re'], r[3], re.I) and not re.search(u['haric'], r[3], re.I)]
    if not satir:
        print('veri yok:', kimlik)
        continue
    ort_var = any(r[6] and r[6] != '–' for r in satir)
    thead = ('<thead><tr><th scope="col">Borsa</th><th scope="col">Ürün</th><th scope="col" class="sayi">En düşük</th><th scope="col" class="sayi">En yüksek</th>' +
             ('<th scope="col" class="sayi">Ortalama</th>' if ort_var else '') + '</tr></thead>')
    tbody = ''.join(
        '<tr><td><a href="%s" target="_blank" rel="noopener nofollow">%s</a><br><span class="ara">%s</span></td><td>%s</td><td class="sayi">%s</td><td class="sayi">%s</td>%s</tr>' % (
            H.escape(r[2]), H.escape(r[0], False), H.escape(r[1], False), H.escape(r[3], False), H.escape(r[4] or '–', False), H.escape(r[5] or '–', False),
            ('<td class="sayi"><b>%s</b></td>' % H.escape(r[6] or '–', False)) if ort_var else '') for r in satir)
    s = tabloyu_degistir(s, '%s borsa fiyatları (TL/kg)' % ('Mısır' if kimlik == 'misir' else u['ad'] if kimlik != 'pamuk' else 'Pamuk'), tbody, thead)
    # özet cümlesi
    gruplar = u.get('gruplar', [(u['ad'].lower().replace('i̇', 'i'), r'.')])
    parcalar = []
    for g_ad, g_re in gruplar:
        d = [x for r in satir if re.search(g_re, r[3], re.I) for x in sayilar(r[4]) + sayilar(r[5])]
        if d:
            parcalar.append('%s kilosu %s' % (g_ad, (tl(min(d)) + ' lira') if min(d) == max(d) else '%s ile %s lira arasında' % (tl(min(d)), tl(max(d)))))
    borsalar = []
    for r in satir:
        if r[0] not in borsalar:
            borsalar.append(r[0])
    tarihler = sorted(filter(None, (tarih_iso(r[1]) for r in satir)))
    son = tarihler[-1]
    son_tarihler.append(son)
    tek = len(borsalar) == 1
    ozet = ('%s itibarıyla %s%s%s. Fiyat, ürünün sınıfına ve borsasına göre değişir; aşağıdaki tabloda her satırın en düşük, en yüksek ve varsa ortalama fiyatı, bültenin tarihi ve kaynağı var.' % (
        tarih_yaz(son), ', '.join(borsalar), " Ticaret Borsası'nda " if tek else ' ticaret borsalarında ',
        ', '.join(parcalar) if parcalar else u['ad'].lower() + ' son bültenlerde işlem görmedi'))
    s = ozet_degistir(s, ozet)
    s = ld_tarih(s, son)
    s = re.sub(r'(Borsa güncelleme: )[^<]*', lambda m: m.group(1) + tarih_yaz(son), s)
    # buğday SSS'inin ilk cevabı (aralık) güncellensin
    if kimlik == 'bugday':
        d = [x for r in satir for x in sayilar(r[4]) + sayilar(r[5])]
        s = re.sub(r'(<h3>Bugün buğdayın kilosu en düşük ve en yüksek kaç lira\?</h3><p>).*?(</p>)',
                   lambda m: m.group(1) + '%s tarihine kadarki son bültenlere göre yukarıdaki borsalarda buğday kilosu %s ile %s lira arasında. Fark, ürünün sınıfından ve borsasından gelir; her satırın kendi bülten tarihi tabloda yazılı.' % (tarih_yaz(son), tl(min(d)), tl(max(d))) + m.group(2), s, count=1, flags=re.S)
        s = re.sub(r'Örneğin kilosu [\d,]+ lira olan buğdayın tonu [\d.]+ lira eder\.',
                   'Örneğin kilosu %s lira olan buğdayın tonu %s lira eder.' % (tl(min(d)), '{:,.0f}'.format(min(d) * 1000).replace(',', '.')), s)
    yaz(p, s)
    print('güncellendi:', p, son, len(satir), 'satır')

# ------------------------------------------------------------ Narenciye (Mersin hal)
hal = json.load(open(hal_dosya, encoding='utf-8'))
TUR = {'GELENEKSEL(KONVANSİYONEL)': 'Geleneksel', 'İYİ TARIM': 'İyi tarım', 'ORGANİK': 'Organik'}


def baslik(s):
    return ' '.join(w[:1] + w[1:].replace('I', 'ı').replace('İ', 'i').lower() for w in s.split())


hal_tarih = hal['guncelleme']
for kimlik, ad in [('limon', 'LİMON'), ('mandalina', 'MANDALİNA'), ('portakal', 'PORTAKAL'), ('greyfurt', 'GREYFURT')]:
    p = 'borsa/%s.html' % kimlik
    s = oku(p)
    satir = [r for r in hal['satirlar'] if r['urun'].startswith(ad)]
    if not satir:
        print('hal verisi yok:', kimlik)
        continue
    sira = {'MERKEZ': 0, 'TARSUS': 1, 'ERDEMLİ': 2}
    satir.sort(key=lambda r: (sira.get(r['sube'], 9), r['cins'], r['tur']))
    tbody = ''.join('<tr><td>%s</td><td>%s</td><td>%s</td><td class="sayi">%s</td><td class="sayi">%s</td><td class="sayi"><b>%s</b></td></tr>' % (
        baslik(r['sube']), baslik(r['cins']), TUR.get(r['tur'], baslik(r['tur'])), tl(r['enAz']), tl(r['enCok']), tl(r['ort']) if r['ort'] is not None else '–') for r in satir)
    urun_ad = metin(re.search(r'<h2>(\w+) hal fiyatları \(TL/kg\)</h2>', s).group(1))
    s = tabloyu_degistir(s, '%s hal fiyatları (TL/kg)' % urun_ad, tbody)
    s = re.sub(r'(Mersin Büyükşehir Belediyesi hal fiyatları</a>, )\d{1,2} \w+ \d{4}', lambda m: m.group(1) + tarih_yaz(hal_tarih), s, count=1)
    subeler = []
    for r in satir:
        if r['sube'] not in subeler:
            subeler.append(r['sube'])
    parca = []
    for sb in subeler:
        o = [r['ort'] for r in satir if r['sube'] == sb and r['ort'] is not None]
        if o:
            parca.append('%s halinde %s' % (baslik(sb), (tl(min(o)) + ' lira') if min(o) == max(o) else '%s ile %s lira arasında' % (tl(min(o)), tl(max(o)))))
    ek = {'limon': 'limonun', 'mandalina': 'mandalinanın', 'portakal': 'portakalın', 'greyfurt': 'greyfurtun'}[kimlik]
    ozet = ('%s tarihli Mersin Büyükşehir Belediyesi hal bültenine göre %s kilosu ortalama %s işlem gördü. Fiyatlar haldeki toptan satış fiyatlarıdır, market fiyatı değildir; cinse ve kaliteye göre değişir.' % (
        tarih_yaz(hal_tarih), ek, ', '.join(parca)))
    s = ozet_degistir(s, ozet)
    s = ld_tarih(s, hal_tarih)
    s = re.sub(r'(Hal güncelleme: |Borsa güncelleme: )[^<]*', lambda m: m.group(1) + tarih_yaz(hal_tarih), s)
    yaz(p, s)
    print('güncellendi:', p, hal_tarih, len(satir), 'satır')

json.dump(hal, open(os.path.join(kok, 'haber/hal.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
