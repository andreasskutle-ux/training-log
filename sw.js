const C='training-log-production-v361-01';
const core=['./','./index.html','./pendlay-row.svg','./dumbbell-row.svg'];
const optional=['./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(C);
 await c.addAll(core);
 await Promise.allSettled(optional.map(a=>c.add(a)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).catch(async()=>{
  const c=await caches.open(C);
  return await c.match(e.request)||(e.request.mode==='navigate'?await c.match('./index.html'):null)||Response.error();
 }));
});
