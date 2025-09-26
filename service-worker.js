// Basic service worker to cache static assets for low-data usage
const CACHE_NAME = 'tyb-static-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/selection.html',
  '/tracking.html',
  '/assets/css/styles.css',
  '/assets/js/app.js',
  '/assets/js/mockApi.js',
  '/assets/js/assistant.js',
  '/assets/js/i18n.js',
  '/assets/js/predict.js',
  '/assets/js/gamify.js',
  '/assets/js/ar.js',
  '/assets/js/notifications.js'
];
self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(ASSETS)));
});
self.addEventListener('activate', (e)=>{
  e.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e)=>{
  const req = e.request;
  if(req.method!=='GET'){return;}
  e.respondWith((async()=>{
    const cached = await caches.match(req);
    if(cached) return cached;
    try{
      const net = await fetch(req);
      const cache = await caches.open(CACHE_NAME);
      cache.put(req, net.clone());
      return net;
    }catch{
      return cached || new Response('Offline', {status:503});
    }
  })());
});
