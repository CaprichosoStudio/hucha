// Hucha: funciona sin conexión. Cambia VERSION en cada despliegue para refrescar la caché.
const VERSION='hucha-v36';
importScripts('/nmsg.js?v=36'); // textos personalizados de los avisos
const CORE=['/','/index.html','/app.css?v=36','/app.js?v=36','/nmsg.js?v=36','/privacidad.html','/manifest.webmanifest','/nerito.webp','/icons/apple-touch-icon.png','/icons/icon-192.png','/icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==NMSG.CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const url=new URL(r.url);
  if(url.pathname.startsWith('/api/'))return; // los recordatorios siempre van a la red
  // La página: primero red (para coger actualizaciones), si no hay conexión, la copia guardada.
  if(r.mode==='navigate'){const key=url.pathname.startsWith('/privacidad')?'/privacidad.html':'/index.html';e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(key,cp));return res}).catch(()=>caches.match(key)));return}
  // Imágenes, fuentes y Three.js (todo servido desde la propia app): primero caché, si no, red y se guarda.
  if(url.origin===location.origin){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res})))}
});

// Recordatorios de Nerito (Web Push)
// Si el aviso trae su tipo (kind), se reescribe aquí con tu nombre y tus datos (ficha local
// que guarda la app en la caché «nerito-me»). Si algo falla o tarda, sale el texto genérico.
function personal(d){if(!d.kind)return Promise.resolve(null);
  const me=caches.open(NMSG.CACHE).then(c=>c.match(NMSG.KEY)).then(r=>r?r.json():null).catch(()=>null);
  return Promise.race([me,new Promise(r=>setTimeout(()=>r(null),1500))]).then(m=>m?NMSG.compose(d.kind,d,m,new Date()):null).catch(()=>null)}
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
  e.waitUntil(personal(d).then(x=>{const [t,b]=x||[d.title,d.body];return self.registration.showNotification(t||'Nerito',{body:b||'',icon:'/icons/icon-192.png',badge:'/icons/icon-192.png',tag:d.tag||'nerito',renotify:false,data:{url:d.url||'/'}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'/';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if('focus' in c){c.navigate(url).catch(()=>{});return c.focus()}}return clients.openWindow(url)}))});
