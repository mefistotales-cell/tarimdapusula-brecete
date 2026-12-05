"""worker.js içindeki gömülü dosyaları bir site klasörüyle günceller (kod aynı kalır, yeni dosyalar eklenir).
Kullanım: python3 -I varlik_yama.py <kaynak-worker.js> <site-klasoru> <cikti-worker.js>"""
import sys,os,json,base64
TUR={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp'}
METIN={'.html','.js','.css','.json','.xml','.txt','.svg'}
k,kok,h=sys.argv[1:4]; L=open(k,encoding='utf-8').read().split('\n')
i=[n for n,x in enumerate(L) if x.startswith('var VARLIKLAR = ')][0]; v=json.loads(L[i][16:].rstrip().rstrip(';'))
deg=0
for d,_,fs in os.walk(kok):
  for a in fs:
    y=os.path.join(d,a); g='/'+os.path.relpath(y,kok); uz=os.path.splitext(a)[1].lower(); b=open(y,'rb').read()
    e=v.get(g); t=e['t'] if e else TUR.get(uz,'application/octet-stream')
    yeni={'t':t,'s':b.decode('utf-8')} if ((e and 's' in e) or (not e and uz in METIN)) else {'t':t,'b':base64.b64encode(b).decode()}
    if yeni!=e: v[g]=yeni; deg+=1
L[i]='var VARLIKLAR = '+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';'
open(h,'w',encoding='utf-8').write('\n'.join(L)); print('değişen/eklenen dosya:',deg,'toplam',len(v))
