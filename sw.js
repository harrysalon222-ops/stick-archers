const C='stick-archers-v2';
const F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./ads/ads.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin && u.pathname.includes('/ads/')){
    e.respondWith(fetch(r).catch(()=>caches.match(r)));
    return;
  }
  e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{
    const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));return n;
  }).catch(()=>caches.match('./index.html'))));
});
