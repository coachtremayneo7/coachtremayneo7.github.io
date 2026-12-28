const HUB_TARGET="/coach-hub.html";
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));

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
