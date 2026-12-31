/* YIGHT Coach: on-demand video browsing, using the existing exercise catalog. */
(() => {
  "use strict";
  const catalog = window.yightExerciseCatalog || [];
  const general = "General exercise";
  const normalized = value => String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

  // Equipment tags use explicit names; unclear recordings remain Other / unspecified.
  function equipment(entry) {
    const n = normalized(entry.name);
    const tags = [];
    const patterns = [
      ["Dumbbell", /\bdumbbells?\b/], ["Kettlebell", /\bkettlebells?\b/],
      ["Barbell / Landmine", /\b(barbell|landmine|trap bar|hex bar)\b/],
      ["Cable", /\bcable\b|rope tricep|lat pulldown/],
      ["Resistance band", /\b(band|banded|bands)\b|hip circle/],
      ["Machine", /\b(machine|pec deck|leg press|leg extension|seated leg curl|lying leg curl|assisted pull up)\b/],
      ["Medicine ball", /\b(medicine ball|med ball)\b/],
      ["Bodyweight", /^(push ups|forearm plank|dead bug|reverse crunch|bodyweight squat|glute bridge|bird dog|side plank|hollow body hold|superman|scissor kicks|quadruped fire hydrant|side lying hip adduction|side lying hip abduction|pull ups|neutral grip pull ups|prone cobra|wall slides|heel walks)$/]
    ];
    for (const [label, pattern] of patterns) if (pattern.test(n)) tags.push(label);
    if (entry.category === "Medicine-ball power" && !tags.includes("Medicine ball")) tags.push("Medicine ball");
    return tags.length ? tags : ["Other / unspecified"];
  }

  const items = catalog.map(e => ({...e, tags: equipment(e), search: normalized([e.name, ...e.aliases, e.category].join(" "))}))
    .sort((a,b) => a.name.localeCompare(b.name));
  const equipmentOptions = [...new Set(items.flatMap(e => e.tags))].sort();

  const dom = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  const button = (text, callback, className = "") => {
    const b = dom("button", text, className); b.type = "button"; b.addEventListener("click", callback); return b;
  };
  const options = (select, values) => values.forEach(([value, label]) => {
    const o = dom("option", label); o.value = value; select.append(o);
  });
  const style = dom("style");
  style.textContent = `
    #yight-exercise-library { box-sizing:border-box; width:min(720px,calc(100% - 24px)); max-height:88vh; max-height:88dvh; overflow:auto; padding:16px; border-radius:16px; border:1px solid #cbd5e1; background:#fff; color:#0f172a; font:inherit; }
    #yight-exercise-library.dark { background:#1a1f27; color:#fff; border-color:#46515e; }
    #yight-exercise-library::backdrop {background:rgba(0,0,0,.72)}
    #yight-exercise-library * {box-sizing:border-box;}
    #yight-exercise-library .yl-head {display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;}
    #yight-exercise-library h2 {font-size:1.2rem; margin:0;}
    #yight-exercise-library .yl-filter {display:grid; grid-template-columns:1fr 1fr; gap:8px;}
    #yight-exercise-library .yl-filter label:first-child {grid-column:1/-1;}
    #yight-exercise-library label {display:block; font-size:.82rem; font-weight:600; margin:0;}
    #yight-exercise-library input, #yight-exercise-library select {display:block; width:100%; min-width:0; min-height:44px; margin-top:4px; border:1px solid #b8c4d1; border-radius:9px; background:#f8fafc; color:#0f172a; padding:9px 10px; font:inherit; font-size:16px;}
    #yight-exercise-library.dark input, #yight-exercise-library.dark select {background:#0f1319; color:#fff; border-color:#485563;}
    #yight-exercise-library button {min-height:42px; padding:8px 12px; border:1px solid #aebccc; border-radius:9px; color:inherit; background:transparent; font:inherit; font-size:.88rem; cursor:pointer; font-weight:600;}
    #yight-exercise-library.dark button {border-color:#516074;}
    #yight-exercise-library .yl-add {background:#0f766e; color:#fff; border-color:#0f766e;}
    #yight-exercise-library .yl-count {font-size:.85rem; margin:12px 0; color:#475569;}
    #yight-exercise-library.dark .yl-count, #yight-exercise-library.dark .yl-meta {color:#b4beca;}
    #yight-exercise-library .yl-list {display:grid; gap:8px;}
    #yight-exercise-library .yl-card {border:1px solid #dbe3ed; border-radius:11px; padding:12px;}
    #yight-exercise-library.dark .yl-card {border-color:#3a4756;}
    #yight-exercise-library .yl-row {display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;}
    #yight-exercise-library .yl-name {flex:1 1 170px; min-width:0; overflow-wrap:anywhere;}
    #yight-exercise-library .yl-meta {display:block; color:#475569; font-size:.79rem; margin-top:3px;}
    #yight-exercise-library .yl-actions {display:flex; flex-wrap:wrap; gap:6px;}
    #yight-exercise-library .yl-player {margin-top:12px;}
    #yight-exercise-library video, #yight-exercise-library iframe {display:block; width:100%; max-height:350px; aspect-ratio:16/9; border:0; background:#000; border-radius:8px;}
    #yight-exercise-library .yl-player a {display:inline-block; margin-top:8px; color:#08776c;}
    #yight-exercise-library.dark .yl-player a {color:#6ee7d4;}
    #yight-exercise-library :focus-visible {outline:2px solid #14b8a6; outline-offset:2px;}
  `;
  document.head.append(style);
  const dialog = dom("dialog");
  dialog.id = "yight-exercise-library";
  dialog.setAttribute("aria-labelledby","yl-title");
  document.body.append(dialog);

  let activePlayer = null;
  let opener = null;
  function stopPreview() {
    if (!activePlayer) return;
    activePlayer.panel.remove();
    activePlayer.button.textContent = "Preview";
    activePlayer.button.setAttribute("aria-expanded","false");
    activePlayer = null;
  }
  dialog.addEventListener("close", () => {
    stopPreview();
    dialog.replaceChildren();
    if (opener && opener.isConnected) opener.focus();
    opener = null;
  });
  function preview(entry, card, toggle) {
    if (activePlayer?.button === toggle) { stopPreview(); return; }
    stopPreview();
    const panel = dom("div",null,"yl-player");
    const match = /^https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})$/.exec(entry.url);
    if (match) {
      const frame = dom("iframe"); frame.title = entry.name;
      frame.src = "https://www.youtube-nocookie.com/embed/" + match[1];
      frame.allow = "encrypted-media; picture-in-picture; fullscreen";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allowFullscreen = true; panel.append(frame);
    } else if (/^https:\/\/coachtremayne\.com\/exercise-videos\/[a-z0-9-]+\.mp4$/.test(entry.url)) {
      const video = dom("video"); video.controls = true; video.playsInline = true;
      video.preload = "metadata"; video.src = entry.url; panel.append(video);
    } else { panel.append(dom("p","Video preview is unavailable.")); }
    if (match || panel.querySelector("video")) {
      const link = dom("a", match ? "Open on YouTube" : "Open video");
      link.href = entry.url; link.target = "_blank"; link.rel = "noopener noreferrer"; panel.append(link);
    }
    card.append(panel);
    toggle.textContent = "Hide preview"; toggle.setAttribute("aria-expanded","true");
    activePlayer = {panel, button: toggle};
  }

  window.yightOpenExerciseLibrary = ({onAdd, dark = false} = {}) => {
    if (dialog.open) return;
    opener = document.activeElement;
    dialog.className = dark ? "dark" : "";
    const head = dom("div",null,"yl-head");
    const title = dom("h2","Exercise Library"); title.id = "yl-title";
    head.append(title,button("Close",()=>dialog.close()));
    const filters = dom("div",null,"yl-filter");
    const search = dom("input"); search.type = "search"; search.placeholder = "Search exercise or drill"; search.autofocus = true;
    const category = dom("select"), equip = dom("select");
    options(category,[["all","All categories"],["general","General exercise"],["sports","Sports Performance"],...([...new Set(items.filter(e=>e.category!==general).map(e=>e.category))].map(c=>[c,c]))]);
    options(equip,[["all","All equipment"],...equipmentOptions.map(e=>[e,e])]);
    for (const [label, input] of [["Search",search],["Category",category],["Equipment",equip]]) {
      const wrap = dom("label",label); wrap.append(input); filters.append(wrap);
    }
    const count = dom("p",null,"yl-count"); count.setAttribute("role","status");
    const list = dom("div",null,"yl-list");
    dialog.replaceChildren(head,filters,count,list);
    function render() {
      stopPreview();
      const words = normalized(search.value).split(" ").filter(Boolean);
      const rows = items.filter(entry => words.every(word=>entry.search.includes(word))
        && (category.value==="all" || (category.value==="general" && entry.category===general) ||
          (category.value==="sports" && entry.category!==general) || category.value===entry.category)
        && (equip.value==="all" || entry.tags.includes(equip.value)));
      count.textContent = !catalog.length ? "Catalog could not load. Refresh and try again." : rows.length + " of " + items.length + " demonstrations";
      list.replaceChildren();
      for (const entry of rows) {
        const card=dom("div",null,"yl-card"), row=dom("div",null,"yl-row"), name=dom("div",null,"yl-name");
        name.append(dom("strong",entry.name),dom("span",entry.category + " · " + entry.tags.join(", "),"yl-meta"));
        const actions=dom("div",null,"yl-actions");
        const toggle=button("Preview",()=>preview(entry,card,toggle)); toggle.setAttribute("aria-expanded","false");
        actions.append(toggle);
        if (typeof onAdd === "function") actions.append(button("Add to workout",()=>{
          if (onAdd(entry) !== false) dialog.close();
          else count.textContent = "The selected workout changed. Close the library and reopen it from the correct day.";
        },"yl-add"));
        row.append(name,actions); card.append(row); list.append(card);
      }
      if (!rows.length && catalog.length) list.append(dom("p","No matching exercises."));
    }
    search.addEventListener("input",render);
    category.addEventListener("change",render);
    equip.addEventListener("change",render);
    render(); dialog.showModal();
  };
  document.querySelectorAll("[data-yight-library]").forEach(b =>
    b.addEventListener("click",()=>window.yightOpenExerciseLibrary({dark:true})));
})();
