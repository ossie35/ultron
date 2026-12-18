self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open('ultron').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
