// Client Hub service worker: network pass-through only. No caching, so check-ins and plans are never stale.
self.addEventListener("install", function (event) { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (event) { event.respondWith(fetch(event.request)); });

const HUB_TARGET="/client-hub/";

// Web Push alerts: no client names, tokens, or message text in notifications.
self.addEventListener("push",event=>{
  let data={};try{data=event.data?.json()||{};}catch{}
  event.waitUntil(self.registration.showNotification("YIGHT Coach",{
    body:typeof data.body==="string"?data.body:"You have a new update in your Hub.",
    icon:"/client-hub/yight-icon-192.png",
    silent:false,
    data:{target:HUB_TARGET}
  }));
});
self.addEventListener("notificationclick",event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    for(const win of windows){if(new URL(win.url).pathname===HUB_TARGET && "focus" in win){await win.focus();return;}}
    await self.clients.openWindow(HUB_TARGET);
  })());
});
