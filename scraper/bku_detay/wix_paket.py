"""detay/*.json -> Wix'e yüklenecek paketler (paket/NNN.txt, ExecuteWixAPI 'files' biçimi).
Her satır bir BKÜ tavsiyesi (ürün + bitki + zararlı + doz). _id = "bt-<BKÜ tavsiye no>" (tekrar yüklemek güvenli).
Kullanım: python3 wix_paket.py [paket_boyu]   -> yuklendi.txt'de olan bkuId'ler atlanır."""
import json, glob, os, re, sys, html
D = os.path.abspath(os.environ.get('CIKTI') or os.path.dirname(os.path.abspath(__file__)))
N = int(sys.argv[1]) if len(sys.argv) > 1 else 1500
if N <= 0:
    raise SystemExit('paket_boyu pozitif olmalı; mevcut paketlere dokunulmadı')
L = {x['id']: x for x in json.load(open(os.path.join(D, 'liste.json')))['kayitlar']}
done = set(open(os.path.join(D, 'yuklendi.txt')).read().split()) if os.path.exists(os.path.join(D, 'yuklendi.txt')) else set()
def temiz(s):
    s = re.sub(r'<br\s*/?>|</p>', '\n', s or '', flags=re.I)
    s = html.unescape(re.sub(r'<[^>]+>', '', s))
    return re.sub(r'[ \t\r]+', ' ', re.sub(r'\n\s*\n+', '\n', s)).strip()
def ad(s): return re.sub(r'\s*\((İTHAL|İMAL)\)\s*$', '', (s or '').strip())
rows, ids = [], []
for f in sorted(glob.glob(os.path.join(D, 'detay', '*.json')), key=lambda p: int(os.path.basename(p)[:-5])):
    d = json.load(open(f))
    if str(d['id']) in done: continue
    k = L.get(d['id'], {})
    ids.append(str(d['id']))
    for r in d['satirlar']:
        phi = temiz(r.get('ilacHasatArasiSure'))
        # Koşullu/aralıklı süreleri tek sayıya indirgeme; özgün phi korunur.
        m = re.fullmatch(r'(\d+)\s*gün', phi, flags=re.I)
        it = {
            'id': 'bt-%d' % r['id'],
            'licenseNo': str(d['ruhsatNo']), 'bkuId': d['id'], 'productName': ad(k.get('compoundName')),
            'crop': temiz(r.get('bitkiAdi')), 'pest': temiz(r.get('zararliAdi')), 'pestLatin': temiz(r.get('zararliLatinceAdi')),
            'dose': temiz(r.get('dozu')), 'phi': phi, 'recommendationStatus': temiz(r.get('tavsiyeDurumu')),
            'recommendationDate': (r.get('tavsiyeTarihi') or '')[:10], 'source': 'BKÜ',
            'sourceUrl': 'https://bku.tarimorman.gov.tr/BKURuhsat/Details/%d' % d['id'],
        }
        if m: it['phiDays'] = int(m.group(1))
        rows.append({k2: v for k2, v in it.items() if v not in ('', None)})
os.makedirs(os.path.join(D, 'paket'), exist_ok=True)
for f in glob.glob(os.path.join(D, 'paket', '*.txt')): os.remove(f)
n = 0
for i in range(0, len(rows), N):
    n += 1
    with open(os.path.join(D, 'paket', '%03d.txt' % n), 'w') as fh:
        fh.write('=== FILE: rows.json ===\n' + json.dumps(rows[i:i + N], ensure_ascii=False) + '\n')
open(os.path.join(D, 'paket', 'urunler.txt'), 'w').write('\n'.join(ids))
print('ürün', len(ids), 'satır', len(rows), 'paket', n, 'boyut', sum(os.path.getsize(p) for p in glob.glob(os.path.join(D, 'paket', '0*.txt'))))
