// Startet sofort mit der gespeicherten Version und holt im Hintergrund die neuste
const C='waschauen-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'].map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const marke=r=>r.headers.get('etag')||r.headers.get('last-modified');
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate',ziel=nav?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),alt=await c.match(ziel,{ignoreSearch:true});
  const frisch=fetch(nav?new Request('./',{cache:'no-cache'}):e.request).then(async r=>{if(r.ok){await c.put(ziel,r.clone());if(nav&&alt&&marke(alt)!==marke(r))for(const w of await self.clients.matchAll({includeUncontrolled:true}))w.postMessage('neu')}return r});
  if(alt){e.waitUntil(frisch.catch(()=>{}));return alt}return frisch})())});
