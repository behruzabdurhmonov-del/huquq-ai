// Bir marta ochilgan ilova internetsiz ham ishlashi uchun: avval tarmoq, bo‘lmasa saqlangan nusxa
const C='huquqai-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(['./','style.css','app.js',...['savollar','konspekt','qonunlar','atamalar','holatlar'].map(f=>`data/${f}.json`)]);const l=await(await c.match('data/qonunlar.json')).json();await Promise.allSettled(l.map(x=>c.add(`data/q/${x[0]}.json`)))}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
