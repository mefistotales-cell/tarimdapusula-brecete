"""Canlı Worker kodundaki VARLIKLAR'ı cikti/ klasörüyle değiştirir; /hal/adana yönlendirmesini kaldırır."""
import sys,os,json,base64
kaynak_kod,kok,hedef=sys.argv[1],sys.argv[2],sys.argv[3]
L=open(kaynak_kod,encoding='utf-8').read().split('\n')
govde=L[3:]
while govde and not govde[-1].strip().startswith('//# sourceMappingURL'): govde.pop()
idx=[i for i,x in enumerate(govde) if x.startswith('var VARLIKLAR = ')][0]
eski=json.loads(govde[idx][len('var VARLIKLAR = '):].rstrip().rstrip(';'))
TUR={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.webp':'image/webp'}
METIN={'.html','.js','.css','.json','.xml','.txt','.svg'}
v={}
for d,_,fs in os.walk(kok):
    for a in fs:
        y=os.path.join(d,a); g='/'+os.path.relpath(y,kok); uz=os.path.splitext(a)[1].lower()
        t=eski[g]['t'] if g in eski else TUR.get(uz,'application/octet-stream'); b=open(y,'rb').read()
        v[g]={'t':t,'s':b.decode('utf-8')} if ('s' in eski.get(g,{}) or (g not in eski and uz in METIN)) else {'t':t,'b':base64.b64encode(b).decode()}
assert all(k in v for k in eski)
govde[idx]='var VARLIKLAR = '+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';'
out='\n'.join(govde)+'\n'
for r in ['  "/hal/adana": "/borsa.html",\n','  "/hal/adana.html": "/borsa.html",\n','  "/hal/adana/index.html": "/borsa.html",\n']:
    out=out.replace(r,'')
open(hedef,'w',encoding='utf-8').write(out); print('dosya',len(v),'eski',len(eski))
