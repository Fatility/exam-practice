const C='exam-azlan-7a9c2827ef',F=["./", "index.html", "style.css", "score-link.js", "rules.js", "engine.js", "app.js", "manifest.json", "icon-192.png", "icon-512.png", "subjects/math.js", "subjects/english.js", "subjects/science.js", "subjects/social-studies.js", "subjects/urdu.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
