"""Yazıları canlı kopyaya ekler: sayfa (üretilmiş HTML), icerik.json, sitemap.xml, statik.js.
python3 -I haber_ekle.py <site> <icerik-kaynak.json> <sayfa-klasoru> <id>..."""
import json,sys,os,shutil
kok,kaynak,sayfa,ids=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4:]
src={y['id']:y for y in json.load(open(kaynak))['yazilar']}
p=os.path.join(kok,'haber/icerik.json'); d=json.load(open(p))
var={y['id'] for y in d['yazilar']}
yeni=[src[i] for i in ids if i not in var]
d['yazilar']=sorted(yeni+d['yazilar'],key=lambda y:y['tarih'],reverse=True)
d['guncelleme']='2026-12-05'
json.dump(d,open(p,'w'),ensure_ascii=False,indent=2); open(p,'a').write('\n')
sm=open(os.path.join(kok,'sitemap.xml')).read(); st=open(os.path.join(kok,'haber/statik.js')).read()
for y in yeni:
    shutil.copy(os.path.join(sayfa,y['id']+'.html'),os.path.join(kok,'yazi',y['id']+'.html'))
    u='https://www.cukurovadefteri.com/yazi/%s.html'%y['id']
    if u not in sm: sm=sm.replace('</urlset>','<url><loc>%s</loc><lastmod>%s</lastmod></url>\n</urlset>'%(u,y['tarih']))
    if '"%s":1'%y['id'] not in st: st=st.replace('"yazi":{','"yazi":{"%s":1,'%y['id'],1)
open(os.path.join(kok,'sitemap.xml'),'w').write(sm); open(os.path.join(kok,'haber/statik.js'),'w').write(st)
print('eklendi',[y['id'] for y in yeni])
