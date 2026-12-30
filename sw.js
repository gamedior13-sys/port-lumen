// Mở ngay từ bộ nhớ máy, đồng thời tải bản mới cho lần sau
const C='port-lumen-6',F=['./','index.html','app.js','data.js','boot.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('port-lumen')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!(new URL(e.request.url).origin===location.origin||/fonts\.g/.test(e.request.url)))return;e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request),n=fetch(e.request.url,new URL(e.request.url).origin===location.origin?{cache:'no-cache'}:{mode:'cors'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
