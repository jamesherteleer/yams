const CACHE='yams-85109808';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const fromCache=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'));
  e.respondWith(fetch(e.request).then(r=>{
    if(!r.ok)return fromCache().then(c=>c||r);   // site supprimé ou en erreur : on garde la version en cache
    const c=r.clone();caches.open(CACHE).then(cc=>cc.put(e.request,c));return r;
  }).catch(fromCache));
});
