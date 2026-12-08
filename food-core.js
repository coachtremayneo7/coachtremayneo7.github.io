/* Food Tracker V2 — pure logic (no DOM, no network). Mirrors worker/food-v2-extension.js limits and math.
   Loaded by food-tracker.html as a plain script; also loaded by node tests via require. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.FoodCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  var UNITS = ["g", "oz", "ml", "serving", "cup", "tbsp", "tsp", "piece"];
  var SOURCES = ["builtin", "usda", "custom", "import"];
  var G_PER_OZ = 28.3495;
  var ID_RE = /^[A-Za-z0-9-]{8,64}$/;
  var LIMITS = {
    nameMax: 120, qtyMin: 0.01, qtyMax: 10000,
    calMin: 0, calMax: 5000, proMin: 0, proMax: 500, batchMax: 200
  };

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // Local calendar date as YYYY-MM-DD (never UTC).
  function localIso(d) { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  // Server's notion of "today" (Chicago), used for the future-date limit.
  function chicagoIso(d) { return (d || new Date()).toLocaleDateString("en-CA", { timeZone: "America/Chicago" }); }

  function shiftIso(iso, days) {
    var p = iso.split("-").map(Number);
    return localIso(new Date(p[0], p[1] - 1, p[2] + days));
  }

  function isIso(s) {
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = s.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return d.getFullYear() === p[0] && d.getMonth() === p[1] - 1 && d.getDate() === p[2];
  }

  function newId() {
    var a = new Uint8Array(12);
    if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(a);
    else for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
    var hex = "";
    for (var j = 0; j < a.length; j++) hex += (a[j] < 16 ? "0" : "") + a[j].toString(16);
    return "f" + Date.now().toString(36) + hex;
  }

  // Storage namespace per client link, so two clients on one browser never share a log.
  function namespaceFor(token) {
    if (!token) return "local";
    var h1 = 0x811c9dc5, h2 = 0x9e3779b9;
    for (var i = 0; i < token.length; i++) {
      var c = token.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ c, 0x85ebca6b) >>> 0;
    }
    return "c" + h1.toString(16) + h2.toString(16);
  }

  function num(v, min, max) { return typeof v === "number" && isFinite(v) && v >= min && v <= max; }

  // Same limits as the server. Returns an error code or null.
  function validateEntry(e) {
    if (!e || typeof e !== "object") return "bad_entry";
    if (typeof e.id !== "string" || !ID_RE.test(e.id)) return "bad_id";
    if (!isIso(e.log_date) || e.log_date > shiftIso(chicagoIso(), 1)) return "bad_date";
    if (e.deleted === true) return null;
    if (typeof e.name !== "string" || !e.name.trim() || e.name.trim().length > LIMITS.nameMax) return "bad_name";
    if (!num(e.qty, LIMITS.qtyMin, LIMITS.qtyMax)) return "bad_qty";
    if (UNITS.indexOf(e.unit) < 0) return "bad_unit";
    if (!num(e.calories, LIMITS.calMin, LIMITS.calMax)) return "bad_calories";
    if (!num(e.protein_g, LIMITS.proMin, LIMITS.proMax)) return "bad_protein";
    if (SOURCES.indexOf(e.source) < 0) return "bad_source";
    if (e.fdc_id != null && !/^\d{1,20}$/.test(String(e.fdc_id))) return "bad_fdc_id";
    return null;
  }

  function gramsFor(qty, unit, servingGrams) {
    if (unit === "g") return qty;
    if (unit === "oz") return qty * G_PER_OZ;
    if (unit === "serving") return servingGrams ? qty * servingGrams : null;
    return null;
  }

  // Scale a per-100 g pair to grams. Same rounding as the server.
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

  // Live entries for one day. Tombstones are never shown.
  function dayEntries(list, iso) {
    return list.filter(function (e) { return !e.deleted && e.log_date === iso; });
  }

  // Newer copy of each id wins; a tombstone is kept as a tombstone (never revived by an older live copy).
  function mergeById(list, incoming) {
    var map = {};
    list.forEach(function (e) { map[e.id] = e; });
    incoming.forEach(function (e) {
      var cur = map[e.id];
      if (!cur) { map[e.id] = e; return; }
      if (cur.deleted) return;                      // a tombstone is permanent, as on the server
      if (e.deleted) { map[e.id] = e; return; }     // a delete beats any live copy
      if (e.updated_at > cur.updated_at) map[e.id] = e;
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  // Outbox holds the latest unsent version of each entry id.
  function outboxPut(outbox, entry) {
    var rest = outbox.filter(function (e) { return e.id !== entry.id; });
    rest.push(entry);
    return rest;
  }

  // A stored entry from a user action. updated_at is stamped on every write; epoch is the purge epoch at creation.
  function makeEntry(fields, nowIso) {
    return {
      id: fields.id || newId(),
      log_date: fields.log_date,
      name: String(fields.name || "").trim(),
      qty: fields.qty,
      unit: fields.unit,
      calories: Math.round(fields.calories),
      protein_g: Math.round(fields.protein_g * 10) / 10,
      source: fields.source,
      fdc_id: fields.fdc_id != null ? String(fields.fdc_id) : null,
      updated_at: nowIso,
      epoch: fields.epoch || ""
    };
  }

  // Tombstone keeps id and date so the removal syncs to every device.
  function tombstone(entry, nowIso, epoch) {
    return { id: entry.id, deleted: true, log_date: entry.log_date, updated_at: nowIso, epoch: epoch || "" };
  }

  // Epoch reconciliation: the server issues a new epoch on every purge. A device whose epoch differs
  // drops all local entries and queued writes (purge wins everywhere). Returns the namespace state to keep.
  function reconcileEpoch(data, serverEpoch) {
    var cur = data && typeof data.epoch === "string" ? data.epoch : "";
    if (cur === serverEpoch) return { data: data || { epoch: "", entries: [], outbox: [] }, changed: false };
    return { data: { epoch: serverEpoch, entries: [], outbox: [] }, changed: true };
  }

  // Legacy V1 items have no date or id. Invalid items are skipped and counted.
  function importLegacy(legacyItems, iso, nowIso, epoch) {
    var out = [], skipped = 0;
    legacyItems.forEach(function (it) {
      var e = makeEntry({
        log_date: iso, name: it && it.n, qty: 1, unit: "serving",
        calories: Number(it && it.c), protein_g: Number(it && it.p), source: "import", epoch: epoch
      }, nowIso);
      if (validateEntry(e)) { skipped++; return; }
      out.push(e);
    });
    return { entries: out, skipped: skipped };
  }

  function batches(outbox, size) {
    size = size || LIMITS.batchMax;
    var out = [];
    for (var i = 0; i < outbox.length; i += size) out.push(outbox.slice(i, i + size));
    return out;
  }

  // Snapshot of the exact versions being sent. Used by settle so a newer edit made mid-request survives.
  function snapshot(batch) {
    var s = {};
    batch.forEach(function (e) { s[e.id] = JSON.stringify(e); });
    return s;
  }

  // Remove only the exact sent versions the server answered for. Newer local versions stay queued.
  function settle(outbox, response, sent) {
    var answered = {};
    (response.results || []).forEach(function (r) { answered[r.id] = true; });
    var rejected = (response.rejected || []).map(function (r) { return r.id; });
    rejected.forEach(function (id) { answered[id] = true; });
    return {
      outbox: outbox.filter(function (e) { return !(answered[e.id] && sent[e.id] === JSON.stringify(e)); }),
      rejected: rejected
    };
  }

  function fromUsda(food, qty, unit) {
    var sg = food.serving ? food.serving.grams : null;
    var g = gramsFor(qty, unit, sg);
    if (g == null) return null;
    var s = scale(food.per_100g, g);
    return { name: food.name, qty: qty, unit: unit, calories: s.calories, protein_g: s.protein_g, source: "usda", fdc_id: food.fdc_id };
  }

  return {
    LIMITS: LIMITS, UNITS: UNITS, SOURCES: SOURCES,
    localIso: localIso, chicagoIso: chicagoIso, shiftIso: shiftIso, isIso: isIso, newId: newId,
    namespaceFor: namespaceFor, validateEntry: validateEntry,
    gramsFor: gramsFor, scale: scale, totals: totals, dayEntries: dayEntries,
    mergeById: mergeById, outboxPut: outboxPut, makeEntry: makeEntry, tombstone: tombstone,
    reconcileEpoch: reconcileEpoch, importLegacy: importLegacy,
    batches: batches, snapshot: snapshot, settle: settle, fromUsda: fromUsda
  };
});
