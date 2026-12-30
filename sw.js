// Tiene una copia dell'app sul telefono. Quando c'è rete la aggiorna: la versione nuova appare all'apertura dopo.
const CACHE="diario-v4";
const FILES=["./","index.html","styles.css","supabase.js","config.js","store.js","plan.js","app.js","guide.js","editor.js","rank.js","backup.js","account.js","privacy.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png",
  "barlow-latin-500-normal.woff2","barlow-latin-600-normal.woff2","barlow-condensed-latin-500-normal.woff2","barlow-condensed-latin-600-normal.woff2","barlow-condensed-latin-700-normal.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("diario-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const key=u.origin+u.pathname; // senza parametri: i link delle email non finiscono nella copia
  e.respondWith((async()=>{
    const c=await caches.open(CACHE), hit=await c.match(key);
    const net=fetch(key,{cache:"no-cache"}).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  })());
});
