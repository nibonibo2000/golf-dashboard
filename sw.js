// Network-only navigation: never serve a previous public dashboard from a cache.
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('golf-'))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch', e => {if(e.request.mode==='navigate' && new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('オンラインでログインしてください。',{headers:{'Content-Type':'text/plain; charset=utf-8'}})));});
