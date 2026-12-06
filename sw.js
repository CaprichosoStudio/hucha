// Hucha: funciona sin conexión. Cambia VERSION en cada despliegue para refrescar la caché.
const VERSION='hucha-v26';
const CORE=['/','/index.html','/privacidad.html','/manifest.webmanifest','/nerito.webp','/icons/apple-touch-icon.png','/icons/icon-192.png','/icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const url=new URL(r.url);
  // La página: primero red (para coger actualizaciones), si no hay conexión, la copia guardada.
  if(r.mode==='navigate'){const key=url.pathname.startsWith('/privacidad')?'/privacidad.html':'/index.html';e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(key,cp));return res}).catch(()=>caches.match(key)));return}
  // Imágenes, fuentes y Three.js (todo servido desde la propia app): primero caché, si no, red y se guarda.
  if(url.origin===location.origin){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})))}
});
