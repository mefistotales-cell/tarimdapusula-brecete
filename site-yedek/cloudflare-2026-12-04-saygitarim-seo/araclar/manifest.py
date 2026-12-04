import os,json,base64
from blake3 import blake3
R='/workspace/saygitarim-seo-2026-12-04/uygula/yeni-assets'
O='/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/once/assets-dagitilan'
prev=json.load(open('/workspace/seo-uygula-2026-12-03/out/saygi-manifest.json'))
def h(p):
    b=open(p,'rb').read(); ext=os.path.splitext(p)[1][1:]
    return blake3((base64.b64encode(b).decode()+ext).encode()).hexdigest()[:32],len(b),b
man={};old={};up={}
for root,_,fs in os.walk(R):
    for f in fs:
        p=os.path.join(root,f); rel=p[len(R):]
        hh,sz,b=h(p); man[rel]={'hash':hh,'size':sz}
        ho,_,_=h(O+rel); old[rel]=ho
        if hh!=ho:
            mt={'.html':'text/html','.webp':'image/webp','.css':'text/css','.txt':'text/plain'}[os.path.splitext(p)[1]]
            up[hh]=[base64.b64encode(b).decode(),mt]
mism=[k for k in old if prev.get(k,{}).get('hash')!=old[k]]
print('files',len(man),'changed',len(up),'old-tree hash != 12-03 manifest:',len(mism),mism[:5])
json.dump(man,open('manifest-yeni.json','w')); json.dump(up,open('upload-yeni.json','w'))
print(sum(len(v[0]) for v in up.values()))
