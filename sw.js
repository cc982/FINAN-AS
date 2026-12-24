const CACHE='gfl-v1';
const SHELL=['./','index.html','firebase-config.js','manifest.webmanifest','icon-192.png','icon-512.png',
  ...['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/13.5.1/firebase-'+n+'.js')];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  const sdk=u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/');
  if(r.method!=='GET'||(!sdk&&u.origin!==location.origin))return;
  const net=()=>fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res});
  e.respondWith(sdk?caches.match(r).then(c=>c||net()):net().catch(()=>caches.match(r,{ignoreSearch:true})));
});
