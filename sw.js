const C='noi3-v542',F=["./famiglia478.html","./orsi-chat477.webp","./manifest.webmanifest?v=476", "./orsi476-192.png", "./orsi476-512.png", "./orsi476-maskable.png", "./orsi3d.js?v=167", "./stanza48-0.webp","./stanza48-1.webp","./stanza48-2.webp","./stanza48-3.webp","./stanza48-4.webp","./stanza48-5.webp", "./orsi-maggiordomo.html?v=301&room=1", "./orsi-maggiordomo.html?v=200&care=1", "./orsi-peluche.webp?v=167", "./orsetto.webp", "./orsetta.webp", "./coccola.webp", "./BarlowCondensed_400Regular_Italic.woff", "./BarlowCondensed_700Bold_Italic.woff", "./Caveat_700Bold.woff", "./casa-notte461.webp", "./casa461.webp", "./gesti461.webp", "./icone-notte461.webp", "./insieme461.webp", "./legno461.webp", "./orsi461.webp", "./profili461.webp", "./ritratto-notte461.webp", "./ritratto461.webp"];
const shell=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(C);
 const response=await fetch(shell+'?v=542',{cache:'reload'});
 if(!response.ok||!(await response.clone().text()).includes('content="54.2"'))throw Error('Pagina 54.2 non disponibile');
 await c.put(shell,response);
 await Promise.allSettled(F.map(async f=>{try{await c.add(f)}catch{const saved=await caches.match(new URL(f,self.registration.scope).href);if(saved)await c.put(f,saved)}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>/^noi3-v\d+$/.test(k)&&Number(k.slice(6))<542).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{
 if(e.data==='noi3-release'&&e.ports[0])e.ports[0].postMessage('54.2')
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
     const fresh=await fetch(shell+'?v=542',{cache:'reload'});
     if(fresh.ok&&/name="application-version" content="54\.2"/.test(await fresh.clone().text()))return fresh;
    }catch{}
    return new Response('Noi³ 54.2 non disponibile. Controlla la rete e riapri la pagina.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})
   })());return;
 }
 if(/\/(chalet474\.html|stanza48-\d+\.webp)$/.test(u.pathname)){
   e.respondWith((async()=>{const c=await caches.open(C).catch(()=>null);let cached=await c?.match(r);if(cached)return cached;
    const res=await fetch(r);if(res.ok)try{await c.put(r,res.clone())}catch{}return res})());return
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

const routes476=["Chat","Coppia","Spesa","Calendario","Casa","Ricordi","Dispensa","Menù settimanale","Finanze","Risparmi","Bollette","Diario di Francesco","Le perle di Francesco","Salute","Vacanze","Oggi ti amo perché…","Rassicurazioni","Lettere d’amore","Apri quando…","Coupon romantici","Piccole promesse","Desideri e regali","La nostra musica","Capsula del tempo","Il futuro che sogniamo","Da cuore a cuore","Io e te, oggi"];
function route476(kind,name){
 if(kind==='access')return 'Inviti';if(kind==='test')return '';
 if(kind==='couple')return 'Coppia';
 if(kind==='family')return 'Chat';
 if(kind==='shopping')return 'Spesa';
 if(kind==='calendar')return 'Calendario';
 if(kind==='memory')return 'Ricordi';
 return routes476.includes(name)?name:'';
}
self.addEventListener('push',event=>{
 let p={};
 try{p=event.data?.json()||{}}catch{}
 const data=p.data||{},note=p.notification||{};
 const kind=['access','test','couple','family','memory','shopping','calendar','shared'].includes(data.kind)?data.kind:'family';
 const section=route476(kind,data.section);
 const fallback={test:'Notifica di prova ricevuta su questo telefono ♥',family:'Hai un nuovo messaggio in famiglia.',couple:'Hai un nuovo messaggio privato.',shopping:'La lista della spesa è stata aggiornata.',calendar:'Il calendario di famiglia è stato aggiornato.',memory:'C’è una novità nei ricordi.',shared:'Una nuova attività nella vostra casa.'};
 const title=typeof data.title==='string'&&data.title?data.title.slice(0,70):'Noi³ ♥';
 const body=typeof data.text==='string'&&data.text&&section?data.text.slice(0,165):fallback[kind];
 const tag=String(data.tag||note.tag||data.message_id||p.fcmMessageId||'').slice(0,100);
 event.waitUntil((async()=>{
  await self.registration.showNotification(title,{body,icon:new URL('orsi476-192.png',self.registration.scope).href,
    ...(tag?{tag:'noi3-'+tag}:{}),data:{kind,section}});
  for(const w of await self.clients.matchAll({type:'window',includeUncontrolled:true})){
   if(w.url.startsWith(self.registration.scope))w.postMessage({type:'noi3-push',kind,section})
  }
 })());
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const scope=self.registration.scope;
  const {kind,section:name}=event.notification.data||{};
  const section=route476(kind,name);
  const pages=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const w=pages.find(c=>[scope,scope+'index.html'].includes(c.url.split(/[?#]/)[0]));
  if(w){
    try{await w.focus();w.postMessage({type:'noi3-push-open',kind,section});return}catch{}
  }
  const link=new URL(scope);
  if(kind==='access')link.searchParams.set('inviti','1');else if(section)link.hash='avviso='+encodeURIComponent(section);
  else if(kind==='test')link.searchParams.set('notifiche','1');
  return self.clients.openWindow(link.href)
 })())
});
