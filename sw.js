// Mỗi bản phát hành là một bộ nhớ đệm riêng: tải đủ mọi file rồi mới đổi, không bao giờ lẫn bản cũ với bản mới.
// Khi sửa app, tăng số trong V.
const V=14,C='port-lumen-'+V,FONTS='port-lumen-fonts',F=['./','index.html','app.js','data.js','boot.js','fx.js','confetti.js','items.js','world.js','vfx.js','three-lib.js','items.webp','themes.webp','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('port-lumen')&&x!==C&&x!==FONTS).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin)e.respondWith(caches.open(C).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.open(FONTS).then(async c=>await c.match(e.request)||fetch(e.request.url,{mode:'cors'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r})))});
