/* YIGHT Intelligence daily briefing: read-only, manually refreshed, no storage. */
(() => {
  "use strict";
  const panel = document.getElementById("yiBriefing");
  const keyInput = document.getElementById("token");
  const loadButton = document.getElementById("load");
  if (!panel || !keyInput || !loadButton) return;
  const refresh = document.getElementById("yiRefresh");
  const status = document.getElementById("yiStatus");
  const roster = document.getElementById("yiRoster");
  const flags = document.getElementById("yiFlags");
  const missed = document.getElementById("yiMissed");
  const activity = document.getElementById("yiActivity");
  const list = document.getElementById("yiActions");
  const retention = document.getElementById("yiRetention");
  if (![refresh,status,roster,flags,missed,activity,list,retention].every(Boolean)) return;
  const api = "https://checkin-api.quantumflexpt.workers.dev";
  const priority = {severe:4, major:3, minor:2, info:1};
  const labels = {no_checkin:"Missing check-in", skip:"Missed workout flag", stall:"Progress review"};
  let generation = 0;
  let controller = null;
  function reset(message) {
    generation++;
    if (controller) controller.abort();
    controller = null;
    refresh.disabled = false;
    for (const node of [roster,flags,missed,activity]) node.textContent = "—";
    list.replaceChildren();
    status.textContent = message;
  }
  async function read(path, field, token, signal) {
    const r = await fetch(api + path, {headers:{authorization:"Bearer " + token}, cache:"no-store", redirect:"error", signal});
    if (!r.ok) throw new Error("request failed");
    const d = await r.json();
    if (!Array.isArray(d[field]) || !d[field].every(x => x && typeof x === "object" && !Array.isArray(x))) throw new Error("invalid response");
    return d[field];
  }
  function active(c) {
    return c.id && !(c.archived || c.archived_at || c.status === "archived" || c.active === false);
  }
  function action(f) {
    const li = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = String(f.client_name || "Client") + " — " + (Object.hasOwn(labels,f.type) ? labels[f.type] : "Review flag");
    const detail = document.createElement("small");
    detail.textContent = (Object.hasOwn(priority,f.severity) ? f.severity + " priority" : "Priority unspecified") + (f.week_start ? " · Week of " + String(f.week_start) : "");
    li.append(title,detail);
    return li;
  }
  refresh.addEventListener("click", async () => {
    reset("Loading briefing…");
    const key = keyInput.value.trim();
    if (!key) {
      status.textContent = "Enter your coach token below, then refresh.";
      keyInput.focus();
      return;
    }
    const run = generation;
    const request = new AbortController();
    controller = request;
    refresh.disabled = true;
    const timer = setTimeout(() => request.abort(), 12000);
    try {
      const [clients, pending] = await Promise.allSettled([
        read("/coach/clients","clients",key,request.signal),
        read("/review","pending",key,request.signal)
      ]);
      if (run !== generation || key !== keyInput.value.trim()) return;
      if (clients.status === "fulfilled") roster.textContent = String(new Set(clients.value.filter(active).map(c => String(c.id))).size);
      if (pending.status === "fulfilled") {
        const f = pending.value;
        flags.textContent = String(f.length);
        missed.textContent = String(f.filter(x => x.type === "no_checkin").length);
        activity.textContent = String(f.filter(x => x.type === "skip").length);
        const rank = x => Object.hasOwn(priority,x.severity) ? priority[x.severity] : 0;
        const sorted = [...f].sort((a,b) => rank(b)-rank(a));
        list.replaceChildren(...sorted.slice(0,5).map(action));
        if (!f.length) {
          const li = document.createElement("li");
          li.textContent = "No pending review flags.";
          list.append(li);
        }
      }
      const good = [clients,pending].filter(r => r.status === "fulfilled").length;
      status.textContent = good === 2 ? "Updated " + new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"}) + "." :
        good === 1 ? "Partial briefing. Unavailable counts are shown as —." :
        "Briefing unavailable. Check your coach token or connection.";
    } finally {
      clearTimeout(timer);
      if (run === generation) { controller = null; refresh.disabled = false; }
    }
  });
  keyInput.addEventListener("input", () => reset("Refresh to load this coach's briefing."));
  loadButton.addEventListener("click", () => reset("Refresh to load the latest briefing."));
  retention.addEventListener("click", () => {
    const existing = document.getElementById("retentionPanel");
    if (!existing) return;
    existing.open = true;
    existing.scrollIntoView({block:"start"});
    document.getElementById("retentionScan")?.focus();
  });
})();
