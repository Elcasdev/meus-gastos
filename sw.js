const C='gastos-v2';
const A=['./','index.html','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png','config.js','https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js','https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js','https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
// busca na rede primeiro (pega atualizações) e usa o cache quando estiver offline
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='www.gstatic.com'))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia))}
    return r;
  }).catch(()=>caches.match(e.request)));
});
