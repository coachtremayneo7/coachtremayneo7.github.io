/* Read-only presentation context. Never grants API permissions or accepts branding from URL params. */
(function () {
  "use strict";
  const api = "https://checkin-api.quantumflexpt.workers.dev";
  const token = (new URLSearchParams(location.search).get("c") || "").trim();
  async function read(path) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const r = await fetch(api + path + "?c=" + encodeURIComponent(token), {cache:"no-store", redirect:"error", referrerPolicy:"no-referrer", signal:ctrl.signal});
      if (!r.ok) return null;
      return await r.json();
    } catch (_) { return null; }
    finally { clearTimeout(timer); }
  }
  let promise;
  function load() {
    if (!token) return Promise.resolve({kind:"public"});
    if (!promise) promise = read("/client-config").then(data => {
      const c = data && data.ok === true && data.coach;
      if (!c || typeof c.display_name !== "string" || !c.display_name.trim()) return {kind:"unavailable"};
      // The legacy tracks skin and canonical owner display name are presentation selectors only.
      // All client data and permissions remain enforced by the existing token-scoped API.
      const owner = c.skin === "tracks" && c.display_name.trim() === "Coach TreMayne";
      return {kind:owner ? "owner" : "independent", coach:c, name:c.display_name.trim(),
        accent:/^#[0-9a-f]{6}$/i.test(c.accent_color || "") ? c.accent_color : "#3b82f6"};
    });
    return promise;
  }
  function clientName() { return read("/progress").then(d => d && d.ok === true && typeof d.name === "string" && d.name.trim() ? d.name.trim() : null); }
  function phone(value) {
    let digits = String(value || "").replace(/\D/g,"");
    if (digits.length === 10) digits = "1" + digits;
    return /^1\d{10}$/.test(digits) ? digits : null;
  }
  function web(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
    } catch (_) { return null; }
  }
  window.YightClientContext = {token, load, clientName, phone, web};
})();
