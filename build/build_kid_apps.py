"""Builds the two installable exam-practice apps (falisha/, azlan/) from src/ and subjects/<kid>/.
Add a subject: drop a JS file in subjects/<kid>/ and list it in ORDER below, then run this script."""
import hashlib, json, os, shutil
ROOT=os.path.dirname(os.path.abspath(__file__))
KIDS={'falisha':dict(name='Falisha',grade=5,key='f',color='#d6336c',letter='F'),
      'azlan':dict(name='Azlan',grade=3,key='a',color='#1c6fd6',letter='A')}
ORDER=['math','english','science','islamiyat','social-studies','computer','urdu']
src=lambda p:open(os.path.join(ROOT,'src',p)).read()
for slug,k in KIDS.items():
    out=os.path.join(ROOT,'..',slug);os.makedirs(os.path.join(out,'subjects'),exist_ok=True)
    sd=os.path.join(ROOT,'subjects',slug)
    subs=sorted([f for f in os.listdir(sd) if f.endswith('.js')],key=lambda f:ORDER.index(f[:-3]) if f[:-3] in ORDER else 99)
    for f in subs: shutil.copy(os.path.join(sd,f),os.path.join(out,'subjects',f))
    for f in os.listdir(os.path.join(out,'subjects')):
        if f not in subs: os.remove(os.path.join(out,'subjects',f))
    for f in ['engine.js','app.js','style.css','score-link.js','rules.js']: shutil.copy(os.path.join(ROOT,'src',f),os.path.join(out,f))
    html=src('index.tpl.html')
    for a,b in {'{{NAME}}':k['name'],'{{GRADE}}':str(k['grade']),'{{KEY}}':k['key'],'{{COLOR}}':k['color'],
                '{{SUBJECT_SCRIPTS}}':'\n'.join(f'<script src="subjects/{f}"></script>' for f in subs)}.items(): html=html.replace(a,b)
    open(os.path.join(out,'index.html'),'w').write(html)
    json.dump({'name':f"{k['name']}'s Exam Practice",'short_name':k['name'],'start_url':'./','scope':'./','display':'standalone',
               'background_color':'#ffffff','theme_color':k['color'],
               'icons':[{'src':'icon-192.png','sizes':'192x192','type':'image/png','purpose':'any maskable'},
                        {'src':'icon-512.png','sizes':'512x512','type':'image/png','purpose':'any maskable'}]},
              open(os.path.join(out,'manifest.json'),'w'),indent=1)
    files=['./','index.html','style.css','score-link.js','rules.js','engine.js','app.js','manifest.json','icon-192.png','icon-512.png']+[f'subjects/{f}' for f in subs]
    h=hashlib.sha1(''.join(open(os.path.join(out,f)).read() for f in ['index.html','style.css','score-link.js','rules.js','engine.js','app.js']+[f'subjects/{f}' for f in subs]).encode()+b''.join(open(os.path.join(out,f),'rb').read() for f in ['icon-192.png','icon-512.png'])).hexdigest()[:10]
    open(os.path.join(out,'sw.js'),'w').write(f"""const C='exam-{slug}-{h}',F={json.dumps(files)};
self.addEventListener('install',e=>{{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))}});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}}).catch(()=>caches.match(e.request,{{ignoreSearch:true}})))}});
""")
    print(slug,subs,h)
open(os.path.join(ROOT,'..','.nojekyll'),'w').close()
