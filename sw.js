
const prefix='jobava-'+self.registration.scope+'-',cache=prefix+'7bd2e81e1c84',files=["GPL.txt","app.webmanifest","archive.json","icon192.png","icon512.png","index.html","licenses.txt","stockfish-18-lite-single.js","stockfish-18-lite-single.wasm","assets/dm-sans-latin-wght-normal-B-1ZcOuy.woff2","assets/index-3useQT6R.js","assets/index-CkEkvMwq.css","assets/source-serif-4-latin-wght-normal-2XOtlnXt.woff2"]
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>clients.claim()))
const url=f=>new URL(f,self.registration.scope).href;
self.onmessage=e=>{
 if(e.data?.type!=="jobava-cache"||!e.ports[0])return
 e.waitUntil((async()=>{
  const c=await caches.open(cache)
  const cached=new Set((await c.keys()).map(req=>req.url))
  const missing=files.filter(f=>!cached.has(url(f)))
  if(e.data.repair&&missing.length){
   await Promise.allSettled(missing.map(async f=>{
    const response=await fetch(new Request(url(f),{cache:'reload'}))
    if(response.ok&&(f==='index.html'||!response.headers.get('content-type')?.includes('text/html')))await c.put(url(f),response)
   }))
  }
  const after=new Set((await c.keys()).map(r=>r.url))
  e.ports[0].postMessage(files.filter(f=>!after.has(url(f))))
 })().catch(()=>e.ports[0].postMessage(null)))
}
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 const target=new URL(e.request.url)
 target.search='';target.hash=''
 const home=target.href===self.registration.scope
 const resource=home?url('index.html'):target.href
 e.respondWith((async()=>{
  const c=await caches.open(cache)
  const hit=await c.match(resource,{ignoreVary:true})
  if(hit)return hit
  const response=await fetch(e.request)
  if(response.ok&&files.some(f=>url(f)===resource)&&
    (resource===url('index.html')||!response.headers.get('content-type')?.includes('text/html'))){
    try{await c.put(resource,response.clone())}catch{}
  }
  return response
 })())
}
