const C='noi3-v474',F=["./manifest.webmanifest?v=465", "./orsi-192.png", "./orsi-512.png", "./orsi3d.js?v=167", "./chalet474.html?v=474", "./orsi-maggiordomo.html?v=301&room=1", "./orsi-maggiordomo.html?v=200&care=1", "./orsi-peluche.webp?v=167", "./orsetto.webp", "./orsetta.webp", "./coccola.webp", "./BarlowCondensed_400Regular_Italic.woff", "./BarlowCondensed_700Bold_Italic.woff", "./Caveat_700Bold.woff", "./casa-notte461.webp", "./casa461.webp", "./gesti461.webp", "./icone-notte461.webp", "./insieme461.webp", "./legno461.webp", "./orsi461.webp", "./profili461.webp", "./ritratto-notte461.webp", "./ritratto461.webp"];
const shell=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(C);
 const response=await fetch(shell+'?v=474',{cache:'reload'});
 if(!response.ok||!(await response.clone().text()).includes('content="47.4"'))throw Error('Pagina 47.4 non disponibile');
 const chalet=new URL('chalet474.html?v=474',self.registration.scope).href;
 const pack=await fetch(chalet,{cache:'reload'});
 if(!pack.ok||!(await pack.clone().text()).includes('const overlay=new Promise'))throw Error('Chalet non disponibile');
 await c.put(chalet,pack);
 await c.put(shell,response);
 await Promise.allSettled(F.filter(f=>!f.includes('chalet474')).map(f=>c.add(f)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>/^noi3-v\d+$/.test(k)&&Number(k.slice(6))<474).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{
 if(e.data==='noi3-release'&&e.ports[0])e.ports[0].postMessage('47.4')
});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 const main=[shell,self.registration.scope].includes(u.origin+u.pathname);
 if(main){
   // A previous GitHub Pages response must never replace a verified installation.
   // Browser update checks install the new worker when a release is published.
   e.respondWith((async()=>{
    try{
      const cached=await (await caches.open(C)).match(shell);
      if(cached)return cached;
    }catch{}
    try{
     const fresh=await fetch(shell+'?v=474',{cache:'reload'});
     if(fresh.ok&&/name="application-version" content="47\.4"/.test(await fresh.clone().text()))return fresh;
    }catch{}
    return new Response('Noi³ 47.4 non disponibile. Controlla la rete e riapri la pagina.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})
   })());return;
 }
 if(u.pathname.endsWith('/chalet474.html')&&u.search==='?v=474'){
   e.respondWith((async()=>{const c=await caches.open(C);return (await c.match(r))||fetch(r)})());return
 }
 const fresh=r.mode==='navigate'||/\.(html|js|css)$/.test(u.pathname);
 const key=r;
 const cache=caches.open(C).catch(()=>null);
 let write;
 const network=fetch(r,fresh?{cache:'no-cache'}:{}).then(res=>{
   if(res.ok&&!/\.(glb|fbx)$/.test(u.pathname)){
     const copy=res.clone();
     write=cache.then(c=>c?.put(key,copy)).catch(()=>{});
   }
   return res
 });
 e.waitUntil(network.then(()=>write,()=>{}));
 e.respondWith((async()=>{
   try{
     return await network;
   }catch{
     return await (await cache)?.match(key)||new Response('Connessione assente. Riprova quando torni online.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
   }
 })());
});

self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(async ws=>{const w=ws.find(w=>w.url.startsWith(self.registration.scope));if(w)return w.focus();return clients.openWindow(self.registration.scope)}))});
try{importScripts("https://www.gstatic.com/firebasejs/10.15.1/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.15.1/firebase-messaging-compat.js");firebase.initializeApp({"apiKey": "AIzaSyAxdxPk0rl963KXW0DYHcvs9APZnQBwei8", "appId": "1:815461636712:web:136d66cb84f00cc25ef9dd", "projectId": "noi3-6b3b3", "authDomain": "noi3-6b3b3.firebaseapp.com", "storageBucket": "noi3-6b3b3.firebasestorage.app", "messagingSenderId": "815461636712"});firebase.messaging().onBackgroundMessage(p=>{if(p.notification)return;return self.registration.showNotification(p.data?.title||"Noi³ ♥",{body:p.data?.body||"Hai un nuovo messaggio",icon:"./orsi-192.png",tag:p.data?.message_id||undefined})})}catch(e){console.error("Firebase push",e)}