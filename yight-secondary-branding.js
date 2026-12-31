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
  const label = document.getElementById("pageCoachName");
  const footer = document.getElementById("pageCoachFooter");
  const appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
  function apply(ctx) {
    if (!ctx) return;
    if (ctx.kind === "owner" || ctx.kind === "public") {
      document.title = ownerTitles[page];
      if (page === "Progress" && label) { label.textContent = "Coach TreMayne"; label.hidden = false; }
      if (page === "Progress" && appTitle) appTitle.content = "Coach TreMayne";
      if (footer) footer.textContent = "Built by Coach TreMayne";
      return;
    }
    if (ctx.kind !== "independent") return; // no owner fallback on failed personal lookup
    const name = ctx.name;
    document.title = page + " | " + name;
    if (label) {
      label.textContent = page === "Progress" || page === "Food Tracker" ? name : page + " · " + name;
      label.hidden = false;
    }
    if (page === "Progress" && appTitle) appTitle.content = name;
    if (footer) footer.textContent = name;
  }
  if (window.YightClientContext) window.YightClientContext.load().then(apply).catch(function () {});
})();
