import os,json,base64,sys
from blake3 import blake3
R='/workspace/seo-uygula-2026-12-03/out/saygi-assets'
O='/workspace/site-yedek/cloudflare-2026-12-03-seo/saygitarim/assets'
def h(p):
    b=open(p,'rb').read(); ext=os.path.splitext(p)[1][1:]
    return blake3((base64.b64encode(b).decode()+ext).encode()).hexdigest()[:32],len(b),b
man={};old={};up={}
for root,_,fs in os.walk(R):
    for f in fs:
        p=os.path.join(root,f); rel=p[len(R):]
        hh,sz,b=h(p); man[rel]={'hash':hh,'size':sz}
        ho,_,_=h(os.path.join(O,rel[1:])); old[rel]=ho
        if hh!=ho: up[hh]=base64.b64encode(b).decode()
json.dump(man,open('out/saygi-manifest.json','w'))
json.dump(up,open('out/saygi-upload.json','w'))
print(len(man),'files; changed',len(up))
