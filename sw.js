const V='ideaflow-v1';
const BASE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
const CDN=['cdn.tailwindcss.com','unpkg.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url),own=u.origin===location.origin,cdn=CDN.includes(u.hostname);
  if(q.method!=='GET'||!(own||cdn))return; // las IA y los mapas van siempre por red
  const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r});
  e.respondWith(own?net().catch(()=>caches.match(q,{ignoreSearch:true})):caches.match(q).then(h=>h||net()));
});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus():clients.openWindow('./')))});
