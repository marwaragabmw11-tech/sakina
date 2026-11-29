/* سكينة — يعمل بلا إنترنت */
const V="sakina-shell-v3";
const BOOKS="sakina-books";
const EXT="sakina-ext";
const SHELL=["./", "index.html", "catalog.js", "coloring.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png", "coloring/balloons.svg", "coloring/butterfly.svg", "coloring/cat-window.svg", "coloring/flower-of-life.svg", "coloring/flower-vase.svg", "coloring/house-garden.svg", "coloring/islamic-stars.svg", "coloring/lantern.svg", "coloring/mandala-lotus.svg", "coloring/mosque.svg", "coloring/owl.svg", "coloring/rosette.svg", "coloring/sea-fish.svg", "coloring/star-mandala.svg", "coloring/tea-books.svg", "coloring/tree-of-life.svg", "guides/elmessiri.txt", "guides/hebrew.txt", "guides/madarij.txt", "guides/nafh.txt", "guides/sira.txt"];
const CDN=["https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(SHELL);const x=await caches.open(EXT);for(const u of CDN){try{const r=await fetch(u,{mode:"cors"});if(r.ok)await x.put(u,r)}catch(err){}}await self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k!==BOOKS&&k!==EXT)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const url=new URL(req.url);
 if(url.origin===location.origin&&url.pathname.includes("/books/")){e.respondWith((async()=>{const c=await caches.open(BOOKS);const hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r})());return}
 if(/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(url.hostname)){e.respondWith((async()=>{const c=await caches.open(EXT);const hit=await c.match(req);const net=fetch(req).then(r=>{if(r.ok||r.type==="opaque")c.put(req,r.clone());return r}).catch(()=>hit);return hit||net})());return}
 if(url.origin!==location.origin)return;
 if(req.mode==="navigate"||url.pathname.endsWith("/")||url.pathname.endsWith("index.html")||url.pathname.endsWith("catalog.js")){e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(req);if(r.ok)c.put(req.mode==="navigate"?"index.html":req,r.clone());return r}catch(err){return (await c.match(req,{ignoreSearch:true}))||(await c.match("index.html"))}})());return}
 e.respondWith((async()=>{const hit=await caches.match(req,{ignoreSearch:true});if(hit)return hit;const r=await fetch(req);if(r.ok){const c=await caches.open(V);c.put(req,r.clone())}return r})());
});
