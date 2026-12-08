const C='gastos-v1';
const A=['./','index.html','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
// busca na rede primeiro (pega atualizações) e usa o cache quando estiver offline
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia))}
    return r;
  }).catch(()=>caches.match(e.request)));
});
