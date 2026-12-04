import re,json,os
from bs4 import BeautifulSoup
B='/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/once/assets-dagitilan'
def soup(p): return BeautifulSoup(open(B+p,encoding='utf8').read(),'lxml')
# fragment -> product url
frag={}   # 'https://www.saygitarim.com/dekorasyon.html#x' -> '/dekor/x.html'
prod_h1={}
for d in ['buket','dekor','gelin','davetiye','demet']:
    for f in os.listdir(f'{B}/{d}'):
        s=soup(f'/{d}/{f}'); prod_h1[f'/{d}/{f}']=s.h1.get_text(strip=True)
for page in ['/index.html','/dekorasyon.html','/gelin-buketleri.html','/davetiyeler.html']:
    s=soup(page)
    for el in s.select('[id]'):
        pu=None
        for a in el.find_all('a',href=True):
            if re.match(r'^/(buket|dekor|gelin|davetiye|demet)/[^#]+\.html$',a['href']): pu=a['href']; break
        if pu: frag[(page,el['id'])]=pu
json.dump({f'{k[0]}#{k[1]}':v for k,v in frag.items()},open('frag.json','w'),ensure_ascii=False,indent=0)
json.dump(prod_h1,open('prod_h1.json','w'),ensure_ascii=False,indent=0)
print(len(frag),len(prod_h1))
