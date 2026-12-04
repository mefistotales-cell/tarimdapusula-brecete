import os,io,json,sys
import numpy as np
from PIL import Image
def uniform_filter(x,k):
    pad=k//2
    xp=np.pad(x,pad,mode='reflect')
    c=np.cumsum(np.cumsum(xp,0),1)
    c=np.pad(c,((1,0),(1,0)))
    H,W=x.shape
    s=c[k:k+H,k:k+W]-c[:H,k:k+W]-c[k:k+H,:W]+c[:H,:W]
    return s/(k*k)
B='/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/once/assets-dagitilan/img'
def ssim(a,b):
    a=a.astype(np.float64); b=b.astype(np.float64)
    C1=(0.01*255)**2; C2=(0.03*255)**2
    mu_a=uniform_filter(a,7); mu_b=uniform_filter(b,7)
    saa=uniform_filter(a*a,7)-mu_a**2; sbb=uniform_filter(b*b,7)-mu_b**2; sab=uniform_filter(a*b,7)-mu_a*mu_b
    s=((2*mu_a*mu_b+C1)*(2*sab+C2))/((mu_a**2+mu_b**2+C1)*(saa+sbb+C2))
    return float(s.mean())
def psnr(a,b):
    m=np.mean((a.astype(np.float64)-b.astype(np.float64))**2); return 99 if m==0 else 10*np.log10(255**2/m)
files=[f for f in sorted(os.listdir(B)) if os.path.getsize(f'{B}/{f}')>=150000]
res={}
for f in files:
    p=f'{B}/{f}'; orig=os.path.getsize(p)
    im=Image.open(p); im.load()
    rgb=im.convert('RGB'); ref=np.asarray(rgb.convert('L'))
    refc=np.asarray(rgb)
    row={'orig':orig,'size':im.size,'mode':im.mode,'tries':{}}
    for q in (84,80,76,72):
        buf=io.BytesIO(); rgb.save(buf,'WEBP',quality=q,method=6)
        d=Image.open(io.BytesIO(buf.getvalue())).convert('RGB')
        row['tries'][q]=(len(buf.getvalue()),round(ssim(ref,np.asarray(d.convert('L'))),4),round(psnr(refc,np.asarray(d)),1))
    res[f]=row
    print(f,orig,im.size,im.mode,{q:v for q,v in row['tries'].items()},flush=True)
json.dump(res,open('resim-deneme.json','w'),indent=0)
