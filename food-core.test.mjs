// Run: node --test food-core.test.mjs   (from this folder)
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const FC = createRequire(import.meta.url)("./food-core.js");

const NOW = "2026-12-07T12:00:00.000Z";
const TODAY = "2026-12-07";
const base = (over = {}) => ({
  id: "f-aaaaaaaa-0001", log_date: TODAY, name: "Egg", qty: 1, unit: "serving",
  calories: 72, protein_g: 6, source: "builtin", fdc_id: null, updated_at: NOW, epoch: "", ...over,
});

// ---- dates and ids ----
test("local date helpers never use UTC and shift across month ends", () => {
  assert.equal(FC.localIso(new Date(2026, 11, 31, 23, 59)), "2026-12-31");
  assert.equal(FC.shiftIso("2026-12-31", 1), "2027-01-01");
  assert.equal(FC.shiftIso("2026-03-01", -1), "2026-02-28");
  assert.equal(FC.isIso("2026-02-30"), false); // real calendar dates only
  assert.equal(FC.isIso("26-1-1"), false);
});

test("newId is unique and matches the server id rule", () => {
  const ids = new Set();
  for (let i = 0; i < 500; i++) ids.add(FC.newId());
  assert.equal(ids.size, 500);
  for (const id of ids) assert.match(id, /^[A-Za-z0-9-]{8,64}$/);
});

// ---- namespaces (shared browser isolation) ----
test("each client token gets its own storage namespace; no token is 'local'", () => {
  const a = FC.namespaceFor("tokA1aaaaaaaaaaaaaaaaaaaaaaaaaaaa");
  const b = FC.namespaceFor("tokB1ccccccccccccccccccccccccccccc");
  assert.notEqual(a, b);
  assert.equal(FC.namespaceFor("tokA1aaaaaaaaaaaaaaaaaaaaaaaaaaaa"), a); // stable
  assert.equal(FC.namespaceFor(""), "local");
  assert.match(a, /^c[0-9a-f]+$/);
});

// ---- validation mirrors the server ----
test("validation accepts a well-formed entry", () => {
  assert.equal(FC.validateEntry(base()), null);
});
test("validation rejects each out-of-range or malformed field", () => {
  assert.equal(FC.validateEntry(base({ name: "   " })), "bad_name");
  assert.equal(FC.validateEntry(base({ name: "x".repeat(121) })), "bad_name");
  assert.equal(FC.validateEntry(base({ qty: 0 })), "bad_qty");
  assert.equal(FC.validateEntry(base({ qty: 10001 })), "bad_qty");
  assert.equal(FC.validateEntry(base({ unit: "bucket" })), "bad_unit");
  assert.equal(FC.validateEntry(base({ calories: -1 })), "bad_calories");
  assert.equal(FC.validateEntry(base({ calories: 5001 })), "bad_calories");
  assert.equal(FC.validateEntry(base({ protein_g: 501 })), "bad_protein");
  assert.equal(FC.validateEntry(base({ source: "barcode" })), "bad_source");
  assert.equal(FC.validateEntry(base({ fdc_id: "12a" })), "bad_fdc_id");
  assert.equal(FC.validateEntry(base({ id: "short" })), "bad_id");
  assert.equal(FC.validateEntry(base({ log_date: "2026-02-30" })), "bad_date");
});
test("a date more than one day after today (Chicago) is rejected; tomorrow is allowed", () => {
  const today = FC.chicagoIso();
  assert.equal(FC.validateEntry(base({ log_date: FC.shiftIso(today, 1) })), null);
  assert.equal(FC.validateEntry(base({ log_date: FC.shiftIso(today, 2) })), "bad_date");
});
test("a tombstone needs only id, date and timestamp", () => {
  assert.equal(FC.validateEntry({ id: "f-aaaaaaaa-0001", deleted: true, log_date: TODAY, updated_at: NOW }), null);
});

// ---- scaling and totals ----
test("unit conversion mirrors the server", () => {
  assert.equal(FC.gramsFor(150, "g", null), 150);
  assert.ok(Math.abs(FC.gramsFor(4, "oz", null) - 113.398) < 0.01);
  assert.equal(FC.gramsFor(2, "serving", 30), 60);
  assert.equal(FC.gramsFor(2, "serving", null), null);
  assert.equal(FC.gramsFor(1, "cup", 240), null);
});
test("scaling rounds calories to integers and protein to one decimal", () => {
  assert.deepEqual(FC.scale({ calories: 165, protein_g: 31 }, 150), { calories: 248, protein_g: 46.5 });
});
test("totals sum calories and protein", () => {
  assert.deepEqual(FC.totals([{ calories: 100, protein_g: 5.5 }, { calories: 50, protein_g: 2.2 }]), { calories: 150, protein_g: 7.7 });
});
test("dayEntries hides tombstones and other days", () => {
  const list = [base({ id: "a1-aaaaaaaa" }), base({ id: "a2-aaaaaaaa", deleted: true }), base({ id: "a3-aaaaaaaa", log_date: "2026-12-06" })];
  assert.deepEqual(FC.dayEntries(list, TODAY).map((e) => e.id), ["a1-aaaaaaaa"]);
});

// ---- cross-device deletes and tombstones ----
test("a remote tombstone removes the live copy on this device", () => {
  const local = [base({ updated_at: "2026-12-07T10:00:00Z" })];
  const merged = FC.mergeById(local, [{ id: base().id, deleted: true, log_date: TODAY, updated_at: "2026-12-07T11:00:00Z" }]);
  assert.equal(merged[0].deleted, true);
  assert.equal(FC.dayEntries(merged, TODAY).length, 0);
});
test("a tombstone is permanent: a newer live copy cannot revive it", () => {
  const tomb = { id: base().id, deleted: true, log_date: TODAY, updated_at: "2026-12-07T11:00:00Z" };
  const merged = FC.mergeById([tomb], [base({ updated_at: "2026-12-07T15:00:00Z" })]);
  assert.equal(merged[0].deleted, true);
});
test("a newer live edit replaces an older live copy", () => {
  const merged = FC.mergeById([base({ calories: 72 })], [base({ calories: 150, updated_at: "2026-12-07T13:00:00Z" })]);
  assert.equal(merged[0].calories, 150);
});

// ---- outbox: race-safe settling ----
test("outbox keeps only the latest unsent version per id", () => {
  let ob = FC.outboxPut([], { id: "a1-aaaaaaaa", v: 1 });
  ob = FC.outboxPut(ob, { id: "a1-aaaaaaaa", v: 2 });
  assert.deepEqual(ob, [{ id: "a1-aaaaaaaa", v: 2 }]);
});
test("acknowledging an older version does not remove a newer pending edit", () => {
  const v1 = base({ calories: 72, updated_at: "2026-12-07T12:00:00Z" });
  const sent = FC.snapshot([v1]);            // v1 is in flight
  const v2 = base({ calories: 150, updated_at: "2026-12-07T12:01:00Z" }); // edit made mid-request
  const outbox = FC.outboxPut([v1], v2);
  const r = FC.settle(outbox, { results: [{ id: v1.id, status: "applied" }], rejected: [] }, sent);
  assert.equal(r.outbox.length, 1);
  assert.equal(r.outbox[0].calories, 150);   // the newer edit still syncs
});
test("acknowledging the exact sent version clears it", () => {
  const v1 = base();
  const r = FC.settle([v1], { results: [{ id: v1.id, status: "skipped" }], rejected: [] }, FC.snapshot([v1]));
  assert.deepEqual(r.outbox, []);
});
test("a rejected item is cleared and reported, not retried forever", () => {
  const v1 = base();
  const r = FC.settle([v1], { results: [], rejected: [{ id: v1.id, error: "id_conflict" }] }, FC.snapshot([v1]));
  assert.deepEqual(r.outbox, []);
  assert.deepEqual(r.rejected, [v1.id]);
});
test("batches split at 200 entries", () => {
  const ob = Array.from({ length: 450 }, (_, i) => ({ id: "id" + String(i).padStart(6, "0") }));
  assert.deepEqual(FC.batches(ob).map((b) => b.length), [200, 200, 50]);
});

// ---- entry construction, epochs and purge ----
test("makeEntry trims names, rounds numbers, stamps updated_at and epoch", () => {
  const e = FC.makeEntry({ log_date: TODAY, name: "  Egg  ", qty: 1, unit: "serving", calories: 72.4, protein_g: 6.26, source: "builtin", epoch: "ep1" }, NOW);
  assert.equal(e.name, "Egg");
  assert.equal(e.calories, 72);
  assert.equal(e.protein_g, 6.3);
  assert.equal(e.epoch, "ep1");
});
test("tombstone keeps id, date and epoch so the delete syncs", () => {
  const t = FC.tombstone({ id: "f-aaaaaaaa-0001", log_date: TODAY }, NOW, "ep1");
  assert.deepEqual(t, { id: "f-aaaaaaaa-0001", deleted: true, log_date: TODAY, updated_at: NOW, epoch: "ep1" });
});
test("same epoch keeps local data; a new server epoch (purge elsewhere) drops entries and queued writes", () => {
  const data = { epoch: "ep1", entries: [base()], outbox: [base()] };
  const same = FC.reconcileEpoch(data, "ep1");
  assert.equal(same.changed, false);
  assert.equal(same.data.entries.length, 1);
  const purged = FC.reconcileEpoch(data, "ep2");
  assert.equal(purged.changed, true);
  assert.deepEqual(purged.data, { epoch: "ep2", entries: [], outbox: [] });
});
test("a device that has never synced starts at the empty epoch and keeps its data", () => {
  const r = FC.reconcileEpoch(undefined, "");
  assert.equal(r.changed, false);
  assert.equal(r.data.epoch, "");
});

// ---- legacy import ----
test("legacy import uses the client-confirmed date and skips invalid items", () => {
  const out = FC.importLegacy(
    [{ n: "Banana", c: 105, p: 1 }, { n: "", c: 10, p: 0 }, { n: "Bad", c: 99999, p: 0 }],
    "2026-12-01", NOW, "ep1");
  assert.equal(out.entries.length, 1);
  assert.equal(out.skipped, 2);
  assert.equal(out.entries[0].log_date, "2026-12-01");
  assert.equal(out.entries[0].source, "import");
  assert.equal(out.entries[0].epoch, "ep1");
});

// ---- USDA ----
test("USDA pick scales per 100 g and returns a logged entry", () => {
  const food = { fdc_id: "170", name: "Chicken", per_100g: { calories: 165, protein_g: 31 }, serving: { grams: 100, label: "100 g" } };
  const e = FC.fromUsda(food, 6, "oz");
  assert.equal(e.calories, 281);
  assert.equal(e.protein_g, 52.7);
  assert.equal(e.source, "usda");
  assert.equal(FC.fromUsda({ ...food, serving: null }, 1, "serving"), null);
});
