const C='apk-v1'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(clients.claim()))
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),g=res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res}
if(r.method!='GET')return
if(u.origin==location.origin)e.respondWith(fetch(r).then(g).catch(()=>caches.match(r,{ignoreSearch:true})))
else if(/jsdelivr|googleapis|gstatic/.test(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(g)))})
