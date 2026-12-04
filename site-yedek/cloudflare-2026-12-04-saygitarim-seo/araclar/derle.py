import os,re,json,shutil,hashlib,html
SRC='/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/once/assets-dagitilan'
DST='/workspace/saygitarim-seo-2026-12-04/uygula/yeni-assets'
IMG='/workspace/saygitarim-seo-2026-12-04/uygula/yeni-img'
if os.path.exists(DST): shutil.rmtree(DST)
shutil.copytree(SRC,DST)
ROOT='https://www.saygitarim.com'
log=[]
def rd(p): return open(f'{DST}/{p}',encoding='utf8').read()
def wr(p,t): open(f'{DST}/{p}','w',encoding='utf8').write(t)
def rep(t,old,new,n,label):
    c=t.count(old)
    assert c==n,(label,c,n)
    return t.replace(old,new)
# ürün H1 haritası
from bs4 import BeautifulSoup
h1={}
for d in ['buket','dekor','gelin','davetiye','demet']:
    for f in os.listdir(f'{SRC}/{d}'):
        h1[f'/{d}/{f}']=BeautifulSoup(open(f'{SRC}/{d}/{f}',encoding='utf8').read(),'lxml').h1.get_text(strip=True)
# --- CSS
css=rd('css/site.css')
css=rep(css,'--kraft-koyu:#8a6a42;','--kraft-koyu:#8a6a42; --kraft-yazi:#7a5c35;',1,'css-var')
css=rep(css,'text-transform:uppercase;color:var(--kraft-koyu);margin:56px 0 24px','text-transform:uppercase;color:var(--kraft-yazi);margin:56px 0 24px',1,'css-grup')
css=rep(css,'text-transform:uppercase;color:var(--kraft-koyu);margin-top:5px}','text-transform:uppercase;color:var(--kraft-yazi);margin-top:5px}',1,'css-imza')
css=rep(css,'.kart h4 a{text-decoration:none}','.kart h4 a,.kart h3 a{text-decoration:none}',1,'css-h3a')
css=rep(css,'.dv-not{font-size:.9rem;color:#7a7768;','.dv-not{font-size:.9rem;color:#686556;',1,'css-dvnot')
css=rep(css,'.dv-liste li{font-size:.88rem;color:#8a8778;','.dv-liste li{font-size:.88rem;color:#686556;',1,'css-dvli')
css=css.rstrip('\n')+'\n.urun-ad a,.demet h3 a{color:inherit;text-decoration:none}\n.urun-ad a:hover,.demet h3 a:hover{text-decoration:underline;text-underline-offset:.15em}\n'
wr('css/site.css',css)
NEWV=hashlib.sha256(css.encode()).hexdigest()[:8]
# --- sayfa yardımcıları
PAGEDIR={'dekorasyon.html':'dekor','gelin-buketleri.html':'gelin','davetiyeler.html':'davetiye'}
def urun_url(d,slug):
    u=f'/{d}/{slug}.html'; assert u in h1,u; return u
def fix_itemlist(t,fname):
    n=0
    def sub(m):
        nonlocal n
        name,page,frag=m.group(1),m.group(2),m.group(3)
        if page is None: # /#demetler
            u=[k for k,v in h1.items() if k.startswith('/demet/') and v==name]; assert len(u)==1,name; u=u[0]
        else:
            u=urun_url(PAGEDIR[page],frag); assert h1[u]==name,(name,u,h1[u])
        n+=1
        return f'"name": "{name}", "url": "{ROOT}{u}"'
    t=re.sub(r'"name": "([^"]+)", "url": "https://www\.saygitarim\.com/(?:(dekorasyon\.html|gelin-buketleri\.html|davetiyeler\.html)#([a-z0-9-]+)|#demetler)"',sub,t)
    return t,n
def baglayan_kategori(t):
    # <article class="dekor-satir..."> ... <h3 class="urun-ad">Ad</h3> ... <p class="urun-bag"><a href="URL">
    n=0
    def art(m):
        nonlocal n
        a=m.group(0)
        u=re.search(r'<p class="urun-bag"><a href="([^"]+)">',a)
        mh=re.search(r'<h3 class="urun-ad">([^<]+)</h3>',a)
        assert u and mh
        assert html.unescape(mh.group(1))==h1[u.group(1)],(mh.group(1),u.group(1))
        n+=1
        return a.replace(mh.group(0),f'<h3 class="urun-ad"><a href="{u.group(1)}">{mh.group(1)}</a></h3>',1)
    t=re.sub(r'<article class="dekor-satir[^"]*" id="[^"]+">.*?</article>',art,t,flags=re.S)
    return t,n
# --- tüm HTML
htmls=[]
for root,_,fs in os.walk(DST):
    for f in fs:
        if f.endswith('.html'): htmls.append(os.path.relpath(f'{root}/{f}',DST))
htmls.sort()
for p in htmls:
    t=rd(p); o=t
    t=t.replace('/css/site.css?v=72522a0a',f'/css/site.css?v={NEWV}')
    if 'class="dugme dugme-kucuk"' in t:
        t=rep(t,'<a class="dugme dugme-kucuk" href="https://wa.me/905313050091">','<a class="dugme dugme-kucuk" href="https://wa.me/905313050091" aria-label="WhatsApp ile yazın">',1,p+' wa')
    t=t.replace(' aria-label="MZA Kuru Buket Atölyesi, ana sayfa"','')
    # kırıntı: buket ve demet sayfaları, çapaya giden ara basamağı çıkar
    m=re.search(r'\{"@type": "ListItem", "position": 2, "name": "(Buketler|Tek bitkiden demetler)", "item": "https://www\.saygitarim\.com/#(?:buketler|demetler)"\}, \{"@type": "ListItem", "position": 3,',t)
    if m:
        t=t.replace(m.group(0),'{"@type": "ListItem", "position": 2,',1)
    if t!=o: wr(p,t)
# --- ana sayfa
OLD_T='Kuru buket, gelin buketi ve doğal dekor | Saygı Tarım Tarsus'
NEW_T='Kuru çiçek buketi ve kuru gelin buketi | Saygı Tarım Tarsus'
OLD_D="Tarsus&#x27;ta elde bağlanan kuru çiçek buketleri, gelin buketi, saç tacı, kapı süsü ve masa ortası. Çukurova bitkileriyle, boyasız. WhatsApp&#x27;tan sipariş."
NEW_D="Tarsus&#x27;ta elde bağlanan kuru çiçek buketi, kuru gelin buketi, saç tacı, kapı süsü ve masa ortası. Çukurova bitkileriyle, boyasız. WhatsApp&#x27;tan sipariş."
t=rd('index.html')
c=t.count(OLD_T); assert c==2,c  # <title> + og:title
t=t.replace(OLD_T,NEW_T)
c=t.count(OLD_D); print('home desc occurrences',c); assert c in (2,3)
t=t.replace(OLD_D,NEW_D)
t,n=fix_itemlist(t,'index.html'); print('index itemlist fixed',n); assert n==3+28+9
# demet adları
cnt=0
def dem(m):
    global cnt
    slug=m.group(2); u=urun_url('demet',slug); assert h1[u]==html.unescape(m.group(4)),(slug,m.group(4)); cnt+=1
    return f'{m.group(1)}<a href="{u}">{m.group(4)}</a>{m.group(5)}'
t=re.sub(r'(<article class="demet" id="([a-z-]+)">(?:(?!</article>).)*?<h3 style="margin:0">)(([^<]+))(</h3>)',lambda m: dem(type('M',(),{'group':lambda s,i,m=m:{1:m.group(1),2:m.group(2),4:m.group(3),5:m.group(5)}[i]})()),t,flags=re.S)
assert cnt==3,cnt
# h4 -> h3 (H2'den doğrudan inen kartlar)
n4=0
for sid in ('gelin','davetiyeler'):
    i=t.find(f'<section class="bolum" id="{sid}"'); assert i>0,sid
    j=t.find('</section>',i); seg=t[i:j]
    n4+=seg.count('<h4>'); seg=seg.replace('<h4>','<h3>').replace('</h4>','</h3>')
    t=t[:i]+seg+t[j:]
print('h4->h3',n4); 
wr('index.html',t)
# --- kategori sayfaları
KT={'dekorasyon.html':('Kapı süsü, masa ortası ve kuru çiçek ev dekoru | Saygı Tarım','Kuru çiçek kapı süsü, dekorasyon, masa ortası | Saygı Tarım',
      "Çukurova bitkilerinden kapı süsü ve çelenk, masa ortası, şömine rafı süsü, dolap kesesi ve kuru bitkili mumlar. Elde yapılır, boyasızdır. WhatsApp&#x27;tan sipariş.",
      "Çukurova bitkilerinden kuru çiçek kapı süsü, çelenk, masa ortası, şömine rafı süsü, dolap kesesi ve mumlar. Elde yapılır, boyasızdır. WhatsApp&#x27;tan sipariş."),
    'davetiyeler.html':('Kuru bitkili düğün ve nişan davetiyeleri | Saygı Tarım','Kuru çiçekli düğün ve nişan davetiyeleri | Saygı Tarım',
      "MZA ürünlerinin bitkileriyle süslenen el yapımı düğün ve nişan davetiyeleri: preslenmiş nar yaprağı, asma, pamuk, başak, turunç. Hazır olanlar fotoğraflı, diğerleri yakında.",
      "Düğün ve nişan için preslenmiş nar yaprağı, asma, pamuk, başak ve turunçlu el yapımı kuru çiçekli davetiye. Hazır olanlar fotoğraflı, diğerleri yakında."),
    'gelin-buketleri.html':None}
for p,v in KT.items():
    t=rd(p)
    if v:
        ot,nt,od,nd=v
        assert t.count(ot)==2,(p,t.count(ot)); t=t.replace(ot,nt)
        c=t.count(od); assert c in (2,3),(p,c); t=t.replace(od,nd)
    t,n=fix_itemlist(t,p); print(p,'itemlist',n)
    if p!='davetiyeler.html':
        t,n2=baglayan_kategori(t); print(p,'names linked',n2)
    if p=='gelin-buketleri.html':
        a=t.index('<article class="dekor-satir" id="ova-gelini">')
        b=t.index('<article class="dekor-satir ters" id="mini-nedime-buketleri">') if '<article class="dekor-satir ters" id="mini-nedime-buketleri">' in t else t.index('<article class="dekor-satir" id="mini-nedime-buketleri">')
        z=t.rindex('</article>')+len('</article>')
        s1='<section class="grup" id="gelin-takimlar" aria-labelledby="gelin-takimlar-b">\n  <div class="grup-bas"><h2 id="gelin-takimlar-b">Gelin buketi ve takımlar</h2><p>Tek buket olarak ya da saç tacıyla birlikte takım olarak.</p></div>\n  '
        s2='</section>\n  <section class="grup" id="nedime-sac-tacisi" aria-labelledby="nedime-sac-tacisi-b">\n  <div class="grup-bas"><h2 id="nedime-sac-tacisi-b">Nedime buketi ve saç tacı</h2><p>Kına ve nişan için de uygun parçalar.</p></div>\n  '
        t=t[:z]+'\n  </section>'+t[z:]
        t=t[:b]+s2+t[b:]
        t=t[:a]+s1+t[a:]
    wr(p,t)
# --- llms.txt
L=rd('llms.txt'); nl=0
def lf(m):
    global nl
    name,page,frag=m.group(1),m.group(2),m.group(3)
    u=urun_url(PAGEDIR[page],frag); assert h1[u]==name,(name,u); nl+=1
    return f'[{name}]({ROOT}{u})'
L=re.sub(r'\[([^\]]+)\]\(https://www\.saygitarim\.com/(dekorasyon\.html|gelin-buketleri\.html|davetiyeler\.html)#([a-z0-9-]+)\)',lf,L)
for nm in ('Ata Tohumu','Akkoza','Karataş Kumu'):
    u=[k for k,v in h1.items() if k.startswith('/demet/') and v==nm][0]
    L=rep(L,f'\n- {nm}: ',f'\n- [{nm}]({ROOT}{u}): ',1,'llms-demet'); nl+=1
wr('llms.txt',L); print('llms links fixed',nl)
# --- görseller
rap=json.load(open('/workspace/saygitarim-seo-2026-12-04/uygula/resim-rapor.json'))
for f,v in rap.items():
    if not v.get('kept'): shutil.copyfile(f'{IMG}/{f}',f'{DST}/img/{f}')
print('NEWV',NEWV)
# başlık/açıklama uzunluk
for p,nt,nd in [('index.html',NEW_T,NEW_D)]+[(p,v[1],v[3]) for p,v in KT.items() if v]:
    print(p,len(nt),len(html.unescape(nd)))
