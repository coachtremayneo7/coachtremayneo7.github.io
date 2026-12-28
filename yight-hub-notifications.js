// YIGHT Hub opt-in Web Push. No automatic permission prompts.
(function(){
  const coach=!!document.getElementById("ciList");
  const field=document.getElementById("token");
  const auth=()=>coach?(field?.value||"").trim():(new URLSearchParams(location.search).get("c")||"").trim();
  if(!coach&&!auth())return;
  const panel=document.createElement("section");
  panel.style.cssText="margin:12px 0 18px;padding:14px;border:1px solid rgba(128,128,128,.35);border-radius:14px;background:rgba(128,128,128,.07)";
  const title=document.createElement("strong");title.textContent="🔔 Hub Notifications";
  const status=document.createElement("p");status.style.cssText="font-size:13px;margin:6px 0 12px;opacity:.85";status.setAttribute("role","status");
  const on=document.createElement("button"),off=document.createElement("button");
  on.type=off.type="button";on.textContent="Enable notifications";off.textContent="Turn off";
  for(const b of [on,off])b.style.cssText="padding:10px 12px;border-radius:9px;border:1px solid #8a93a2;background:#1a1f27;color:white;cursor:pointer;margin:0 8px 4px 0;font-size:14px";
  on.disabled=true;off.hidden=true;panel.append(title,status,on,off);
  const anchor=document.querySelector(".head");
  if(!anchor)return;anchor.after(panel);
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  if(ios&&!navigator.standalone&&!matchMedia("(display-mode: standalone)").matches){
    status.textContent="On iPhone, use Share → Add to Home Screen, then open the Hub icon to enable alerts.";on.hidden=true;return;
  }
  if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window)){
    status.textContent="This browser does not support Hub notifications.";on.hidden=true;return;
  }
  const endpoint="https://checkin-api.quantumflexpt.workers.dev"+(coach?"/coach/hub-notifications":"/hub-notifications");
  async function api(action,key,extra={}){
    const headers={"content-type":"application/json"};if(coach)headers.authorization="Bearer "+key;
    const r=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify({action,...(coach?{}:{token:key}),...extra})});
    const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||"unavailable");return d;
  }
  function bytes(s){return Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(s.length/4)*4,"=")),c=>c.charCodeAt(0));}
  let reg=null,prepared=null,current=null,seq=0;
  async function prepare(){
    const round=++seq,key=auth();prepared=null;on.disabled=true;
    if(!key){status.textContent="Enter your coach key and tap Load first.";return;}
    if(Notification.permission==="denied"){status.textContent="Notifications are blocked. Allow them in your device or browser notification settings.";return;}
    status.textContent="Preparing notifications…";
    try{
      await navigator.serviceWorker.register(coach?"/yight-coach-push-sw.js":"/client-hub/sw.js",{scope:coach?"/coach-hub.html":"/client-hub/"});
      const active=await navigator.serviceWorker.ready;
      const [data,sub]=await Promise.all([api("key",key),active.pushManager.getSubscription()]);
      if(round!==seq||key!==auth())return;
      reg=active;current=sub;prepared={key,publicKey:bytes(data.public_key)};
      off.hidden=!sub;on.disabled=false;
      status.textContent=sub?"Tap Enable to confirm alerts for this account, or turn them off.":"Get alerts for check-ins and replies, even when the Hub is closed.";
    }catch{if(round===seq)status.textContent="Notifications not ready. Reload after the update or check your coach key.";}
  }
  on.onclick=async()=>{
    const p=prepared;if(!p||p.key!==auth()||!reg)return;
    on.disabled=off.disabled=true;
    try{
      // subscribe is called directly from the tap, preserving the browser's user gesture.
      const sub=current||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:p.publicKey});
      current=sub;
      if(p.key!==auth())throw new Error("account_changed");
      const result=await api("enable",p.key,{subscription:sub.toJSON()});
      const delivery=result.delivery;
      if(delivery&&delivery.status>=200&&delivery.status<300)status.textContent="Notifications enabled. Test alert accepted ("+delivery.status+"). Check your notifications.";
      else if(delivery)status.textContent="Notifications enabled, but test alert failed ("+(delivery.status||"no response")+(delivery.reason?" — "+delivery.reason:"")+").";
      else status.textContent="Notifications enabled on this device.";
      off.hidden=false;
    }catch{status.textContent="Could not enable alerts. Check notification permission and try again.";}
    finally{on.disabled=!prepared||prepared.key!==auth();off.disabled=false;}
  };
  off.onclick=async()=>{
    on.disabled=off.disabled=true;
    try{
      const sub=await reg?.pushManager.getSubscription();
      if(sub){try{await api("disable",auth(),{endpoint:sub.endpoint});}catch{}await sub.unsubscribe();}
      current=null;off.hidden=true;status.textContent="Notifications turned off on this device.";
    }catch{status.textContent="Could not turn off alerts. Check notification settings.";}
    finally{on.disabled=!prepared||prepared.key!==auth();off.disabled=false;}
  };
  if(coach){field?.addEventListener("input",()=>{seq++;prepared=null;on.disabled=true;status.textContent="Tap Load to prepare notifications."});document.getElementById("load")?.addEventListener("click",prepare);}
  prepare();
})();