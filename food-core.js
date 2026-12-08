/* Food Tracker V2 — pure logic (no DOM, no network). Mirrors worker/food-v2-extension.js math.
   Loaded by food-tracker.html as a plain script; also loaded by node tests via require. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.FoodCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  var UNITS = ["g", "oz", "ml", "serving", "cup", "tbsp", "tsp", "piece"];
  var SOURCES = ["builtin", "usda", "custom", "import"];
  var G_PER_OZ = 28.3495;

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Local calendar date as YYYY-MM-DD (never UTC, so a late-night entry stays on the day it was logged).
  function localIso(d) { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  function shiftIso(iso, days) {
    var p = iso.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2] + days);
    return localIso(d);
  }

  function isIso(s) { return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s); }

  function newId() {
    var a = new Uint8Array(12);
    if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(a);
    else for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
    var hex = "";
    for (var j = 0; j < a.length; j++) hex += (a[j] < 16 ? "0" : "") + a[j].toString(16);
    return "f" + Date.now().toString(36) + hex; // 25+ chars, matches server id rule
  }

  function gramsFor(qty, unit, servingGrams) {
    if (unit === "g") return qty;
    if (unit === "oz") return qty * G_PER_OZ;
    if (unit === "serving") return servingGrams ? qty * servingGrams : null;
    return null;
  }

  // Scale a per-100 g nutrition pair to grams. Same rounding as the server.
  function scale(per100, grams) {
    return {
      calories: Math.round(per100.calories * grams / 100),
      protein_g: Math.round(per100.protein_g * grams / 100 * 10) / 10
    };
  }

  function totals(entries) {
    var c = 0, p = 0;
    entries.forEach(function (e) { c += e.calories; p += e.protein_g; });
    return { calories: c, protein_g: Math.round(p * 10) / 10 };
  }

  // Entries for one day, tombstones hidden, newest-first order kept by insertion.
  function dayEntries(list, iso) {
    return list.filter(function (e) { return !e.deleted && e.log_date === iso; });
  }

  // Keep the newer copy of each id (ties keep the existing one).
  function mergeById(list, incoming) {
    var map = {};
    list.forEach(function (e) { map[e.id] = e; });
    incoming.forEach(function (e) {
      var cur = map[e.id];
      if (!cur || e.updated_at > cur.updated_at) map[e.id] = e;
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  // Outbox holds the latest unsent version of each entry id.
  function outboxPut(outbox, entry) {
    var rest = outbox.filter(function (e) { return e.id !== entry.id; });
    rest.push(entry);
    return rest;
  }

  // Build a stored entry from a food pick. updated_at is set on every write so edits win on the server.
  function makeEntry(fields, nowIso) {
    return {
      id: fields.id || newId(),
      log_date: fields.log_date,
      name: String(fields.name || "").trim().slice(0, 120),
      qty: fields.qty,
      unit: fields.unit,
      calories: Math.round(fields.calories),
      protein_g: Math.round(fields.protein_g * 10) / 10,
      source: fields.source,
      fdc_id: fields.fdc_id != null ? String(fields.fdc_id) : null,
      updated_at: nowIso
    };
  }

  // Tombstone: keeps the id so the removal syncs and the server never revives it.
  function tombstone(entry, nowIso) {
    return { id: entry.id, deleted: true, log_date: entry.log_date, updated_at: nowIso };
  }

  // Legacy one-time import: V1 log items have no date, no id; the client picks the date.
  function importLegacy(legacyItems, iso, nowIso) {
    return legacyItems.map(function (it) {
      return makeEntry({
        log_date: iso, name: it.n, qty: 1, unit: "serving",
        calories: Number(it.c) || 0, protein_g: Number(it.p) || 0, source: "import"
      }, nowIso);
    });
  }

  // Split an outbox into request batches (server accepts up to 200 per call).
  function batches(outbox, size) {
    size = size || 200;
    var out = [];
    for (var i = 0; i < outbox.length; i += size) out.push(outbox.slice(i, i + size));
    return out;
  }

  // Remove from the outbox everything the server answered for (applied, skipped, or rejected).
  // Rejections are dropped rather than retried forever; they are returned so the UI can say so.
  function settle(outbox, response) {
    var done = {};
    (response.results || []).forEach(function (r) { done[r.id] = true; });
    var rejected = (response.rejected || []).map(function (r) { return r.id; });
    rejected.forEach(function (id) { done[id] = true; });
    return { outbox: outbox.filter(function (e) { return !done[e.id]; }), rejected: rejected };
  }

  // Reduce a USDA result to a logged entry for a given quantity.
  function fromUsda(food, qty, unit) {
    var sg = food.serving ? food.serving.grams : null;
    var g = gramsFor(qty, unit, sg);
    if (g == null) return null;
    var s = scale(food.per_100g, g);
    return { name: food.name, qty: qty, unit: unit, calories: s.calories, protein_g: s.protein_g, source: "usda", fdc_id: food.fdc_id };
  }

  return {
    UNITS: UNITS, SOURCES: SOURCES,
    localIso: localIso, shiftIso: shiftIso, isIso: isIso, newId: newId,
    gramsFor: gramsFor, scale: scale, totals: totals, dayEntries: dayEntries,
    mergeById: mergeById, outboxPut: outboxPut, makeEntry: makeEntry, tombstone: tombstone,
    importLegacy: importLegacy, batches: batches, settle: settle, fromUsda: fromUsda
  };
});
