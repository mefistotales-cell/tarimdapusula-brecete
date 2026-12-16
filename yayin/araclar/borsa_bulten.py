#!/usr/bin/env python3
"""Borsa sayfasının başındaki karşılaştırma bülteni.

Kaynak tek: haber/icerik.json içindeki borsa.borsalar. Her hücre o borsanın kendi
bülteninden, kendi ürün adıyla ve kendi tarihiyle gelir; hesaplanmış ya da tahmini
değer yazılmaz. Bir borsada o ürün yoksa hücre boş kalır.

Kullanım: python3 -I yayin/araclar/borsa_bulten.py yayin/site
"""
import html as H
import json
import re
import sys

BAS, SON = '<!-- borsa-bulten -->', '<!-- /borsa-bulten -->'

SUTUNLAR = [('Adana Ticaret Borsası', 'Adana', 'adana'), ('Mersin Ticaret Borsası', 'Mersin', 'mersin'),
            ('Konya Ticaret Borsası', 'Konya', 'konya'), ('Gaziantep Ticaret Borsası', 'Gaziantep', 'gaziantep'),
            ('Polatlı Ticaret Borsası', 'Polatlı', 'polatli'), ('Kızıltepe Ticaret Borsası', 'Kızıltepe', 'kiziltepe')]

# Ürün grubu -> {borsa kısa adı: ürün adının başı}. Eşleşme ürün adının başıyla yapılır.
SATIRLAR = [
    ('Ekmeklik buğday', {'Adana': 'Buğday (2. sınıf', 'Mersin': 'Buğday (Doğu malları)', 'Konya': 'Kırmızı Sert Buğday (2.Derece)',
                         'Gaziantep': 'Ekmeklik buğday (2. grup)', 'Polatlı': 'Kırmızı Sert Buğday (2.Derece)', 'Kızıltepe': 'Buğday (HTS)'}),
    ('Durum (makarnalık) buğday', {'Konya': 'Durum Buğdayı (1.Derece)', 'Gaziantep': 'Sert buğday (Güneydoğu - 1. grup)'}),
    ('Arpa', {'Konya': 'Beyaz Arpa (1.Grup)', 'Gaziantep': 'Beyaz arpa (İç Anadolu)', 'Polatlı': 'Beyaz Arpa (1.Grup)'}),
    ('Mısır', {'Adana': 'Mısır (1. sınıf TÜRİB', 'Konya': 'Standart Dışı Mısır', 'Gaziantep': 'Mısır (1. grup - naturel)',
               'Polatlı': 'Standart Dışı Mısır', 'Kızıltepe': 'Mısır (HTS)'}),
    ('Soya fasulyesi', {'Adana': 'Soya Fasulyesi', 'Kızıltepe': 'Soya fasulyesi (HTS)'}),
    ('Ayçiçeği', {'Adana': 'Ayçiçeği'}),
    ('Kütlü pamuk', {'Adana': 'Kütlü Pamuk'}),
    ('Kırmızı mercimek', {'Mersin': 'Kırmızı mercimek', 'Gaziantep': 'Kırmızı kabuklu mercimek'}),
    ('Nohut', {'Mersin': 'Nohut'}),
]

AY = {'Ocak': 'Oca', 'Şubat': 'Şub', 'Mart': 'Mar', 'Nisan': 'Nis', 'Mayıs': 'May', 'Haziran': 'Haz', 'Temmuz': 'Tem',
      'Ağustos': 'Ağu', 'Eylül': 'Eyl', 'Ekim': 'Eki', 'Kasım': 'Kas', 'Aralık': 'Ara'}

CSS = ('<style>.bb{margin:0 0 1.6rem;border:1px solid var(--cizgi);border-top:4px solid var(--kiremit);background:var(--kagit-2);padding:1rem 1.1rem .8rem}'
       '.bb h2{margin:0;font:700 1.15rem var(--f-arayuz)}.bb .bb-alt{margin:.25rem 0 .8rem;font-size:.9rem}'
       '.bb-kay{overflow-x:auto;-webkit-overflow-scrolling:touch}.bb table{border-collapse:collapse;width:100%;min-width:720px;font-variant-numeric:tabular-nums}'
       '.bb th,.bb td{padding:.45rem .5rem;border-bottom:1px solid var(--cizgi);vertical-align:top;text-align:right}'
       '.bb thead th{font:700 .8rem var(--f-arayuz);white-space:nowrap}.bb thead th a{color:inherit}.bb thead small{display:block;font-weight:400;opacity:.75}'
       '.bb tbody th{text-align:left;font:700 .9rem var(--f-arayuz);position:sticky;left:0;background:var(--kagit-2);min-width:8.5rem}'
       '.bb td b{font-size:1rem;white-space:nowrap}.bb td small{display:block;font-size:.72rem;line-height:1.25;opacity:.75;max-width:11rem;margin-left:auto}'
       '.bb td.bos{color:var(--cizgi)}.bb .bb-not{margin:.7rem 0 0;font-size:.82rem}.bb-ipucu{display:none;font:600 .8rem var(--f-arayuz);margin:0 0 .4rem}'
       '@media(max-width:700px){.bb{padding:.8rem .7rem}.bb table{min-width:640px}.bb th,.bb td{padding:.4rem .35rem}.bb tbody th{min-width:6.2rem;font-size:.82rem}'
       '.bb td b{font-size:.92rem}.bb td small{font-size:.66rem;max-width:8rem}.bb-ipucu{display:block}}</style>')


def kisa_tarih(t):
    m = re.search(r'(\d{1,2}) (\w+) (\d{4})', t or '')
    return '%s %s' % (m.group(1), AY.get(m.group(2), m.group(2))) if m else ''


def deger(s):
    a, c, o = s.get('enAz', ''), s.get('enCok', ''), s.get('ort')
    if a == 'İşlem yok':
        return None
    a, c = a.split('–')[0], c.split('–')[-1]
    if o and o not in ('–', '-'):
        return o
    return a if a == c else '%s–%s' % (a, c)


def sayi(v):
    """Borsa ondalığını iki haneye indirir (20,9280 -> 20,93); aralıklar korunur."""
    def f(x):
        try:
            return ('%.2f' % float(x.replace('.', '').replace(',', '.'))).replace('.', ',')
        except ValueError:
            return x
    return '–'.join(f(x) for x in v.split('–'))


def uret(ic):
    bor = {b['ad']: b for b in ic['borsa']['borsalar']}
    sut = [(ad, k, id_) for ad, k, id_ in SUTUNLAR if ad in bor]
    bas = ''.join('<th scope="col"><a href="#%s">%s</a><small>%s</small></th>' % (id_, k, kisa_tarih(bor[ad]['tarih'])) for ad, k, id_ in sut)
    govde = []
    for grup, es in SATIRLAR:
        hucre, dolu = [], 0
        for ad, k, _ in sut:
            hedef = es.get(k)
            s = next((x for x in bor[ad].get('satirlar', []) if hedef and x['urun'].startswith(hedef)), None)
            v = deger(s) if s else None
            if s and v:
                dolu += 1
                hucre.append('<td><b>%s</b><small>%s</small></td>' % (sayi(v), H.escape(s['urun'], False)))
            elif s:
                hucre.append('<td><span>İşlem yok</span><small>%s</small></td>' % H.escape(s['urun'], False))
            else:
                hucre.append('<td class="bos" aria-label="veri yok">·</td>')
        if dolu:
            govde.append('<tr><th scope="row">%s</th>%s</tr>' % (grup, ''.join(hucre)))
    return (BAS + CSS + '<section class="bb" aria-labelledby="bb-baslik"><h2 id="bb-baslik">Borsa bülteni: aynı ürün, altı borsa</h2>'
            '<p class="ara bb-alt">TL/kg · Her sütun borsanın son yayımlanan bülteninden, başlıktaki tarihle. Ortalaması verilen kalemlerde ortalama, '
            'verilmeyenlerde en düşük–en yüksek aralığı yazılır.</p>'
            '<p class="bb-ipucu">Tabloyu yana kaydırın →</p><div class="bb-kay" tabindex="0" role="region" aria-label="Borsa karşılaştırma tablosu"><table><thead><tr><th scope="col" style="text-align:left">Ürün</th>'
            + bas + '</tr></thead><tbody>' + ''.join(govde) + '</tbody></table></div>'
            '<p class="bb-not">Sınıf, kalite ve teslim şekli borsadan borsaya değişir; hücredeki küçük yazı borsanın kendi ürün adıdır. '
            'Ayrıntı ve kaynak bağlantıları aşağıdaki kartlarda.</p></section>' + SON)


def main():
    kok = sys.argv[1]
    ic = json.load(open(kok + '/haber/icerik.json', encoding='utf-8'))
    p = kok + '/borsa.html'
    s = open(p, encoding='utf-8').read()
    blok = uret(ic)
    if BAS in s:
        s = s[:s.index(BAS)] + blok + s[s.index(SON) + len(SON):]
    else:
        i = s.index('<p class="hal-git">')
        s = s[:i] + blok + s[i:]
    open(p, 'w', encoding='utf-8').write(s)
    print('borsa bülteni yazıldı')


if __name__ == '__main__':
    main()
