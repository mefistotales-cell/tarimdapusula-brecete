#!/usr/bin/env python3
"""Çukurova Defteri yazı başına 1200x630 paylaşım kartı (og:image). Yalnız başlık, kategori ve tarih yazılır; başka içerik eklenmez.
Kullanım: python3 og_kart.py cikti_klasoru   (kayıtlar aşağıdaki KAYITLAR listesinden)"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
W, H = 1200, 630
FONT = Path(__file__).parent
KAGIT=(246,242,232); MUREKKEP=(27,38,31); SOLUK=(90,102,93); CIZGI=(214,205,182); YESIL=(31,77,46); KIREMIT=(162,53,42); HASAT=(200,144,46)
def f(n,s): return ImageFont.truetype(str(FONT/n), s)
def tr_upper(s): return s.translate(str.maketrans({"i":"İ","ı":"I","ş":"Ş","ğ":"Ğ","ü":"Ü","ö":"Ö","ç":"Ç"})).upper()
def wrap(d,t,font,mw):
    out=[];cur=''
    for w in t.split():
        x=w if not cur else cur+' '+w
        if d.textlength(x,font=font)<=mw: cur=x
        else: out.append(cur); cur=w
    if cur: out.append(cur)
    return out
def kart(baslik, kategori, tarih, yol):
    img=Image.new('RGB',(W,H),KAGIT); d=ImageDraw.Draw(img)
    m=26
    d.rectangle([m,m,W-m,H-m],outline=MUREKKEP,width=3); d.rectangle([m+9,m+9,W-m-9,H-m-9],outline=MUREKKEP,width=1)
    x0,x1=64,W-64
    d.text((x0,58),"ÇUKUROVA DEFTERİ",font=f("InstrumentSans-700.ttf",24),fill=HASAT)
    d.line([(x0,96),(x1,96)],fill=MUREKKEP,width=3); d.line([(x0,101),(x1,101)],fill=MUREKKEP,width=1)
    d.text((x0,128),tr_upper(kategori)+"  ·  "+tarih.upper(),font=f("InstrumentSans-700.ttf",22),fill=KIREMIT)
    yb_ust=H-92
    size=92
    while True:
        tf=f("Fraunces-700.ttf",size); L=wrap(d,baslik,tf,x1-x0)
        if len(L)<=3 or size<=48: break
        size-=2
    blok=len(L)*int(size*1.16)+30
    y=160+max(0,(yb_ust-160-blok)//2)
    for l in L:
        d.text((x0,y),l,font=tf,fill=MUREKKEP); y+=int(size*1.16)
    d.line([(x0,y+14),(x0+170,y+14)],fill=HASAT,width=4)
    yb=H-92
    d.line([(x0,yb),(x1,yb)],fill=MUREKKEP,width=1); d.line([(x0,yb+5),(x1,yb+5)],fill=MUREKKEP,width=3)
    d.text((x0,yb+22),"cukurovadefteri.com",font=f("InstrumentSans-500.ttf",24),fill=YESIL)
    img.save(yol,'JPEG',quality=84,optimize=True,progressive=True)
KAYITLAR=[
 ("2026-12-04-turkiye-ve-dunya-tarim-gundemi-narenciye-ihracat","4 Aralık tarım gündemi: yaş meyve sebze ihracatı yüzde 30,7 düştü","Destekler ve Mevzuat","4 Aralık 2026"),
 ("2026-12-04-narenciye-meclis-arastirma-onerisi","Narenciye fiyatları ve ihracatı: Meclis araştırma önerisi reddedildi","Destekler ve Mevzuat","4 Aralık 2026"),
 ("2026-12-04-tim-yas-meyve-sebze-ihracat-kasim","Yaş meyve sebze ihracatı kasımda yüzde 30,7 düştü","Sorunlar","4 Aralık 2026"),
 ("2026-12-04-rusya-bugday-ihracat-turkiye-ithalat","Rusya buğday ihracatı 34,4 milyon ton, Türkiye ithalatı düştü","Dünyadan","4 Aralık 2026"),
 ("2026-12-04-fao-gubre-fiyatlari-fosfat-azot","FAO gübre fiyatları: fosfat yüksek, azot geriledi","Dünyadan","4 Aralık 2026"),
]
if __name__=="__main__":
    out=Path(sys.argv[1]); out.mkdir(parents=True,exist_ok=True)
    for i,b,k,t in KAYITLAR:
        kart(b,k,t,out/(i+".jpg")); print(i, (out/(i+".jpg")).stat().st_size)
