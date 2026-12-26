const P="https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/";
const HOSTS=[location.hostname,"cdn.jsdelivr.net","www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com"];
self.oninstall=e=>e.waitUntil(caches.open("shell").then(c=>c.addAll(["./","index.html","reader.html","menu.js","tools.html","clock.js","config.js","web.js","manifest.webmanifest",P+"pdf.min.mjs",P+"pdf.worker.min.mjs"])).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{
const u=new URL(e.request.url);
if(e.request.method!="GET"||!HOSTS.includes(u.hostname)||/admin\.html$|\.apk$/.test(u.pathname))return;
e.respondWith(fetch(e.request).then(r=>{
if(r.ok||r.type=="opaque"){const x=r.clone();caches.open("shell").then(c=>c.put(e.request,x));}
return r;
}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
};
