#!/usr/bin/env python3
"""Dört ticaret borsasının günlük bültenini ay dosyalarında biriktirir (yayin/veri/borsa-arsivi/YYYY-AA.csv).

Kullanım: python3 -I yayin/araclar/borsa_arsivi.py yayin/veri/borsa-arsivi [--tarih 2026-12-22] [--gun 6]

Borsalar: Adana (günlük işlem PDF'i), Gaziantep, Mersin ve Polatlı (günlük bülten). AgroEngine'den taşındı
(22 Aralık 2026). Arşiv sitede yayımlanmaz; sayfalardaki kartları gunluk_fiyat.py yazar.

Kurallar:
- Değer bültende ne yazıyorsa odur. Bülten satış tutarını veriyorsa ortalama fiyat × miktar tutarla karşılaştırılır;
  tutarsa 'dogrulandi' ve sayı yazılır, tutmazsa 'dogrulanamadi' ve metin yazıldığı gibi kalır.
- İşlem olmayan ürün ya da gün satır olmaz; sıfır fiyat yazılmaz.
- Arşivde olmayan günler ile son iki gün okunur: bülten gün içinde tamamlanır, son hali kalır. Yeni okuma eskisinin
  beşte dördünden az satır verirse okuma bozuk sayılır, eskisi kalır.
- Okunamayan borsa öbürlerini durdurmaz; hiçbir borsa okunamazsa çıkış kodu 1'dir.
"""
import argparse
import csv
import datetime as dt
import io
import json
import os
import re
import sys
import urllib.error
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gunluk_fiyat as g  # noqa: E402

ALANLAR = ('tarih', 'borsa', 'bolum', 'urun', 'satis', 'en_dusuk', 'en_yuksek', 'ortalama', 'fiyat_birimi', 'miktar',
           'miktar_birimi', 'satis_tutari', 'dogrulama', 'kaynak')
GTB_GUNLUK = 'https://www.gtb.org.tr/gunluk-bulten?tarih=%s'
_SAYI = r'\d{1,3}(?:[.,]\d{3})*(?:,\d+)?'
_DEGER = re.compile(r'^%s(?:\s*[–-]\s*%s)?$' % (_SAYI, _SAYI))
_ISLEM_YOK = 'İşlem gerçekleşmemiştir'


def satir(tarih, borsa, urun, satis, az, cok, ort, miktar, birim, tutar, kaynak):
    """Tutarı olan bülten satırı → arşiv satırı (sayılar nokta ondalıkla); fiyatı sıfır yazılmış satır için None."""
    if not (g.sayi_tr(ort) or g.sayi_binlik(ort)):
        return None
    birim = (birim or '').strip().upper().rstrip('.')
    oku = g.fiyat_okumasi(ort, miktar, tutar)

    def yaz(v):
        s = oku(v) if oku else None
        return str(v).strip() if s is None else str(s)
    m, t = g.sayi_tr(miktar), g.sayi_tr(tutar)
    return dict(tarih=tarih, borsa=borsa, bolum='', urun=urun, satis=satis, en_dusuk=yaz(az), en_yuksek=yaz(cok), ortalama=yaz(ort),
                fiyat_birimi='TL/' + birim, miktar=miktar if m is None else str(m), miktar_birimi=birim,
                satis_tutari=tutar if t is None else str(t), dogrulama='dogrulandi' if oku else 'dogrulanamadi', kaynak=kaynak)


def adana_kayitlari(metin, kaynak):
    """Adana günlük işlem fiyatları PDF metni (sütunları koruyan düzen) → satırlar.
    Satır biçimleri: "Ad  değer  değer", yalnız "değer  değer" (ad önceki ya da sonraki satırlara bölünmüş) ya da ad parçası.
    Tarih başlıktan okunur ("21 ARALIK 2026 – GÜNLÜK İŞLEM FİYATLARI"); yoksa satır üretilmez."""
    m = re.search(r'(\d{1,2})\s+([A-ZÇĞİÖŞÜ]+)\s+(20\d\d)\s*[–-]\s*GÜNLÜK', metin)
    ay = m and m.group(2).replace('I', 'ı').replace('İ', 'i').lower()
    if not m or ay not in g.AYLAR:
        return []
    tarih = '%s-%02d-%02d' % (m.group(3), g.AYLAR.index(ay) + 1, int(m.group(1)))
    satirlar, bekleyen, acik, bolum = [], [], None, 'Serbest piyasa'
    for ham in metin.splitlines():
        hucre = [h.strip() for h in re.split(r'\s{2,}', ham.strip()) if h.strip()]
        if not hucre or hucre[0].startswith('Ürün Adı') or 'GÜNLÜK İŞLEM' in ham:
            continue
        if len(hucre) == 1 and 'FİYAT' in hucre[0] and hucre[0].upper() == hucre[0]:
            bolum, acik, bekleyen = hucre[0], None, []  # ör. "2026 TMO BUĞDAY ALIM FİYATLARI"
            continue
        deger = [h for h in hucre if _DEGER.match(h) or h == _ISLEM_YOK]
        ad = ' '.join(h for h in hucre if h not in deger)
        if len(deger) == 2:
            acik = dict(ad=' '.join([*bekleyen, ad]).strip(), az=deger[0], cok=deger[1], bolum=bolum)
            satirlar.append(acik)
            bekleyen = []
            if ad and acik['ad'].count('(') <= acik['ad'].count(')'):  # ad aynı satırda ve parantezi kapalıysa satır tamamdır
                acik = None
        elif ad:
            if acik and (acik['ad'].count('(') > acik['ad'].count(')') or ad.startswith('(')):
                acik['ad'] = ('%s %s' % (acik['ad'], ad)).strip()
            else:
                acik = None
                bekleyen.append(ad)
    return [dict(tarih=tarih, borsa='Adana', bolum=r['bolum'], urun=r['ad'], satis='', en_dusuk=r['az'], en_yuksek=r['cok'],
                 ortalama='', fiyat_birimi='TL (belgede ölçü birimi yazmıyor)', miktar='', miktar_birimi='', satis_tutari='',
                 dogrulama='yazildigi_gibi', kaynak=kaynak)
            for r in satirlar if r['ad'] and _ISLEM_YOK not in (r['az'], r['cok'])]


def gaziantep_kayitlari(s, kaynak):
    """Tarih sayfa başlığından ("21.12.2026 - Günlük Bülten"): bülteni olmayan güne site son bülteni gösterir."""
    m = re.search(r'(\d{2})\.(\d{2})\.(20\d\d)\s*-\s*Günlük Bülten', s)
    if not m:
        return []
    out = []
    for r in g.hucreler(s):
        h = [re.sub(r'\s+', ' ', x).strip() for x in r]
        if len(h) >= 8 and h[0] and _DEGER.match(h[3]):
            out.append(satir('-'.join(reversed(m.groups())), 'Gaziantep', h[0], h[7], h[1], h[2], h[3], h[4], h[5], h[6], kaynak))
    return [r for r in out if r]


def polatli_kayitlari(veri, tarih, kaynak):
    """Fiyatı 0 olan satır grup toplamıdır, alınmaz."""
    out = [satir(tarih, 'Polatlı', r['UrunAdi'].strip(), str(r.get('Satis') or '').strip(), r['MinFiyat'], r['MaxFiyat'],
                 r['OrtFiyat'], r['Miktar'], r.get('Birimi'), r['IslTut'], kaynak)
           for r in (veri or {}).get('Bulten') or [] if r.get('UrunAdi')]
    return [r for r in out if r]


def sutunlu_metin(sayfa, bosluk=7.0):
    """PDF sayfası → satır satır metin; aynı satırda aralığı `bosluk` puandan geniş sözcükler iki boşlukla ayrılır (hücre sınırı)."""
    satirlar = []
    for w in sorted(sayfa.extract_words(), key=lambda w: (w['top'], w['x0'])):
        if satirlar and abs(satirlar[-1][0]['top'] - w['top']) <= 3:
            satirlar[-1].append(w)
        else:
            satirlar.append([w])
    out = []
    for r in satirlar:
        r.sort(key=lambda w: w['x0'])
        out.append(r[0]['text'] + ''.join(('  ' if b['x0'] - a['x1'] > bosluk else ' ') + b['text'] for a, b in zip(r, r[1:])))
    return '\n'.join(out)


def oku_adana(d):
    url = 'https://adanatb.org.tr/wp-content/uploads/%d/%02d/%s.pdf' % (d.year, d.month, d.strftime('%d%m%Y'))
    try:
        b = g.al(url, ikili=True)
    except urllib.error.HTTPError as e:
        if e.code == 404:  # o gün bülten yok
            return []
        raise
    import pdfplumber
    return adana_kayitlari('\n'.join(sutunlu_metin(p) for p in pdfplumber.open(io.BytesIO(b)).pages), url)


def oku_gaziantep(d):
    url = GTB_GUNLUK % d.strftime('%d.%m.%Y')
    return gaziantep_kayitlari(g.al(url), url)


def oku_mersin(d):
    url = g.MTB_GUNLUK % d.strftime('%d-%m-%Y')
    out = [satir(d.isoformat(), 'Mersin', k['urun'], k['satis'], k['az'], k['cok'], k['ort'], k['miktar'], k['birim'], k['tutar'], url)
           for k in g.mersin_gunluk_kayitlari(g.al(url, {}), d.isoformat())]
    return [r for r in out if r]


def oku_polatli(d):
    url = g.PTB_GUNLUK % d.strftime('%d.%m.%Y')
    return polatli_kayitlari(json.loads(g.al(url)), d.isoformat(), url)


OKUYUCULAR = {'Adana': oku_adana, 'Gaziantep': oku_gaziantep, 'Mersin': oku_mersin, 'Polatlı': oku_polatli}


def yukle(kok):
    out = {}
    for ad in sorted(os.listdir(kok)) if os.path.isdir(kok) else []:
        if re.match(r'^\d{4}-\d{2}\.csv$', ad):
            with open(os.path.join(kok, ad), encoding='utf-8', newline='') as f:
                for r in csv.DictReader(f):
                    out.setdefault((r['tarih'], r['borsa']), []).append(r)
    return out


def kaydet(kok, arsiv, aylar):
    os.makedirs(kok, exist_ok=True)
    for ay in sorted(aylar):
        with open(os.path.join(kok, ay + '.csv'), 'w', encoding='utf-8', newline='') as f:
            w = csv.DictWriter(f, ALANLAR, lineterminator='\n')
            w.writeheader()
            for k in sorted(k for k in arsiv if k[0].startswith(ay)):
                w.writerows(arsiv[k])


def borsa_oku(borsa, oku, arsiv, son_gun, gun):
    """Bir borsanın okunacak günleri → ({(tarih, borsa): satırlar}, sonuç). Arşivde bülteni olan eski gün yeniden istenmez."""
    yeniler, s = {}, dict(okunan=0, yeni=0, bulten_yok=0, hata='')
    for n in range(gun):
        d = son_gun - dt.timedelta(days=n)
        k = (d.isoformat(), borsa)
        if k in arsiv and n > 1:
            continue
        try:
            yeni = [r for r in oku(d) if r['tarih'] == k[0]]
        except Exception as e:  # noqa: BLE001 — bir günün hatası öbür günleri durdurmaz, sonuçta yazılır
            s['hata'] = '%s: %s' % (k[0], str(e)[:120])
            continue
        s['okunan'] += 1
        eski = arsiv.get(k, [])
        if not yeni:
            s['bulten_yok'] += 1
        elif len(yeni) < 0.8 * len(eski):  # borsa birkaç satırı düzeltebilir; beşte birden çoğu eksikse okuma bozuktur
            s['hata'] = '%s: yeni okuma %d satır, arşivde %d; eskisi kalır' % (k[0], len(yeni), len(eski))
        elif yeni != eski:
            yeniler[k] = yeni
            s['yeni'] += len(yeni) - len(eski)
    return yeniler, s


def topla(arsiv, son_gun, gun, okuyucular=None):
    """(değişen aylar, borsa başına sonuç). Borsalar yan yana okunur; aynı borsaya saniyede en çok 1 istek gider (g.al)."""
    okuyucular = okuyucular or OKUYUCULAR
    with ThreadPoolExecutor(len(okuyucular)) as havuz:
        isler = {b: havuz.submit(borsa_oku, b, oku, arsiv, son_gun, gun) for b, oku in okuyucular.items()}
    aylar, sonuc = set(), {}
    for b, i in isler.items():
        yeniler, sonuc[b] = i.result()
        arsiv.update(yeniler)
        aylar |= {k[0][:7] for k in yeniler}
    return aylar, sonuc


def main():
    p = argparse.ArgumentParser()
    p.add_argument('kok')
    p.add_argument('--tarih', default=dt.datetime.now(dt.timezone(dt.timedelta(hours=3))).date().isoformat())
    p.add_argument('--gun', type=int, default=6)
    a = p.parse_args()
    arsiv = yukle(a.kok)
    aylar, sonuc = topla(arsiv, dt.date.fromisoformat(a.tarih), a.gun)
    kaydet(a.kok, arsiv, aylar)
    for borsa, s in sonuc.items():
        print('borsa arşivi', borsa, json.dumps(s, ensure_ascii=False))
    return 0 if any(s['okunan'] for s in sonuc.values()) else 1


if __name__ == '__main__':
    sys.exit(main())
