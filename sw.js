/* Freshora service worker – always fetch the newest page first, so customers never see an old design */
var V="frx-v2026-12-26b";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 var page=r.mode==="navigate"||/\.(html|js|json)$/.test(u.pathname)||u.pathname.slice(-1)==="/";
 if(page){e.respondWith(fetch(r,{cache:"no-cache"}).then(function(res){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c)});return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}));return}
 e.respondWith(caches.match(r).then(function(m){var f=fetch(r).then(function(res){if(res&&res.ok){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c)})}return res}).catch(function(){return m});return m||f}))});
