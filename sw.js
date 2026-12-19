// 一度開けば、あとは電波がなくても端末の中の控えから開く。電波があるときは裏で新しい版に入れ替える
const V="luftkanone-aefa692c20",F=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","bgm1.mp3","bgm2.mp3","bgm3.mp3","bgm4.mp3","bgm5.mp3"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("luftkanone-")&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(r.mode==="navigate"?"./":r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
