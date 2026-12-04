// 자동 생성(tools/make_sw.py) — 손으로 고치지 마세요
const CACHE='rcp-1cc737e466';
const FILES=["./", "index.html", "manifest.webmanifest", "data/gear.js", "data/custom.js", "assets_pack/pack1.js", "assets_pack/pack10.js", "assets_pack/pack11.js", "assets_pack/pack12.js", "assets_pack/pack13.js", "assets_pack/pack2.js", "assets_pack/pack3.js", "assets_pack/pack4.js", "assets_pack/pack5.js", "assets_pack/pack6.js", "assets_pack/pack7.js", "assets_pack/pack8.js", "assets_pack/pack9.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  // 화면(html)은 인터넷 먼저 → 끊기면 저장본, 나머지는 저장본 먼저
  if(r.mode==='navigate'){ e.respondWith(fetch(r).then(res=>{ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); return res; }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html')))); return; }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return res; })));
});
