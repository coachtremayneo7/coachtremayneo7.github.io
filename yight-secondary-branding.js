/* Presentation only: existing client routes, data and local storage stay unchanged. */
(function () {
  "use strict";
  const page = document.currentScript.dataset.page;
  const ownerTitles = {
    "Progress": "Coach TreMayne — Progress",
    "Meal plan": "Meal plan | Coach TreMayne",
    "Grocery list": "Grocery list | Coach TreMayne",
    "Food Tracker": "Food Tracker · Coach TreMayne"
  };
  if (!Object.prototype.hasOwnProperty.call(ownerTitles, page)) return;
  const logo = document.getElementById("pageCoachLogo");
  const label = document.getElementById("pageCoachName");
  const footer = document.getElementById("pageCoachFooter");
  const appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
  const icon = document.querySelector('link[rel="icon"]');
  function setIcon(mark, owner) {
    if (!icon) return;
    if (owner) {
      icon.href = icon.getAttribute("href").replace("%3EY%3C/text", "%3ET%3C/text");
      return;
    }
    // Draw only plain text, never interpolate a coach string into SVG or HTML.
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d");
      g.fillStyle = "#0f1319"; g.fillRect(0,0,64,64);
      g.fillStyle = "white"; g.font = "bold 32px Arial";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(mark,32,32,56);
      const href = c.toDataURL("image/png");
      icon.type = "image/png"; icon.href = href;
    } catch (_) { /* neutral icon remains */ }
  }
  function apply(ctx) {
    if (!ctx) return;
    if (ctx.kind === "owner" || ctx.kind === "public") {
      document.title = ownerTitles[page];
      if (logo) logo.textContent = "T";
      if (page === "Progress" && appTitle) appTitle.content = "Coach TreMayne";
      if (footer) footer.textContent = "Built by Coach TreMayne";
      if (ctx.kind === "owner" && page === "Progress" && logo) {
        // YIGHT platform artwork is shown only on the verified owner's Progress page.
        // Independent coach initials and all other pages retain their existing behavior.
        const img = document.createElement("img");
        img.src = "/client-hub/yight-icon-192.png";
        img.alt = "YIGHT Coach logo";
        img.width = 58;
        img.height = 58;
        img.style.borderRadius = "16px";
        logo.replaceChildren(img);
        if (icon) { icon.type = "image/png"; icon.href = img.src; }
      } else {
        setIcon("T", true);
      }
      return;
    }
    if (ctx.kind !== "independent") return; // no owner fallback on failed personal lookup
    const name = ctx.name;
    const mark = Array.from(String(ctx.coach.logo_text || name).trim()).slice(0,2).join("") || "Y";
    document.title = page + " | " + name;
    if (logo) logo.textContent = mark;
    if (label) {
      label.textContent = page === "Progress" || page === "Food Tracker" ? name : page + " · " + name;
      label.hidden = false;
    }
    if (page === "Progress" && appTitle) appTitle.content = name;
    if (footer) footer.textContent = name;
    setIcon(mark, false);
  }
  if (window.YightClientContext) window.YightClientContext.load().then(apply).catch(function () {});
})();
