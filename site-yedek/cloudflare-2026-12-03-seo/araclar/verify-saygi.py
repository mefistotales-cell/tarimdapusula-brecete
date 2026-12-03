import json,re,os,sys
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request,urlopen
R='/workspace/seo-uygula-2026-12-03/out/saygi-assets'
man=json.load(open('out/saygi-manifest.json'))
def get(p):
    for i in range(3):
        try:
            r=urlopen(Request('https://www.saygitarim.com'+p+('?cb=%d'%i if p.endswith(('.html','.xml','.txt')) else ''),headers={'User-Agent':'Mozilla/5.0 (verify)','Accept-Encoding':'identity'}),timeout=30)
            return p,r.status,r.read()
        except Exception as e: err=str(e)
    return p,0,err.encode()
bad=[];ld=0;tw=0
with ThreadPoolExecutor(8) as ex:
    for p,st,b in ex.map(get,list(man)):
        if st!=200 or b!=open(R+p,'rb').read(): bad.append((p,st))
        if p.endswith('.html') and st==200:
            h=b.decode()
            for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S): json.loads(s); ld+=1
            if 'twitter:image' in h: tw+=1
print('mismatch',bad,'ld blocks ok',ld,'pages with twitter:image',tw)
for p,code in [('/yok-boyle-sayfa',404),('/index.html',301),('/saygi',301)]:
    import urllib.request
    class NR(urllib.request.HTTPRedirectHandler):
        def redirect_request(self,*a,**k): return None
    try: urllib.request.build_opener(NR).open('https://www.saygitarim.com'+p); print(p,200)
    except Exception as e: print(p,getattr(e,'code',e))
