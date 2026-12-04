import os,json,base64,hashlib
from blake3 import blake3
R='/workspace/saygitarim-seo-2026-12-04/uygula2/yeni-assets'
O='/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/sonra-assets'
def h(p):
    b=open(p,'rb').read(); ext=os.path.splitext(p)[1][1:]
    return blake3((base64.b64encode(b).decode()+ext).encode()).hexdigest()[:32],len(b),b
man={};up={}
for root,_,fs in os.walk(R):
    for f in fs:
        p=os.path.join(root,f); rel=p[len(R):]
        hh,sz,b=h(p); man[rel]={'hash':hh,'size':sz}
        ho,_,_=h(O+rel)
        if hh!=ho:
            mt={'.html':'text/html'}[os.path.splitext(p)[1]]
            up[hh]=[base64.b64encode(b).decode(),mt]
print(len(man),len(up))
m=json.dumps(man)
dry="async () => { const A='a48b67cc313c48d75bdcb3893d543a25';\n const manifest="+m+";\n const dep=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/saygitarim/deployments`})).result.deployments[0];\n const r=await cloudflare.request({method:'POST',path:`/accounts/${A}/workers/scripts/saygitarim/assets-upload-session`,body:{manifest}});\n const res=r.result||r; const flat=new Set((res.buckets||[]).flat());\n const miss=Object.entries(manifest).filter(([p,v])=>flat.has(v.hash)).map(([p])=>p); const ext={}; for(const p of miss){const e=p.split('.').pop(); ext[e]=(ext[e]||0)+1;}\n return {liveDeployment:dep.id, n:flat.size, ext, nonHtml:miss.filter(p=>!p.endswith?0:!p.endsWith('.html'))}; }"
open('dry.js','w').write(dry)
batches=[[]];cur=0
for k,v in up.items():
    if cur+len(v[0])>1300000 and batches[-1]: batches.append([]);cur=0
    batches[-1].append((k,v)); cur+=len(v[0])
for i,part in enumerate(batches):
    s="async () => { const A='a48b67cc313c48d75bdcb3893d543a25';\n const manifest="+m+";\n const parts="+json.dumps(dict(part))+";\n const s=await cloudflare.request({method:'POST',path:`/accounts/${A}/workers/scripts/saygitarim/assets-upload-session`,body:{manifest}});\n const jwt=(s.result||s).jwt;\n const form=new FormData();\n for(const [h,[b64,mt]] of Object.entries(parts)) form.append(h,new Blob([b64],{type:mt}),h);\n const r=await cloudflare.request({method:'POST',path:`/accounts/${A}/workers/assets/upload`,query:{base64:true},headers:{Authorization:'Bearer '+jwt},body:form});\n return {success:r.success, errors:r.errors, hasJwt:!!(r.result&&r.result.jwt), n:Object.keys(parts).length}; }"
    open(f'up{i}.js','w').write(s); print(i,len(part))
code=open('/workspace/site-yedek/cloudflare-2026-12-04-saygitarim-seo/once/worker.js').read()
assert hashlib.sha256(code.encode()).hexdigest().startswith('842b69e8')
s="""async () => { const A='a48b67cc313c48d75bdcb3893d543a25'; const W='saygitarim';
 const dep=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
 if(dep.id!=='56da6d33-1e5a-4c92-8a3a-e67334e139e0') return {aborted:'canli surum degisti',dep};
 const manifest=%s;
 const s=await cloudflare.request({method:'POST',path:`/accounts/${A}/workers/scripts/${W}/assets-upload-session`,body:{manifest}});
 const res=s.result||s; const left=(res.buckets||[]).flat().length;
 if(left) return {aborted:'eksik varlik var',left};
 const jwt=res.jwt;
 const code=%s;
 const metadata={main_module:'worker.js',compatibility_date:'2026-11-01',
  assets:{jwt,config:{html_handling:'none',not_found_handling:'none',run_worker_first:true}},
  bindings:[{name:'ASSETS',type:'assets'},{name:'POSTA',type:'service',service:'cukurovadefteri',entrypoint:'Posta',environment:'production'}],
  annotations:{'workers/message':'LocalBusiness: sameAs Instagram, calisma saatleri; alt bilgiye Instagram baglantisi'}};
 const form=new FormData();
 form.append('metadata',new Blob([JSON.stringify(metadata)],{type:'application/json'}));
 form.append('worker.js',new Blob([code],{type:'application/javascript+module'}),'worker.js');
 const r=await cloudflare.request({method:'PUT',path:`/accounts/${A}/workers/scripts/${W}`,body:form});
 const set=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/settings`})).result;
 const d2=(await cloudflare.request({method:'GET',path:`/accounts/${A}/workers/scripts/${W}/deployments`})).result.deployments[0];
 return {ok:r.success, errors:r.errors, compat:set.compatibility_date, flags:set.compatibility_flags, bindings:set.bindings, newDeployment:d2.id, versions:d2.versions, created:d2.created_on}; }""" % (m, json.dumps(code))
open('deploy.js','w').write(s)
