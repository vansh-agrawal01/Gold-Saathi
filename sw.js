const CACHE='gold-saathi-v6';
const SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const HOSTS=[location.hostname,'api.gold-api.com','open.er-api.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gold-saathi-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// network first, saved copy when offline
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!HOSTS.includes(new URL(r.url).hostname))return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||Response.error())));
});
