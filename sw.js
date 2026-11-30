/* sw.js — désactive l'ancien service worker de la console et rend la main au réseau */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  await self.registration.unregister();
  const cs=await self.clients.matchAll({type:"window"});
  cs.forEach(c=>c.navigate(c.url));
})()));
