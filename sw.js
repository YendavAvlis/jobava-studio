
const prefix='jobava-'+self.registration.scope+'-',cache=prefix+'8b2e4e51d10b',files=["GPL.txt","app.webmanifest","archive.json","icon192.png","icon512.png","index.html","licenses.txt","stockfish-18-lite-single.js","stockfish-18-lite-single.wasm","assets/dm-sans-latin-wght-normal-B-1ZcOuy.woff2","assets/index-CZOPeXiT.css","assets/index-D7LgwwGb.js","assets/source-serif-4-latin-wght-normal-2XOtlnXt.woff2"]
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(cache).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true,ignoreVary:true})).then(x=>x||fetch(e.request)))
}
