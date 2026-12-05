"""Cloudflare'deki canlı Worker'ı indirir: <hedef>/worker.js (kod) ve <hedef>/site/ (gömülü dosyalar), <hedef>/modified_on.
Kullanım: python3 -I canli_indir.py <hedef-klasor>   (api.cloudflare.com belirteci ağ vekili tarafından eklenir)"""
import sys,os,json,base64,urllib.request,email.parser,email.policy
A='a48b67cc313c48d75bdcb3893d543a25'; W='cukurovadefteri'
def al(yol):
    r=urllib.request.Request('https://api.cloudflare.com/client/v4/accounts/%s/workers/scripts%s'%(A,yol),headers={'Authorization':'Bearer proxy-injected'})
    with urllib.request.urlopen(r,timeout=120) as y: return y.read(),y.headers.get('Content-Type')
hedef=sys.argv[1]; os.makedirs(hedef+'/site',exist_ok=True)
liste=json.loads(al('')[0])['result']; mod=[s['modified_on'] for s in liste if s['id']==W][0]
govde,tur=al('/'+W+'/content/v2')
msg=email.parser.BytesParser(policy=email.policy.default).parsebytes(b'Content-Type: '+tur.encode()+b'\r\n\r\n'+govde)
kod=[p.get_content() for p in msg.iter_parts() if p.get_param('name',header='content-disposition')=='worker.js'][0]
if isinstance(kod,bytes): kod=kod.decode('utf-8')
open(hedef+'/worker.js','w',encoding='utf-8').write(kod)
satir=[x for x in kod.split('\n') if x.startswith('var VARLIKLAR = ')][0]
v=json.loads(satir[16:].rstrip().rstrip(';'))
for g,d in v.items():
    y=hedef+'/site'+g; os.makedirs(os.path.dirname(y),exist_ok=True)
    open(y,'wb').write(d['s'].encode('utf-8') if 's' in d else base64.b64decode(d['b']))
open(hedef+'/modified_on','w').write(mod)
print('indirildi',len(v),'dosya, modified_on',mod)
