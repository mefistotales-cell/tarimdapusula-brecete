# -*- coding: utf-8 -*-
import csv, re, sys, collections
sys.path.insert(0, '/tmp/claude-0/s/067563316851/scratchpad/rep')
from prov import R, REGIONS
import texts

BASE = '/home/user/tarimdapusula-brecete/'
NOTES = BASE + 'research_notes/Türkiye 81 il ekim takvimi/'
IL = list(csv.DictReader(open(BASE + 'reports/ekim_takvimi_veri/ekim_takvimi_il_satirlari.csv')))
U1 = list(csv.DictReader(open(BASE + 'reports/ekim_takvimi_veri/ekim_takvimi_ulusal_1.csv')))
TG = list(csv.DictReader(open(NOTES + 'tagem_2017_ekim_donemleri.csv')))
TAGEM_URL = 'https://www.tarimorman.gov.tr/TAGEM/Belgeler/yayin/Tu%CC%88rkiyede%20Sulanan%20Bitkilerin%20Bitki%20Su%20Tu%CC%88ketimleri.pdf'

# zone map
ZMAP = {}
for line in open(NOTES + 'tagem_2017_il_iklim_bolgesi.txt'):
    if ':' in line:
        k, v = line.split(':', 1)
        ZMAP[k.strip()] = re.findall(r'BLG_(\d+)\((\d+)\)', v)
ZNAME = {}
TZ = collections.defaultdict(dict)
for t in TG:
    b = t['bolge']; n = int(b.split('.')[0]); ZNAME[n] = b.split('.', 1)[1].strip()
    TZ[n][t['urun']] = (t['ekim_dikim'], t['vejetasyon'])
AYLAR = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık']
def dec(s):
    m = re.match(r'\s*(\w+)\s*-\s*(I{1,3})', s)
    if not m: return s
    d = {'I':1,'II':11,'III':21}[m.group(2)]
    return f"{m.group(1)}-{m.group(2)} ({d} {m.group(1)})"
TCROPS = [('buğday (kışlık)','buğday kışlık'),('arpa (kışlık)','arpa kışlık'),('mısır (dane)','dane mısır'),
          ('ayçiçeği','ayçiçeği'),('pamuk','pamuk'),('şekerpancarı','şeker pancarı'),('patates','patates'),
          ('çeltik','çeltik'),('fasülye (kuru)','kuru fasulye'),('nohut (yazlık)','nohut yazlık')]
def zone_line(n):
    parts = []
    for k, lab in TCROPS:
        if k in TZ[n]:
            e, v = TZ[n][k]
            parts.append(f"{lab} {dec(e)}, {v} g")
    return '; '.join(parts)

def missing(v):
    v = (v or '').strip()
    return (not v) or v.lower().startswith(('kaynak','tarih görülemedi')) or v in ('-', '–', 'belirtilmemiş', 'belirtilmemis')
def cell(a, b):
    a = (a or '').strip(); b = (b or '').strip()
    extra = ''
    for v in (a, b):
        m = re.match(r'kaynak bulunamadı\s*\((.*)\)', v)
        if m: extra = f" ({m.group(1)})"
    ma, mb = missing(a), missing(b)
    if ma and mb: return '–' + extra
    if ma: return '– … ' + b
    if mb: return a + ' … –' if a else '–'
    if a == b: return a
    return f"{a} – {b}"
def esc(s): return (s or '').replace('|', '/').replace('\n', ' ').strip()
def trunc(s, n):
    s = esc(s)
    return s if len(s) <= n else s[:n-1].rstrip() + '…'
TURLBL = {'resmi':'resmi','akademik':'akademik','haber':'haber','video':'video','diger':'diğer','borsa_birlik':'borsa/birlik','':'?'}
def label(row):
    d = row['dogrulama']; t = TURLBL.get(row['kaynak_turu'], row['kaynak_turu'])
    if d.startswith('belgeden'): return f"**doğrulandı** ({t})"
    if d == 'erisilemedi': return f"erişilemedi ({t})"
    return f"_doğrulanmadı: {t}_"
def src(row):
    k = trunc(row['kaynak_kurum'] or row['kaynak_turu'] or 'kaynak', 60)
    u = row['kaynak_url'].strip()
    if u.startswith('http'): return f"[{k}]({u.replace(' ', '%20').replace(')', '%29').replace('(', '%28')})"
    return k + (f" ({esc(u)})" if u else '')

def plaka(x):
    try: return int(x)
    except: return -1
BY = collections.defaultdict(list)
for x in IL: BY[plaka(x['plaka'])].append(x)

def istagem(x): return x['kaynak_kurum'].startswith('TAGEM')
def hasdate(x): return any(not missing(x[k]) for k in ('ekim_baslangic','ekim_bitis','hasat_baslangic','hasat_bitis'))
REGIONAL_KEYS = ('Marmara Bölgesi geneli', 'Türkiye geneli (3 sürgün)', 'Trakya geneli', 'Trakya;', 'Trakya-Marmara', 'Trakya')
def regional(x):
    k = x['ilce_veya_kosul']
    return k.startswith(('Marmara Bölgesi geneli', 'Türkiye geneli', 'Trakya'))

stats = {}
def table(rows):
    out = ['| Ürün | Dönem | Ekim/dikim | Hasat | İlçe / koşul | Alıntı (kısaltılmış) | Kaynak | Durum |',
           '|---|---|---|---|---|---|---|---|']
    for x in rows:
        kos = re.sub(r'^\[DOĞRULANDI\]\s*', '', x['ilce_veya_kosul'])
        out.append('| ' + ' | '.join([esc(x['urun']), esc(x['donem_tipi']), esc(cell(x['ekim_baslangic'], x['ekim_bitis'])),
            esc(cell(x['hasat_baslangic'], x['hasat_bitis'])), trunc(kos, 110), trunc(x['alinti'], 150), src(x), label(x)]) + ' |')
    return '\n'.join(out)

def tagem_csv_block(rows):
    g = collections.OrderedDict()
    for x in rows:
        m = re.search(r'iklim bölgesi ([^;]+)', x['ilce_veya_kosul'])
        z = m.group(1).strip() if m else 'bölge?'
        rest = x['ilce_veya_kosul'].split(';')
        loc = ''
        for r_ in rest[2:]:
            if r_.strip(): loc = r_.strip(); break
        key = z + (f" — {loc}" if loc else '')
        g.setdefault(key, []).append(f"{x['urun'].replace('_',' ')} ({x['donem_tipi'].replace('_',' ')}) {x['ekim_baslangic'].replace(' (on günlük dönem)','')}")
    out = []
    for k, v in g.items():
        out.append(f"  - {trunc(k,140)}: " + '; '.join(v))
    return '\n'.join(out)

def province(pl):
    ad, key, ana, eksik = R[pl]
    rows = BY[pl]
    tg = [x for x in rows if istagem(x)]
    dated = [x for x in rows if not istagem(x) and hasdate(x)]
    nodate = [x for x in rows if not istagem(x) and not hasdate(x)]
    ver = [x for x in dated if x['dogrulama'].startswith('belgeden')]
    ver_local = [x for x in ver if not regional(x)]
    stats[pl] = dict(ad=ad, ver=len(ver), ver_local=len(ver_local), tagem=len(tg),
                     unver=len([x for x in dated if not x['dogrulama'].startswith('belgeden')]))
    L = [f"### {pl:02d} {ad}", '']
    L.append(f"**Ana ürünler.** {ana}")
    L.append('')
    zs = ZMAP.get(key, [])
    zdesc = ', '.join(f"BLG_{z} {ZNAME[int(z)]} ({c} istasyon)" for z, c in zs)
    L.append(f"**TAGEM–DSİ 2017 iklim bölgesi.** {zdesc} ([TAGEM/DSİ 2017]({TAGEM_URL})). Sulu tarım su tüketimi hesabı için temsili ekim-dikim dönemi ve vejetasyon süresi (gün); hasat tarihi değildir:")
    seen = set()
    for z, c in zs:
        n = int(z)
        if n in seen: continue
        seen.add(n)
        L.append(f"- BLG_{z}: {zone_line(n)}")
    if tg:
        L.append(f"- İl CSV'sindeki TAGEM satırları ({len(tg)} satır; il ve ilçe istasyonlarının bölgesine göre, tümü yalnızca ekim başlangıç on günlüğü):")
        L.append(tagem_csv_block(tg))
    L.append('')
    if dated:
        L.append(f"**Kaynaklı ekim/hasat pencereleri** ({len(ver)} belgeden doğrulanmış, {len(dated)-len(ver)} doğrulanmamış/erişilemeyen satır):")
        L.append('')
        L.append(table(dated))
        L.append('')
    else:
        L.append("**Kaynaklı ekim/hasat pencereleri.** Kaynak bulunamadı: bu il için TAGEM bölge katmanı dışında tarih içeren hiçbir satır yok.")
        L.append('')
    if nodate:
        items = []
        for x in nodate:
            items.append(f"{esc(x['urun'])}: {trunc(re.sub(r'^\[[^\]]*\]\s*','',x['ilce_veya_kosul']) or x['alinti'],120)} ({label(x)}{', ' + src(x) if x['kaynak_url'].startswith('http') else ''})")
        L.append("**Tarih içermeyen kayıtlar / kaynak bulunamadı notları.** " + ' · '.join(items))
        L.append('')
    if ver and not ver_local:
        L.append("_Not: Bu ildeki doğrulanmış tarihlerin tamamı bölge veya ülke geneli ifadelerdir (Marmara/Trakya geneli TTAE ya da ulusal TEPGE); ile özgü değildir._")
        L.append('')
    L.append(f"**Eksikler.** {eksik}")
    L.append('')
    return '\n'.join(L)

body = []
for reg, pls in REGIONS:
    body.append(f"## {reg} ({len(pls)} il)\n")
    body.append(texts.REGION_INTRO[reg] + '\n')
    for pl in pls: body.append(province(pl))
PROV = '\n'.join(body)

# regional (plaka 0) rows
reg0 = BY[0] + BY[-1]
REG0 = table([x for x in reg0 if hasdate(x)])
# ulusal_1 table
def u1table():
    out = ['| Kapsam | Bölge | Ürün | Dönem | Ekim/dikim | Hasat | Koşul | Kaynak | Durum |','|---|---|---|---|---|---|---|---|---|']
    for x in U1:
        r = dict(x); r['kaynak_kurum'] = x['kaynak_kurum']
        out.append('| ' + ' | '.join([esc(x['kapsam(ulusal/bolge)']), esc(x['bolge']), esc(x['urun']), esc(x['donem_tipi']),
            esc(cell(x['ekim_baslangic'], x['ekim_bitis'])), esc(cell(x['hasat_baslangic'], x['hasat_bitis'])),
            trunc(x['kosul'], 80), src(x), label(x)]) + ' |')
    return '\n'.join(out)
# TAGEM zone table (all 29)
def tagem_table():
    hdr = ['Bölge'] + [lab for _, lab in TCROPS]
    out = ['| ' + ' | '.join(hdr) + ' |', '|' + '---|' * len(hdr)]
    for n in sorted(TZ):
        row = [f"{n}. {ZNAME[n]}"]
        for k, _ in TCROPS:
            row.append(f"{TZ[n][k][0]} / {TZ[n][k][1]}" if k in TZ[n] else '')
        out.append('| ' + ' | '.join(row) + ' |')
    return '\n'.join(out)

# statistics
n_ver = [pl for pl in stats if stats[pl]['ver'] > 0]
n_local = [pl for pl in stats if stats[pl]['ver_local'] > 0]
n_regonly = [pl for pl in stats if stats[pl]['ver'] > 0 and stats[pl]['ver_local'] == 0]
n_tagemonly = [pl for pl in stats if stats[pl]['ver'] == 0 and stats[pl]['tagem'] > 0]
n_none = [pl for pl in stats if stats[pl]['ver'] == 0 and stats[pl]['tagem'] == 0]
def names(lst): return ', '.join(f"{R[p][0]}" for p in sorted(lst, key=lambda p: R[p][0]))
ST = dict(ver=len(n_ver), local=len(n_local), regonly=len(n_regonly), tagemonly=len(n_tagemonly), none=len(n_none),
          regonly_names=names(n_regonly), tagemonly_names=names(n_tagemonly), none_names=names(n_none),
          local_names=names(n_local), nover=81-len(n_ver))
# overview table
def overview():
    out = ['| Plaka | İl | Bölge | Doğrulanmış tarihli satır (ile özgü) | Doğrulanmamış tarihli satır | İl CSV TAGEM satırı | TAGEM bölgesi |', '|---|---|---|---|---|---|---|']
    for reg, pls in REGIONS:
        for pl in sorted(pls):
            s = stats[pl]; key = R[pl][1]
            zs = ', '.join(f"BLG_{z}" for z, c in ZMAP.get(key, []))
            out.append(f"| {pl:02d} | {s['ad']} | {reg.replace(' Bölgesi','')} | {s['ver']} ({s['ver_local']}) | {s['unver']} | {s['tagem']} | {zs} |")
    return '\n'.join(out)

doc = texts.build(ST, PROV, REG0, u1table(), tagem_table(), overview())

# kaynakça: collect all URLs in order
urls = []
for m in re.finditer(r'\]\((https?://[^)\s]+)\)', doc):
    u = m.group(1)
    if u not in urls: urls.append(u)
# metadata from CSVs
meta = {}
def norm(u): return u.replace(' ', '%20').replace(')', '%29').replace('(', '%28')
for x in IL:
    u = norm(x['kaynak_url'].strip())
    if u.startswith('http') and u not in meta: meta[u] = (x['kaynak_kurum'], x['kaynak_turu'], x['dogrulama'], x['erisim_tarihi'])
for x in U1:
    u = norm(x['kaynak_url'].strip())
    if u.startswith('http') and u not in meta: meta[u] = (x['kaynak_kurum'], x['kaynak_turu'], x['dogrulama'], x['erisim_tarihi'])
def guess(u):
    if 'youtube' in u: return 'video'
    if 'dergipark' in u or 'acikbilim' in u or 'acikders' in u: return 'akademik'
    if 'tarimorman.gov.tr' in u or 'fao.org' in u or 'usda' in u or 'mgm.gov' in u or 'fews.net' in u: return 'resmi'
    if 'itb.org' in u: return 'borsa_birlik'
    return 'haber/diğer'
# link texts for non-CSV URLs
lt = {}
for m in re.finditer(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', doc):
    lt.setdefault(m.group(2), m.group(1))
K = ['| No | Kurum / başlık | Tür | Doğrulama durumu (CSV) | Erişim | URL |', '|---|---|---|---|---|---|']
for i, u in enumerate(urls, 1):
    if u in meta:
        k, t, d, e = meta[u]
        K.append(f"| {i} | {trunc(k,90)} | {TURLBL.get(t,t)} | {d or '–'} | {e or '2026-12-09'} | <{u}> |")
    else:
        K.append(f"| {i} | {trunc(lt.get(u,''),90)} | {guess(u)} | metin içi (notlardan) | 2026-12-09/10 | <{u}> |")
doc = doc.replace('@@KAYNAKCA@@', '\n'.join(K)).replace('@@NKAYNAK@@', str(len(urls)))
open(BASE + 'reports/Türkiye 81 il ekim takvimi.md', 'w').write(doc)
print(len(doc), ST['ver'], ST['local'], ST['regonly'], ST['tagemonly'], ST['none'], len(urls))
print('regonly', ST['regonly_names']); print('tagemonly', ST['tagemonly_names']); print('none', ST['none_names'])
