/* Organis Yang Berbahagia — service worker
   Halaman (index.html) selalu diambil dari internet dulu, jadi update di GitHub langsung sampai ke pengguna.
   Salinan terakhir disimpan supaya app tetap bisa dibuka saat offline. */
const CACHE='oyb-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','logo.png','icon-192.png','manifest.json']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const page=r.mode==='navigate'||(u.origin===location.origin&&(u.pathname.endsWith('/')||u.pathname.endsWith('.html')));
  if(page){e.respondWith((async()=>{try{const res=await fetch(r,{cache:'no-cache'});if(res.ok){const c=await caches.open(CACHE);c.put('./',res.clone())}return res}
      catch(err){return (await caches.match('./'))||(await caches.match(r))||Response.error()}})());return}
  const fonts=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin===location.origin||fonts){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(r);
      const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
      return hit||net})())}});
