import os,re,json,shutil
SRC='/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/sonra-assets'
DST='/workspace/saygitarim-seo-2026-12-04/uygula2/yeni-assets'
if os.path.exists(DST): shutil.rmtree(DST)
shutil.copytree(SRC,DST)
IG='https://www.instagram.com/mza.atolye/'
WA="        <li><a href=\"https://wa.me/905313050091\">WhatsApp'tan yazın</a></li>\n"
n=0
for r,_,fs in os.walk(DST):
    for f in fs:
        if not f.endswith('.html'): continue
        p=os.path.join(r,f); t=open(p,encoding='utf8').read()
        if WA in t:
            assert t.count(WA)==1,p
            t=t.replace(WA,WA+f'        <li><a href="{IG}">Instagram</a></li>\n'); n+=1
        if p.endswith('/index.html') and r==DST:
            old='"addressCountry": "TR"}}, {"@type": "WebSite"'
            assert t.count(old)==1
            new='"addressCountry": "TR"}, "openingHoursSpecification": {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "17:00"}, "sameAs": ["'+IG+'"]}, {"@type": "WebSite"'
            t=t.replace(old,new)
        open(p,'w',encoding='utf8').write(t)
print('footer',n)
