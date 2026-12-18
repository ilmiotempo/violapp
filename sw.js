const CACHE='violapp-v02e';
const ROOT=new URL('./',self.location.href);
const ASSETS=['./','index.html','style.css','app.js','album.js','icon.png','icon512.png','manifest.json',...Array.from({length:6},(_,i)=>'home-'+i+'.jpg'),...Array.from({length:6},(_,c)=>Array.from({length:c===5?8:6},(_,i)=>'art-'+c+'-'+i+'.png')).flat(),...Array.from({length:12},(_,i)=>'paper-'+i+'.jpg')];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(p=>new Request(new URL(p,ROOT),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await clients.claim();for(const k of await caches.keys())if(k.startsWith('violapp-')&&k!==CACHE)await caches.delete(k)})()));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT.href))return;e.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(e.request);if(cached)return cached;if(e.request.mode==='navigate'){const shell=await cache.match(new URL('index.html',ROOT));if(shell)return shell}return fetch(e.request)})())});
