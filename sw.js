const CACHE='mtp-manual-v6';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keys=await caches.keys();const old=keys.filter(k=>k!==CACHE);await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim();if(old.length){const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});await Promise.all(clients.map(c=>c.navigate(c.url).catch(()=>{})))}})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const fresh=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/sw.js')||url.pathname.endsWith('/manifest.webmanifest');
  if(fresh){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async res=>{const copy=res.clone();const c=await caches.open(CACHE);await c.put(e.request,copy);return res}).catch(async()=>await caches.match(e.request)||await caches.match('./index.html')));return}
  e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(async res=>{const copy=res.clone();const c=await caches.open(CACHE);await c.put(e.request,copy);return res});return hit||net.catch(()=>caches.match('./index.html'))}));
});
