const cache='flip-shell-v9.1';self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['/','/app.js?v=9.1','/intelligence.js?v=9.1','/manifest.json','/icon.png']))));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin||e.request.url.includes('/.netlify/'))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))) });

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('flip-shell-')&&k!==cache).map(k=>caches.delete(k))))));
