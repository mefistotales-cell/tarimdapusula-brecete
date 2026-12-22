#!/usr/bin/env python3
"""Günlük hal ve borsa fiyatlarını resmî kaynaklardan çekip siteye işler (yerinde).

Kullanım:  python3 -I yayin/araclar/gunluk_fiyat.py yayin/site [--tarih 2026-12-14] [--kuru]
Sonra:     python3 -I yayin/araclar/fiyat_guncelle.py yayin/site yayin/site/haber/hal.json

Kaynaklar (robots.txt izinli, saniyede en çok 1 istek):
- Mersin Büyükşehir hal listesi (POST /hal-fiyatlari-day, MEYVE=3 ve SEBZE=4), kartta yalnız Merkez Hal şubesi
- Adana Büyükşehir günlük rayiç bülteni (/tr/hal-fiyat-listesi içindeki en yeni /tr/hal-detay/<no>)
- Antalya Büyükşehir günlük fiyat PDF'i (bağlantı sayfada betikle yüklenir; Playwright ile bulunur)
- İzmir Büyükşehir açık veri servisi, sebze-meyve hali günlük bülteni (openapi.izmir.bel.tr, JSON)
- Adana Ticaret Borsası günlük işlem PDF'i (/wp-content/uploads/YYYY/MM/DDMMYYYY.pdf)
- Mersin Ticaret Borsası Mersin teslimi fiyatlar
- Mersin Ticaret Borsası günlük bülteni (POST /SecilenTarih/GG-AA-YYYY; karttakinden yeniyse, kendi tarihiyle)
- Gaziantep Ticaret Borsası salon satış fiyatları
- Konya ve Polatlı: TR Hububat Bülteni (polatliborsa.org.tr; bülten karttakinden yeniyse, kendi tarihiyle)
- Polatlı Ticaret Borsası günlük bülteni (bulten.polatliborsa.org.tr/BultenGunluk.ashx, JSON)
- Kızıltepe Ticaret Borsası "Online İşlem Fiyatları" kutusu (Playwright; sayfa yönlendirmesi beklenir)
Kural: o günün listesi yoksa ya da okunamazsa o kaynağın eski verisi tarihiyle kalır; tahmini fiyat yazılmaz.
Sayfaların üstündeki "Son güncelleme" ve sayfa adındaki tarih her yazımda o günün tarih ve saatiyle yenilenir.
Et ve Süt Kurumu ile Ulusal Süt Konseyi kartları (aylık/seyrek değişen listeler) bu betiğe dahil değildir.
"""
import argparse
import datetime as dt
import html as H
import json
import re
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request
from decimal import Decimal

UA = 'Mozilla/5.0 (compatible; CukurovaDefteri)'
AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
_son = {}  # site → son isteğin zamanı


def al(url, veri=None, ikili=False):
    """Aynı siteye saniyede en çok 1 istek. veri verilirse POST ({} = gövdesiz POST)."""
    site = urllib.parse.urlsplit(url).netloc
    bekle = 1.0 - (time.time() - _son.get(site, 0.0))
    if bekle > 0:
        time.sleep(bekle)
    istek = urllib.request.Request(url, data=urllib.parse.urlencode(veri).encode() if veri is not None else None, headers={'User-Agent': UA})
    with urllib.request.urlopen(istek, timeout=40) as y:
        b = y.read()
    _son[site] = time.time()
    return b if ikili else b.decode('utf-8', 'replace')


def tarih_yaz(iso):
    y, a, g = iso.split('-')
    return '%d %s %s' % (int(g), AY[int(a) - 1], y)


def saat_tsi():
    return dt.datetime.now(dt.timezone(dt.timedelta(hours=3))).strftime('%H.%M')


def tl(x):
    return ('%.2f' % x).replace('.', ',')


def bas(s):
    k = s.replace('I', 'ı').replace('İ', 'i').lower()
    return re.sub(r'(^|[ (])([a-zçğıöşü])', lambda m: m.group(1) + m.group(2).replace('i', 'İ').replace('ı', 'I').upper(), k)


def hucreler(s):
    return [[H.unescape(re.sub(r'<[^>]+>', '', x)).strip() for x in re.findall(r'<td.*?</td>', r, re.S)] for r in re.findall(r'<tr.*?</tr>', s, re.S)]


def aralik(a, b):
    return tl(a) if a == b else tl(a) + '–' + tl(b)


# ------------------------------------------------------------------ Haller
def mersin(gun):
    def sayi(v):
        v = v.replace('TL', '').strip()
        return float(v.replace('.', '').replace(',', '.')) if ',' in v else float(v)
    ham = []
    for kat in (3, 4):
        for h in hucreler(al('https://www.mersin.bel.tr/hal-fiyatlari-day', {'published': gun, 'product_category': kat})):
            if len(h) == 8:
                ham.append(dict(sube=h[0], urun=h[1], cins=h[2], tur=h[3], enAz=sayi(h[4]), enCok=sayi(h[5]), ort=sayi(h[6]), birim=h[7]))
    if not ham:
        return None

    def ad(r):
        a = bas(r['urun'])
        if r['cins'] not in (r['urun'], 'DİĞER'):
            a += ' (%s)' % bas(r['cins'])
        if r['birim'] == 'ADET':
            a += ' (adet)'
        elif r['birim'] != 'KİLOGRAM':
            a += ' (%s)' % r['birim'].lower()
        if r['tur'] != 'GELENEKSEL(KONVANSİYONEL)':
            a += ' (%s)' % bas(r['tur']).replace('Tarım', 'tarım')
        return a
    satir = [[ad(r), aralik(r['enAz'], r['enCok']), tl(r['ort'])] for r in ham if r['sube'] == 'MERKEZ']
    nar = [dict(sube=r['sube'], urun=r['urun'], cins=r['cins'], tur=r['tur'], enAz=r['enAz'], enCok=r['enCok'], ort=r['ort'])
           for r in ham if r['urun'] in ('LİMON', 'PORTAKAL', 'MANDALİNA', 'GREYFURT')]
    return dict(tarih=gun, kaynak='https://www.mersin.bel.tr/hal-fiyatlari', satirlar=satir, narenciye=nar)


def adana(gun):
    liste = al('https://www.adana.bel.tr/tr/hal-fiyat-listesi')
    nolar = sorted({int(x) for x in re.findall(r'hal-detay/(\d+)', liste)}, reverse=True)
    hedef = dt.date.fromisoformat(gun).strftime('%d/%m/%Y')
    for no in nolar[:3]:
        s = al('https://www.adana.bel.tr/tr/hal-detay/%d' % no)
        if hedef + ' Tarihli' not in H.unescape(re.sub(r'<[^>]+>', ' ', s)):
            continue
        ham = []
        for h in hucreler(s):
            if len(h) == 4 and re.match(r'^[\d.,]+$', h[2] or 'x'):
                a, b = float(h[2].replace(',', '.')), float(h[3].replace(',', '.'))
                if a == 0 and b == 0:
                    continue
                ham.append(dict(urun=h[0], birim=h[1], enAz=a, enCok=b))

        def ad(r):
            u = re.sub(r'\s+', ' ', r['urun']).strip()
            m = re.match(r'^(.*?)\s*\(\s*(.*?)\s*\)$', u)
            a = bas(m.group(1)) + ' (%s)' % bas(m.group(2)) if m else bas(u)
            return a + ('' if r['birim'] in ('KG', 'KĞ') else ' (%s)' % r['birim'].lower())
        return dict(tarih=gun, kaynak='https://www.adana.bel.tr/tr/hal-detay/%d' % no, bulten_baslik=hedef + ' Tarihli Günlük Raiç Bedeli',
                    satirlar=[[ad(r), aralik(r['enAz'], r['enCok'])] for r in ham], ham=ham)
    return None


def antalya(gun):
    hedef = dt.date.fromisoformat(gun).strftime('%d.%m.%Y')
    js = r"""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({userAgent: '%s'}); const u = new Set();
 p.on('request', r => { if (/GunlukFiyatlar\/.*\.pdf/i.test(r.url())) u.add(r.url()); });
 await p.goto('https://www.antalya.bel.tr/tr/halden-gunluk-fiyatlar', { waitUntil: 'networkidle', timeout: 60000 });
 console.log(JSON.stringify([...u])); await b.close(); })();""" % UA
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
        f.write(js)
    try:
        cikti = subprocess.run(['node', f.name], capture_output=True, text=True, timeout=120).stdout.strip().splitlines()
        url = next((u for u in json.loads(cikti[-1]) if u.endswith('_%s.pdf' % hedef)), None) if cikti else None
    except Exception:
        url = None
    if not url:
        return None
    import io
    import pdfplumber

    def sayi(v):
        v = (v or '').strip()
        return float(v.replace('.', '').replace(',', '.')) if ',' in v else float(v) if v else None
    ham = []
    with pdfplumber.open(io.BytesIO(al(url, ikili=True))) as pdf:
        for pg in pdf.pages:
            for t in pg.extract_tables():
                for r in t:
                    for k in (0, 6):
                        seg = r[k:k + 5] if len(r) >= k + 5 else None
                        if not seg or not seg[0] or not str(seg[0]).strip().isdigit():
                            continue
                        try:
                            a, b = sayi(seg[3]), sayi(seg[4])
                        except ValueError:
                            continue
                        if a is None or b is None:
                            continue
                        ham.append(dict(no=int(seg[0]), urun=' '.join(seg[1].split()), birim=(seg[2] or '').strip(), enAz=a, enCok=b))
    ham.sort(key=lambda r: r['no'])

    def ad(r):
        u = re.sub(r'\s*\(\s*', ' (', r['urun']).replace(' )', ')')
        return u + ('' if r['birim'].lower() in ('kg', '') else ' (%s)' % r['birim'].lower())
    return dict(tarih=gun, kaynak=url, satirlar=[[ad(r), aralik(r['enAz'], r['enCok'])] for r in ham]) if ham else None


# İzmir listesinde Türkçe harf yerine ASCII yazılmış kelimeler (kaynak verisi böyle gelir)
IZMIR_DUZELT = {'CILEK': 'ÇİLEK', 'BROKOLI': 'BROKOLİ', 'KIVI': 'KİVİ', 'DENIZ': 'DENİZ', 'HINDISTAN': 'HİNDİSTAN', 'CEVIZI': 'CEVİZİ',
                'KEREVIZ': 'KEREVİZ', 'BORULCE': 'BÖRÜLCE', 'ITHAL': 'İTHAL', 'YERLI': 'YERLİ', 'DEVECI': 'DEVECİ', 'S.MARIA': 'S.MARİA',
                'SEMIZ': 'SEMİZ', 'AYSE': 'AYŞE', 'CALI': 'ÇALI', 'CALMA': 'ÇALMA', 'ANJELIKA': 'ANJELİKA', 'GSMİT': 'G.SMİTH',
                'AVAKADO': 'AVOKADO', 'STARKING': 'STARKİNG', 'KÖY(MAZO)': 'KÖY MAZO', '(KOKTEYL)': 'KOKTEYL', 'Y.DEREOTU': 'DEREOTU', 'Y.MAYDONOZ': 'MAYDANOZ', 'Y.NANE': 'NANE',
                'Y.REYHAN': 'REYHAN', 'Y.ROKA': 'ROKA', 'Y.TERE': 'TERE'}


def izmir(gun):
    """İzmir Büyükşehir Belediyesi açık veri servisi: sebze-meyve hali günlük bülteni (JSON)."""
    url = 'https://openapi.izmir.bel.tr/api/ibb/halfiyatlari/sebzemeyve/' + gun
    d = json.loads(al(url))
    if not str(d.get('BultenTarihi', '')).startswith(gun):
        return None
    satir = []
    for r in d.get('HalFiyatListesi') or []:
        if r.get('AsgariUcret') is None or r.get('AzamiUcret') is None:
            continue
        k = [IZMIR_DUZELT.get(w, w) for w in r['MalAdi'].split()]
        if ' '.join(k[:2]) in ('CENNET ELMASI', 'DENİZ BÖRÜLCESİ', 'HİNDİSTAN CEVİZİ', 'SEMİZ OTU'):
            k = [' '.join(k[:2]).replace(' ', '\u00a0')] + k[2:]
        ad = bas(k[0]).replace('\u00a0', ' ') + (' (%s)' % bas(' '.join(k[1:])).replace('S.maria', 'Santa Maria').replace('G.smith', 'Granny Smith') if len(k) > 1 else '')
        birim = (r.get('Birim') or 'KG').upper()
        ad += '' if birim == 'KG' else ' (%s)' % ('bağ' if birim == 'BAĞ' else 'adet')
        o = r.get('OrtalamaUcret')
        satir.append([ad, aralik(float(r['AsgariUcret']), float(r['AzamiUcret'])), tl(float(o)) if o is not None else '–'])
    return dict(tarih=gun, kaynak=url, satirlar=satir) if satir else None


def ankara(gun):
    """Ankara Büyükşehir Belediyesi hal fiyatları: sayfadaki form (tarih + ürün türü) tarayıcıyla gönderilir.
    Sebze ve meyve listeleri okunur; balık ve ithal dahil edilmez."""
    tarih = dt.date.fromisoformat(gun).strftime('%d.%m.%Y')
    js = r"""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({userAgent: '%s'}); const out = {};
 for (const tur of ['vegetable', 'fruit']) {
  await p.goto('https://www.ankara.bel.tr/hal-fiyatlari', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForSelector('form.inner-form select[name=type]', { timeout: 30000 });
  await p.fill('form.inner-form input[name=date]', '%s');
  await p.selectOption('form.inner-form select[name=type]', tur);
  await Promise.all([p.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {}), p.click('form.inner-form button[type=submit]')]);
  await p.waitForTimeout(2000);
  out[tur] = await p.$$eval('table tr', tr => tr.map(r => [...r.querySelectorAll('th,td')].map(c => c.innerText.trim())));
 }
 console.log(JSON.stringify(out)); await b.close(); })();""" % (UA, tarih)
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
        f.write(js)
    r = subprocess.run(['node', f.name], capture_output=True, text=True, timeout=240)
    try:
        veri = json.loads(r.stdout.strip().splitlines()[-1])
    except Exception:
        print('hal ankara: okunamadı', r.stderr[-300:])
        return None

    def sayi(v):
        v = re.sub(r'[^\d,.]', '', v or '')
        if not v:
            return None
        return float(v.replace('.', '').replace(',', '.')) if ',' in v else float(v)
    satir = []
    for tur, rows in veri.items():
        bas_ = rows[0] if rows else []
        print('hal ankara', tur, len(rows), 'satır; başlık:', bas_)
        try:
            iu, ib = bas_.index('Ürün Adı'), bas_.index('Birim')
            ia = next(k for k, x in enumerate(bas_) if x.startswith('En Düşük'))
            ic = next(k for k, x in enumerate(bas_) if x.startswith('En Yüksek'))
            it = bas_.index('Tarih')
        except (ValueError, StopIteration):
            print('hal ankara', tur, 'tablo başlığı beklenen biçimde değil')
            continue
        for c in rows[1:]:
            if len(c) <= max(iu, ib, ia, ic, it) or c[it].strip() != tarih:
                continue
            a_, b_ = sayi(c[ia]), sayi(c[ic])
            if a_ is None or b_ is None:
                continue
            ad = bas(' '.join(c[iu].split()))
            birim = c[ib].strip().lower()
            ad += '' if birim in ('kg', 'kilogram', '') else ' (%s)' % birim
            satir.append([ad, aralik(a_, b_)])
    return dict(tarih=gun, kaynak='https://www.ankara.bel.tr/hal-fiyatlari', satirlar=satir) if satir else None


SECILI = {'mersin': ['Domates', 'Salatalık', 'Biber Çarliston', 'Patlıcan', 'Kabak', 'Limon (Enter)', 'Portakal', 'Mandalina'],
          'adana': ['Domates (Antalya)', 'Salatalık', 'Biber (Sivri Sera)', 'Patlıcan (Topak)', 'Kabak', 'Limon (Enter)', 'Portakal', 'Mandalina'],
          'antalya': ['Domates', 'Biber (Dolma)', 'Patlıcan', 'Kabak (Bal)', 'Limon', 'Portakal (Sıkmalık)', 'Mandalina', 'Elma (Golden)'],
          'ankara': ['Domates', 'Salatalık', 'Biber Çarliston', 'Patlıcan', 'Kabak', 'Limon', 'Portakal', 'Mandalina'],
          'izmir': ['Domates (Sera)', 'Salatalık', 'Biber (Çarliston)', 'Patlıcan (Topan)', 'Kabak (Taze)', 'Limon (Lamas)', 'Portakal', 'Mandalina']}


def _tr(r):
    return '<tr><td>%s</td><td class="sayi">%s</td>%s</tr>' % (H.escape(r[0], False), r[1], ('<td class="sayi"><b>%s</b></td>' % r[2]) if len(r) > 2 else '')


def _kart(s, k):
    i = s.index('<div class="borsa-kart hal-kart" id="%s">' % k)
    return i, s.index('</p></div>', s.index('<p class="borsa-kaynak">', i)) + len('</p></div>')


def sss_fiyat(s, k, tarih, sec):
    """Şehir sayfasının ilk SSS cevabını (HTML ve FAQPage) güncel listedeki ilk dört ürünle yeniden yazar.
    Eskiden yalnız tarih değişiyor, rakamlar eski kalıyordu."""
    m = re.search(r'<h2 id="hal-%s-sss">.*?<h3>(.*?)</h3><p>(.*?)</p>' % k, s, re.S)
    if not m or not sec:
        return s
    kurum = re.search(r'<p class="ara hal-ozet">([^<·]*?) ·', s)
    kurum = kurum.group(1).strip() if kurum else 'belediye'
    cevap = '%s tarihli %s bülteninde %s aralığında listelendi. Ürün tablosunda bültenin ayrıntıları yer alır.' % (
        tarih_yaz(tarih), kurum, ', '.join('%s %s TL/%s' % (r[0], r[1], 'adet' if '(adet)' in r[0] else 'bağ' if '(bağ)' in r[0] else 'kg') for r in sec[:4]))
    eski = m.group(2)
    s = s[:m.start(2)] + H.escape(cevap, False) + s[m.end(2):]
    soru = json.dumps(H.unescape(m.group(1)), ensure_ascii=False)
    s = re.sub(r'("name":%s,"acceptedAnswer":\{"@type":"Answer","text":)"(?:[^"\\]|\\.)*"' % re.escape(soru), lambda x: x.group(1) + json.dumps(cevap, ensure_ascii=False), s, count=1)
    return s


def haller_yaz(kok, veri):
    ic = json.load(open(kok + '/haber/icerik.json', encoding='utf-8'))
    hl = open(kok + '/haller.html', encoding='utf-8').read()
    for k, v in veri.items():
        i, j = _kart(hl, k)
        eski = hl[i:j]
        eski_t = re.search(r'hal-ozet">[^·]*· ([^·]*?) ·', eski).group(1).strip()
        rows = v['satirlar']
        adlar = {}
        for r in rows:
            adlar.setdefault(r[0], r)
        # Tam ad yoksa adı bu sözcükle başlayan ilk ürün alınır (yeni eklenen şehirlerde liste adları değişebilir).
        sec = [adlar[a] if a in adlar else next((r for r in rows if r[0].startswith(a)), None) for a in SECILI[k]]
        sec = [r for r in sec if r]
        tb = re.findall(r'<tbody>.*?</tbody>', eski, re.S)
        yeni = eski.replace(tb[0], '<tbody>' + ''.join(_tr(r) for r in sec) + '</tbody>', 1)
        yeni = yeni.replace(tb[1], '<tbody>' + ''.join(_tr(r) for r in rows) + '</tbody>', 1)
        yeni = re.sub(r'(<p class="ara hal-ozet">[^·]*· )[^·]*· \d+ kayıt', lambda m: m.group(1) + tarih_yaz(v['tarih']) + ' · %d kayıt' % len(rows), yeni, count=1)
        # Açılır liste kısa tablodakiler dahil bütün kayıtları içerir: sayı "diğer" değil, toplamdır.
        yeni = re.sub(r'<summary>(?:Diğer ürünler \(\+\d+\)|Tüm liste \(\d+ ürün\))</summary>', '<summary>Tüm liste (%d ürün)</summary>' % len(rows), yeni, count=1)
        yeni = re.sub(r'(<p class="borsa-kaynak">.*?<a href=")[^"]*', lambda m: m.group(1) + v['kaynak'], yeni, count=1, flags=re.S)
        hl = hl[:i] + yeni + hl[j:]
        p = kok + '/hal/%s.html' % k
        s = open(p, encoding='utf-8').read()
        a, b = _kart(s, k)
        s = (s[:a] + yeni + s[b:]).replace(eski_t, tarih_yaz(v['tarih']))
        s = re.sub(r'(Hal güncelleme: )[^<]*', lambda m: m.group(1) + tarih_yaz(v['tarih']), s)
        s = re.sub(r'"dateModified":"[^"]*"', '"dateModified":"%s"' % v['tarih'], s)
        s = sss_fiyat(s, k, v['tarih'], sec)
        open(p, 'w', encoding='utf-8').write(s)
        for c in ic['hal']['sehirler']:
            if c['ad'].replace('İ', 'i').lower() == k:
                c['tarih'] = 'Günlük hal listesi, ' + tarih_yaz(v['tarih'])
                c['kaynak'] = v['kaynak']
                c['satirlar'] = [dict(urun=r[0], enAz=r[1].split('–')[0], enCok=r[1].split('–')[-1], **({'ort': r[2]} if len(r) > 2 else {}),
                                      birim='adet' if '(adet)' in r[0] else 'bağ' if '(bağ)' in r[0] else 'kg') for r in sec]
        print('hal', k, eski_t, '->', tarih_yaz(v['tarih']), len(rows), 'kayıt')
    son = max(v['tarih'] for v in veri.values())
    hl = re.sub(r'(Hal güncelleme: )[^<]*', lambda m: m.group(1) + tarih_yaz(son), hl)
    hl = re.sub(r'"dateModified":"[^"]*"', '"dateModified":"%s"' % son, hl)
    hl = re.sub(r'(Hal fiyatları bugün: [^(<"]*\()\d{1,2} \w+ \d{4}\)', lambda m: m.group(1) + tarih_yaz(son) + ')', hl)
    hl = re.sub(r'(Son güncelleme: )\d{1,2} \w+ \d{4}, saat \d{1,2}\.\d{2}', lambda m: m.group(1) + '%s, saat %s' % (tarih_yaz(son), saat_tsi()), hl, count=1)
    open(kok + '/haller.html', 'w', encoding='utf-8').write(hl)
    ic['hal']['guncelleme'] = max(son, ic['hal'].get('guncelleme', ''))
    open(kok + '/haber/icerik.json', 'w', encoding='utf-8').write(json.dumps(ic, ensure_ascii=False, indent=2) + '\n')

    def n(x):
        return int(x) if x == int(x) else round(x, 2)
    if 'mersin' in veri:
        p = kok + '/haber/hal.json'
        h = json.load(open(p, encoding='utf-8'))
        h['guncelleme'] = veri['mersin']['tarih']
        h['satirlar'] = [{a: (n(b) if isinstance(b, float) else b) for a, b in r.items()} for r in veri['mersin']['narenciye']]
        json.dump(h, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    if 'adana' in veri:
        p = kok + '/haber/adana-hal.json'
        a = json.load(open(p, encoding='utf-8'))
        a.update(guncelleme=veri['adana']['tarih'], bulten=veri['adana']['kaynak'], bultenBaslik=veri['adana']['bulten_baslik'])
        a['satirlar'] = [dict(urun=r['urun'], birim=r['birim'], enAz=n(r['enAz']), enCok=n(r['enCok'])) for r in veri['adana']['ham']]
        json.dump(a, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)


# ------------------------------------------------------------------ Borsalar
def b_adana(gun):
    d = dt.date.fromisoformat(gun)
    url = 'https://adanatb.org.tr/wp-content/uploads/%d/%02d/%s.pdf' % (d.year, d.month, d.strftime('%d%m%Y'))
    try:
        b = al(url, ikili=True)
    except Exception:
        return None
    import io
    import pdfplumber
    t = pdfplumber.open(io.BytesIO(b)).pages[0].extract_text()
    if d.strftime('%d') not in t[:40]:
        return None
    t = t[:t.index('TMO')] if 'TMO' in t else t
    tanim = [('Buğday (1. sınıf Serbest Piyasa Fiyatı)', r'Buğday \(1\.\s*Sınıf'), ('Buğday (2. sınıf Serbest Piyasa Fiyatı)', r'Buğday \(2\.\s*Sınıf'),
             ('Buğday (3. sınıf Serbest Piyasa Fiyatı)', r'Buğday \(3\.\s*Sınıf'), ('Mısır (1. sınıf Serbest Piyasa Fiyatı)', r'Mısır \(1\.\s*Sınıf Serbest'),
             ('Mısır (1. sınıf TÜRİB Ort. Fiyatı)', r'Mısır \(1\.\s*Sınıf TÜRİB'), ('Soya Fasulyesi', r'Soya Fasulyesi'), ('Ayçiçeği (40 randıman)', r'Ayçiçeği'),
             ('Çiğit (Roll.Mak.Top %5 Emp.)', r'Çiğit'), ('Kütlü Pamuk (40 randıman)', r'Kütlü Pamuk'), ('Roll. Çuk. Std. Eks. (41R)', r'Eks\.\s*\(41R\)'),
             ('Roll. Çuk. Std. 1B (51–52R)', r'1B \(51-52R\)')]
    out = []
    for ad, rx in tanim:
        m = re.search(rx, t)
        if not m:
            continue
        sat = t[m.start():].split('\n')
        seg = sat[0] if re.search(r'\d+,\d{3}|gerçekleşmemiş', sat[0]) else sat[0] + ' ' + (sat[1] if len(sat) > 1 else '')
        if 'gerçekleşmemiş' in seg:
            out.append((ad, 'İşlem yok', 'İşlem yok'))
            continue
        n = [float(x.replace(',', '.')) for x in re.findall(r'\d+,\d{3}', seg)]
        if len(n) == 4:
            out.append((ad, '%s–%s' % (tl(n[0]), tl(n[1])), '%s–%s' % (tl(n[2]), tl(n[3]))))
        elif len(n) >= 2:
            out.append((ad, tl(n[0]), tl(n[1])))
    return ('Günlük işlem fiyatları, ' + tarih_yaz(gun), url, out) if out else None


def b_mersin(gun):
    url = 'https://mersintb.org.tr/gunlukFiyatlar/GUNLUK_FIYAT_LISTESI'
    t = H.unescape(re.sub(r'<[^>]+>', '|', al(url)))
    if dt.date.fromisoformat(gun).strftime('%d/%m/%Y') not in t:
        return None

    def f(rx):
        m = re.search(rx + r'[^|\d]*([\d.,]+)', t)
        if not m:
            return None
        # Borsa sayfası fiyatı TL/kg olarak üç ondalıkla yazar: "18.000" = 18,00 TL
        return tl(float(m.group(1).replace(',', '.')))
    out = []
    for ad, rx in [('Buğday (Konya malları)', r'Konya malları'), ('Buğday (Doğu malları)', r'Doğu malları'),
                   ('Kırmızı mercimek (%6 yabancı madde)', r'Kırmızı mercimek'), ('Nohut', r'Nohut'), ('Fasulye', r'Fas[üu]lye')]:
        v = f(rx)
        if v:
            out.append((ad, v, v))
    return ('Mersin teslimi fiyatlar, ' + tarih_yaz(gun), None, out) if out else None


MTB_GUNLUK = 'https://mersintb.org.tr/SecilenTarih/%s'
MTB_SAYFA = 'https://mersintb.org.tr/bulten/GUNLUK_BULTEN'
# Kartta yalnız anlamı açık satış türleri gösterilir (sıra: çiftçinin satışı önce). Bültendeki M.G.T, T.G.T, İ.G.T
# kısaltmaları sayfada açıklanmadığı için kartta yer almaz; arşivde (borsa_arsivi.py) hepsi durur.
MTB_SATIS = [('MÜSTAHSIL', 'üretici satışı'), ('TACİR', 'tüccar satışı'), ('İTHAL', 'ithal')]


def sayi_tr(v):
    """Türkçe biçim: nokta binlik, virgül ondalık ("4.078.500,00" → 4078500.00); sayı değilse None."""
    v = str(v).strip()
    return Decimal(v.replace('.', '').replace(',', '.')) if re.match(r'^(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$', v) else None


def sayi_binlik(v):
    """Virgülü binlik ayracı sayan okuma ("79,233" → 79233); biçim uymazsa None."""
    v = str(v).strip()
    return Decimal(v.replace(',', '')) if re.match(r'^\d{1,3}(,\d{3})+$', v) else None


def fiyat_okumasi(ort, miktar, tutar):
    """Ortalama fiyatın hangi okuması bültendeki satış tutarını veriyor: sayi_tr, sayi_binlik ya da None.
    Ölçüt: |ortalama × miktar − tutar| ≤ tutarın %1'i (en az 1 TL). Yanlış okunan ayraç ve sütun burada yakalanır."""
    m, t = sayi_tr(miktar), sayi_tr(tutar)
    if not m or not t:
        return None
    for oku in (sayi_tr, sayi_binlik):
        o = oku(ort)
        if o is not None and abs(o * m - t) <= max(1, t / 100):
            return oku
    return None


def mersin_gunluk_kayitlari(s, gun):
    """Mersin günlük bülten tablosu (HTML parçası) → satırlar, değerler bültende yazıldığı gibi. Bültendeki tarih istenen
    gün değilse boş liste. Birimi ya da satış türü boş satır grup toplamıdır, alınmaz."""
    m = re.search(r"Export\('(\d{2})-(\d{2})-(20\d\d)'\)", s)
    if not m or '%s-%s-%s' % (m.group(3), m.group(2), m.group(1)) != gun:
        return []
    out = []
    for r in hucreler(s):
        h = [re.sub(r'\s+', ' ', x).strip() for x in r]
        if len(h) < 9 or not h[0] or not h[5] or not h[7]:
            continue
        az, cok, ort, tutar = (re.sub(r'\s*TL$', '', v) for v in (h[1], h[2], h[3], h[6]))
        if None not in (sayi_tr(az), sayi_tr(cok), sayi_tr(ort)):
            out.append(dict(urun=h[0], satis=h[7], az=az, cok=cok, ort=ort, miktar=h[4], birim=h[5].upper().rstrip('.'), tutar=tutar))
    return out


MTB_KISALTMA = ((r'\bKIR\.\s*', 'KIRMIZI '), (r'\bKAB\.\s*', 'KABUKLU '), (r'\bMERC?\.\s*', 'MERCİMEK '), (r'\bİÇ\.\s*', 'İÇ '),
                (r'\bİTH\.\s*', 'İTHAL '), (r'\bAŞUR\.\s*', 'AŞURELİK '))
MTB_EN_AZ_KG = 1000


def _mtb_ad(u):
    """Bültendeki büyük harfli ad → okunur ad; yalnız açık kısaltmalar açılır (KIR.KAB.MERC. → Kırmızı kabuklu mercimek)."""
    for a, b in MTB_KISALTMA:
        u = re.sub(a, b, u)
    u = re.sub(r'\s+', ' ', re.sub(r'(?<=\S)\(', ' (', u)).replace('( ', '(').replace(' )', ')').strip()
    u = u[:1] + u[1:].replace('I', 'ı').replace('İ', 'i').lower()
    for a, b in (('(diib)', '(dahilde işleme izniyle)'), ('chıa', 'chia'), ('Chıa', 'Chia'), ('washıngton', 'Washington')):
        u = u.replace(a, b)
    return u


def mersin_gunluk_satirlari(kayitlar):
    """Kayıtlar → kart satırları [(ürün, en az, en çok, ort, miktar kg)]. Kartta: kg fiyatı, satış tutarıyla tutan, satış
    türü açık, en az 1 tonluk kalemler. Kartta olmayan: "muhtelif" (birçok ürünün toplamı) ve paketli ürün. Aynı ad iki
    kez geçerse miktarı büyük olan kalır."""
    out = {}
    for kod, ad in MTB_SATIS:
        for k in kayitlar:
            oku, kg = fiyat_okumasi(k['ort'], k['miktar'], k['tutar']), sayi_tr(k['miktar'])
            if k['satis'] != kod or not oku or k['birim'] != 'KG' or kg < MTB_EN_AZ_KG or re.search(r'MUHTELİF|PAKETLİ', k['urun']):
                continue
            u = _mtb_ad(k['urun'])
            u = u if ad in u else '%s, %s' % (u, ad)
            if u not in out or kg > out[u][4]:
                out[u] = (u, tl(oku(k['az'])), tl(oku(k['cok'])), tl(oku(k['ort'])), kg)
    return list(out.values())


def b_mersin_gunluk(gun, sayfa='', geri=6):
    """Bülten çoğu gün akşam yayımlanır: istenen günden geriye ilk dolu bülten kendi tarihiyle yazılır; karttakinden eskiyse
    yazılmaz. Karttakiyle aynı günün bülteni yeniden yazılır (gün içinde tamamlanır)."""
    karttaki, d = kart_tarihi(sayfa, 'mersin-gunluk'), dt.date.fromisoformat(gun)
    for n in range(geri):
        g = (d - dt.timedelta(days=n)).isoformat()
        if karttaki and g < karttaki:
            break
        rows = mersin_gunluk_satirlari(mersin_gunluk_kayitlari(al(MTB_GUNLUK % dt.date.fromisoformat(g).strftime('%d-%m-%Y'), {}), g))
        if rows:
            return ('Günlük bülten, ' + tarih_yaz(g), MTB_SAYFA, rows)
    return None


def b_gaziantep(gun, eski_adlar):
    s = al('https://www.gtb.org.tr/salon-satis-fiyatlari')
    if dt.date.fromisoformat(gun).strftime('%d.%m.%Y') not in s:
        return None
    rows = [r for r in hucreler(s) if len(r) >= 3 and re.match(r'^\d+,\d+$', r[1])]

    def ad(u):
        u = u[:1] + u[1:].replace('I', 'ı').replace('İ', 'i').lower()
        return re.sub(r'\((güneydoğu|iç anadolu)', lambda m: '(' + bas(m.group(1)), u)
    adlar = eski_adlar if len(eski_adlar) == len(rows) else [ad(r[0]) for r in rows]
    out = [(a, tl(float(r[1].replace(',', '.'))), tl(float(r[2].replace(',', '.')))) for a, r in zip(adlar, rows)]
    return ('Salon satış fiyatları, ' + tarih_yaz(gun), None, out) if out else None


AYLAR = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık']

TR_HUBUBAT = 'https://www.polatliborsa.org.tr/tr-hububat-bulteni/'
TR_HUBUBAT_SUTUN = {'polatli': 'POLATLI', 'konya': 'KONYA'}


def tr_hububat_tablosu(s):
    """TR Hububat Bülteni sayfası → (tarih ISO ya da None, {borsa anahtarı: [(ürün, en az, en çok, ort)]}).
    Değerler sayfada yazıldığı gibi alınır (TL/kg); fiyatı olmayan satır ve grup başlıkları atlanır."""
    i = s.find('GÜNLÜK FİYAT BÜLTENİ')
    if i < 0:
        return None, {}
    duz = H.unescape(re.sub(r'<[^>]+>', ' ', s[i:i + 3000]))
    m = re.search(r'Tarih\s*:\s*(\d{1,2})\s+(\w+)\s+(\d{4})', duz)
    tarih = None
    if m and m.group(2).lower().replace('I', 'ı') in AYLAR:
        tarih = '%s-%02d-%02d' % (m.group(3), AYLAR.index(m.group(2).lower().replace('I', 'ı')) + 1, int(m.group(1)))
    t = re.search(r'<table.*?</table>', s[i:], re.S)
    if not t:
        return tarih, {}
    satirlar = [[re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', c))).strip() for c in re.findall(r'<td[^>]*>(.*?)</td>', tr, re.S)]
                for tr in re.findall(r'<tr.*?</tr>', t.group(0), re.S)]
    if not satirlar:
        return tarih, {}
    borsalar = satirlar[0][1:]  # ÜRÜN CİNSİ'nden sonra, her biri 4 sütun (en az, en çok, ort., miktar)
    out = {}
    for k, ad in TR_HUBUBAT_SUTUN.items():
        sira = next((n for n, b in enumerate(borsalar) if b.upper().startswith(ad)), None)
        if sira is None:
            continue
        rows = []
        for r in satirlar[2:]:
            if len(r) < 1 + 4 * (sira + 1):
                continue
            az, cok, ort = r[1 + 4 * sira:4 + 4 * sira]
            if not (cok or ort):
                continue
            rows.append((r[0], az or cok, cok or az, ort))
        out[k] = rows
    return tarih, out


def kart_tarihi(s, k):
    """borsa.html içindeki kartın bülten tarihi (ISO); kart ya da tarih yoksa None."""
    m = re.search(r'<div class="borsa-kart" id="%s">.*?<p class="ara">[^<]*?(\d{1,2}) (\w+) (\d{4})</p>' % k, s, re.S)
    if not m or m.group(2) not in AY:
        return None
    return '%s-%02d-%02d' % (m.group(3), AY.index(m.group(2)) + 1, int(m.group(1)))


def b_tr_hububat(gun, sayfa=''):
    """Konya ve Polatlı sütunları. Bülten sabah önceki işlem gününün tarihini taşır: istenen günden yeni olmayan ve
    karttakinden yeni olan bülten kendi tarihiyle yazılır; değilse o kartın eski verisi kalır."""
    tarih, tablo = tr_hububat_tablosu(al(TR_HUBUBAT))
    if not tarih or tarih > gun:
        print('borsa tr-hububat: bülten tarihi %s, istenen %s; eski veri kalır' % (tarih, gun))
        return {}
    ad = {'konya': 'Konya', 'polatli': 'Polatlı'}
    out = {}
    for k, rows in tablo.items():
        karttaki = kart_tarihi(sayfa, k)
        if rows and (tarih == gun or (karttaki and tarih > karttaki)):
            out[k] = ('TR Hububat Bülteni (%s sütunu), %s' % (ad[k], tarih_yaz(tarih)), TR_HUBUBAT, rows)
        else:
            print('borsa tr-hububat %s: bülten %s, karttaki %s, %d satır; eski veri kalır' % (k, tarih, karttaki, len(rows)))
    return out


PTB_GUNLUK = 'https://bulten.polatliborsa.org.tr/BultenGunluk.ashx?tarih=%s'
PTB_SAYFA = 'https://bulten.polatliborsa.org.tr/gunluk-bulten.html'


def _ptb_ad(u):
    u = bas(u.strip().replace('STANDARD', 'STANDART'))
    u = u[:1] + u[1:].lower() if u else u
    return re.sub(r'\((\d)\.\s*(grup|derece)\)', lambda m: '(%s. %s)' % (m.group(1), m.group(2)), u)


def polatli_gunluk_satirlari(veri):
    """BultenGunluk JSON → [(ürün, en az, en çok, ort, miktar kg)]. Fiyatı 0 olan grup toplamları atlanır."""
    out, gorulen = [], set()
    for r in veri.get('Bulten') or []:
        mn, mx, ort = (str(r.get(k) or '0').strip() for k in ('MinFiyat', 'MaxFiyat', 'OrtFiyat'))
        if mn in ('0', '') and mx in ('0', ''):
            continue
        ad = _ptb_ad(str(r.get('UrunAdi') or ''))
        if not ad or ad in gorulen:
            continue
        gorulen.add(ad)
        try:
            kg = float(str(r.get('Miktar') or '0').replace(',', '.'))
        except ValueError:
            kg = 0.0
        out.append((ad, mn, mx, ort, kg))
    return out


def b_polatli_gunluk(gun):
    d = dt.date.fromisoformat(gun)
    satirlar = polatli_gunluk_satirlari(json.loads(al(PTB_GUNLUK % d.strftime('%d.%m.%Y'))))
    return ('Günlük bülten, ' + tarih_yaz(gun), PTB_SAYFA, satirlar) if satirlar else None


def b_kiziltepe(gun):
    """Kızıltepe TB ana sayfasındaki "Online İşlem Fiyatları" kutusu. Kutunun kendi tarihi kullanılır;
    bu tarih istenen günden yeniyse ya da okunamazsa None döner (eski veri kalır)."""
    url = 'https://kiziltepetb.org.tr/'
    # Site tarayıcı dışı isteğe boş sayfa döner; Playwright ile açılıp görünen metin okunur.
    js = r"""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({userAgent: '%s'});
 await p.goto('%s', { waitUntil: 'load', timeout: 60000 });
 let metin = '';
 // Sayfa yüklendikten sonra kendini yeniden yönlendirebilir ("Execution context was destroyed"): bekle, yeniden dene.
 for (let i = 0; i < 4 && !metin.includes('Online İşlem Fiyatları'); i++) {
   await p.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
   await p.waitForTimeout(1500);
   try { metin = await p.evaluate(() => document.body ? document.body.innerText : ''); } catch (e) { metin = ''; }
 }
 console.log(JSON.stringify(metin)); await b.close(); })();""" % (UA, url)
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
        f.write(js)
    r = subprocess.run(['node', f.name], capture_output=True, text=True, timeout=150)
    try:
        t = json.loads(r.stdout.strip().splitlines()[-1])
    except Exception:
        print('borsa kiziltepe: sayfa açılamadı', r.stderr[-300:])
        return None
    t = re.sub(r'\s+', ' ', t)
    i = t.find('Online İşlem Fiyatları')
    if i < 0:
        print('borsa kiziltepe: "Online İşlem Fiyatları" kutusu sayfada yok (%d karakter)' % len(t))
        return None
    t = t[i:i + 1500]
    m = re.search(r'(\d{1,2}) (\w+) (\d{4})', t)
    if not m or m.group(2).lower().replace('I', 'ı') not in AYLAR:
        print('borsa kiziltepe: tarih okunamadı:', t[:200])
        return None
    ay = AYLAR.index(m.group(2).lower().replace('I', 'ı')) + 1
    tarih = '%s-%02d-%02d' % (m.group(3), ay, int(m.group(1)))
    if tarih > gun:
        return None
    out = []
    if not re.search(r'(HTS|HMS) \d', t):
        print('borsa kiziltepe: fiyat satırı yok:', t[:300])
    for u, tur, a, b in re.findall(r'([A-ZÇĞİÖŞÜ][A-ZÇĞİÖŞÜ ]+?) (HTS|HMS) (\d+[.,]\d+) (\d+[.,]\d+)', t):
        u = u.strip()
        u = u[:1] + u[1:].replace('I', 'ı').replace('İ', 'i').lower()
        u = u.replace('fasülye', 'fasulye')
        out.append(('%s (%s)' % (u, tur), tl(float(a.replace(',', '.'))), tl(float(b.replace(',', '.')))))
    return ('Online işlem fiyatları, ' + tarih_yaz(tarih), None, out) if out else None


# Yalnız sayfada olan günlük bülten kartları (icerik.json'da kaydı yok): kart → (kaynak bağlantısındaki ad, not eki)
GUNLUK_KART = {'polatli-gunluk': ('Polatlı Ticaret Borsası', ''),
               'mersin-gunluk': ('Mersin Ticaret Borsası', ' Bir tonun altındaki işlemler ve paketli ürünler tabloya alınmadı.')}


def borsa_yaz(kok, gun, yeni):
    s = open(kok + '/borsa.html', encoding='utf-8').read()

    def kart(k):
        i = s.index('<div class="borsa-kart" id="%s">' % k)
        return i, s.index('<div class="borsa-kart"', i + 10)
    ic = json.load(open(kok + '/haber/icerik.json', encoding='utf-8'))
    AD = {'adana': 'Adana Ticaret Borsası', 'mersin': 'Mersin Ticaret Borsası', 'gaziantep': 'Gaziantep Ticaret Borsası', 'kiziltepe': 'Kızıltepe Ticaret Borsası',
          'konya': 'Konya Ticaret Borsası', 'polatli': 'Polatlı Ticaret Borsası'}

    def satir(r):
        a, b, d = r[0], r[1], r[2]
        ort = '<td class="sayi"><b>%s</b></td>' % r[3] if len(r) > 3 else ''
        return '<tr><td>%s</td><td class="sayi">%s</td><td class="sayi">%s</td>%s</tr>' % (H.escape(a, False), b, d, ort)
    for k, (baslik, url, rows) in yeni.items():
        i, j = kart(k)
        c = s[i:j]
        tb = re.search(r'<tbody>.*?</tbody>', c, re.S).group(0)
        c = c.replace(tb, '<tbody>' + ''.join(satir(r) for r in rows) + '</tbody>', 1)
        c = re.sub(r'<p class="ara">[^<]*</p>', '<p class="ara">%s</p>' % baslik, c, count=1)
        if url:
            c = re.sub(r'(<p class="borsa-kaynak">TL/kg · Kaynak: <a href=")[^"]*', lambda m: m.group(1) + url, c, count=1)
        c = re.sub(r'<p class="yok-not">[^<]*henüz[^<]*</p>', '', c)
        if k in GUNLUK_KART:
            enbuyuk = sorted(rows, key=lambda r: -(r[4] or 0))[:2]
            ek = ' ve '.join('%s (%s ton)' % (r[0][:1].lower() + r[0][1:], '{:,}'.format(round(r[4] / 1000)).replace(',', '.')) for r in enbuyuk if r[4])
            not_ = 'Fiyatlar borsanın resmi günlük bültenindendir (%s).%s%s' % (
                baslik.rsplit(', ', 1)[1], (' Miktarların en yükseği: %s.' % ek) if ek else '', GUNLUK_KART[k][1])
            c = re.sub(r'(rel="noopener nofollow">%s</a> · )[^<]*' % GUNLUK_KART[k][0], lambda m: m.group(1) + not_, c, count=1)
        s = s[:i] + c + s[j:]
        print('borsa', k, baslik, len(rows), 'satır')
        if k not in AD:  # GUNLUK_KART: icerik.json'da kaydı yok
            continue
        b = [x for x in ic['borsa']['borsalar'] if x['ad'] == AD[k]][0]
        b['tarih'] = baslik
        if url:
            b['kaynak'] = url
        b['satirlar'] = [dict(urun=r[0], enAz=r[1], enCok=r[2], **({'ort': r[3]} if len(r) > 3 else {})) for r in rows]
        if k in ('konya', 'polatli'):
            bulten_gunu = baslik.rsplit(', ', 1)[1].rsplit(' ', 1)[0]  # bültenin kendi tarihi (ör. 21 Aralık)
            b['not'] = '%s bülteninde fiyat bildirilen %s kalemleri.' % (bulten_gunu, 'Konya' if k == 'konya' else 'Polatlı')
    s = re.sub(r'(Borsa güncelleme: )[^<]*', lambda m: m.group(1) + tarih_yaz(gun), s)
    s = re.sub(r'"dateModified":"[^"]*"', '"dateModified":"%s"' % gun, s)
    # Sayfanın üstündeki tarih (16 Aralık'ta takılı kalmıştı): her yazımda o günün tarihi ve saati
    s = re.sub(r'(Son güncelleme: )\d{1,2} \w+ \d{4}, saat \d{1,2}\.\d{2}', lambda m: m.group(1) + '%s, saat %s' % (tarih_yaz(gun), saat_tsi()), s, count=1)
    s = re.sub(r'("name":"Borsa fiyatları bugün:[^"(]*\()\d{1,2} \w+ \d{4}\)', lambda m: m.group(1) + tarih_yaz(gun) + ')', s)
    open(kok + '/borsa.html', 'w', encoding='utf-8').write(s)
    ic['borsa']['guncelleme'] = gun
    open(kok + '/haber/icerik.json', 'w', encoding='utf-8').write(json.dumps(ic, ensure_ascii=False, indent=2) + '\n')


def bayat_kartlar(s, gun, sinir=5):
    """borsa.html içindeki kartlardan bülten tarihi `sinir` günden eski olanlar: [(kart, tarih, gün)]."""
    out = []
    for k in re.findall(r'<div class="borsa-kart" id="([^"]+)">', s):
        t = kart_tarihi(s, k)
        n = (dt.date.fromisoformat(gun) - dt.date.fromisoformat(t)).days if t else None
        if n is None or n > sinir:
            out.append((k, t, n))
    return out


def main():
    p = argparse.ArgumentParser()
    p.add_argument('site')
    p.add_argument('--tarih', default=dt.datetime.now(dt.timezone(dt.timedelta(hours=3))).date().isoformat())
    p.add_argument('--kuru', action='store_true', help='yalnız oku ve özetle, dosya yazma')
    a = p.parse_args()
    hal, borsa = {}, {}
    for ad, fn in [('mersin', mersin), ('adana', adana), ('antalya', antalya), ('izmir', izmir), ('ankara', ankara)]:
        try:
            v = fn(a.tarih)
        except Exception as e:
            v = None
            print('hal', ad, 'okunamadı:', e)
        if v and v['satirlar'] and 'id="%s"' % ad not in open(a.site + '/haller.html', encoding='utf-8').read():
            print('hal', ad, len(v['satirlar']), 'kayıt okundu; sitede kartı henüz yok, yazılmadı. İlk satırlar:', v['satirlar'][:6])
        elif v and v['satirlar']:
            hal[ad] = v
        else:
            print('hal', ad, a.tarih, 'listesi yok; eski veri kalır')
    s = open(a.site + '/borsa.html', encoding='utf-8').read()
    i = s.index('<div class="borsa-kart" id="gaziantep">')
    eski_g = [H.unescape(x) for x in re.findall(r'<tr><td>(.*?)</td>', s[i:s.index('<div class="borsa-kart"', i + 10)])]
    try:
        borsa.update(b_tr_hububat(a.tarih, s))
    except Exception as e:
        print('borsa tr-hububat okunamadı:', e)
    for ad, fn in [('adana', lambda g: b_adana(g)), ('mersin', lambda g: b_mersin(g)), ('gaziantep', lambda g: b_gaziantep(g, eski_g)),
                   ('kiziltepe', b_kiziltepe), ('polatli-gunluk', b_polatli_gunluk), ('mersin-gunluk', lambda g: b_mersin_gunluk(g, s))]:
        try:
            v = fn(a.tarih)
        except Exception as e:
            v = None
            print('borsa', ad, 'okunamadı:', e)
        if v:
            borsa[ad] = v
        else:
            print('borsa', ad, a.tarih, 'bülteni yok; eski veri kalır')
    if a.kuru:
        print(json.dumps({'hal': {k: len(v['satirlar']) for k, v in hal.items()}, 'borsa': {k: v[2][:3] for k, v in borsa.items()}}, ensure_ascii=False))
        return 0
    if hal:
        haller_yaz(a.site, hal)
    if borsa:
        borsa_yaz(a.site, a.tarih, borsa)
    for k, t, n in bayat_kartlar(open(a.site + '/borsa.html', encoding='utf-8').read(), a.tarih):
        print('::warning::borsa %s kartı yenilenmiyor: son bülten %s (%s gün önce)' % (k, t or 'okunamadı', n))
    return 0 if (hal or borsa) else 2


if __name__ == '__main__':
    sys.exit(main())
