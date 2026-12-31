// Zuerst Netz, bei fehlender Verbindung der gespeicherte Stand.
const C='menuplan-1',FILES=['./','index.html','daten.json','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','fonts/barlow-latin-400-normal.woff2','fonts/barlow-latin-500-normal.woff2','fonts/barlow-latin-600-normal.woff2','fonts/barlow-condensed-latin-600-normal.woff2','fonts/barlow-condensed-latin-700-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
// Nur eigene Caches löschen: andere Apps teilen sich dieselbe github.io-Adresse.
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('menuplan-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(C),stop=new AbortController(),t=setTimeout(()=>stop.abort(),4000);
  try{
   const r=await fetch(u.href,{cache:'no-cache',signal:stop.signal});clearTimeout(t);
   if(r.ok)await c.put(u.origin+u.pathname,r.clone());
   return r;
  }catch(err){
   clearTimeout(t);
   const r=await c.match(u.origin+u.pathname);if(!r)throw err;
   const h=new Headers(r.headers);h.set('x-offline','1');
   return new Response(r.body,{status:200,headers:h});
  }
 })());
});
