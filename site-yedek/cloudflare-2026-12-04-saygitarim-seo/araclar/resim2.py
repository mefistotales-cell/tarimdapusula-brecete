import os,io,json,shutil
import numpy as np
from PIL import Image
exec(open('resim.py').read().split("files=[f for f")[0])
SRC='/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/once/assets-dagitilan/img'
OUT='/workspace/saygitarim-seo-2026-12-04/uygula/yeni-img'
os.makedirs(OUT,exist_ok=True)
files=[f for f in sorted(os.listdir(SRC)) if os.path.getsize(f'{SRC}/{f}')>=150000]
rep={}; tot0=tot1=0
for f in files:
    p=f'{SRC}/{f}'; orig=os.path.getsize(p)
    im=Image.open(p); im.load(); rgb=im.convert('RGB')
    ref=np.asarray(rgb.convert('L')); refc=np.asarray(rgb)
    best=None
    for q in (82,80,78,76,74,72,70):
        buf=io.BytesIO(); rgb.save(buf,'WEBP',quality=q,method=6)
        b=buf.getvalue()
        d=Image.open(io.BytesIO(b)).convert('RGB')
        s=ssim(ref,np.asarray(d.convert('L'))); ps=psnr(refc,np.asarray(d))
        if s>=0.985 and ps>=38.0 and len(b)<=0.92*orig:
            if best is None or len(b)<best[1]: best=(q,len(b),b,round(s,4),round(float(ps),1))
    if best:
        open(f'{OUT}/{f}','wb').write(best[2]); rep[f]={'orig':orig,'new':best[1],'q':best[0],'ssim':best[3],'psnr':best[4]}; tot1+=best[1]
    else:
        rep[f]={'orig':orig,'new':orig,'kept':True}; tot1+=orig
    tot0+=orig
    print(f,rep[f],flush=True)
print('toplam',tot0,tot1,tot0-tot1,round(100*(tot0-tot1)/tot0,1),'%')
json.dump(rep,open('resim-rapor.json','w'),ensure_ascii=False,indent=1)
