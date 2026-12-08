// Run: node --test food-core.test.mjs   (from this folder)
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const FC = createRequire(import.meta.url)("./food-core.js");

test("local date helpers never use UTC and shift across month ends", () => {
  assert.equal(FC.localIso(new Date(2026, 11, 31, 23, 59)), "2026-12-31");
  assert.equal(FC.shiftIso("2026-12-31", 1), "2027-01-01");
  assert.equal(FC.shiftIso("2026-03-01", -1), "2026-02-28");
  assert.equal(FC.isIso("2026-02-30"), true); // format check only; server enforces real dates
  assert.equal(FC.isIso("26-1-1"), false);
});

test("newId is unique and matches the server id rule", () => {
  const ids = new Set();
  for (let i = 0; i < 500; i++) ids.add(FC.newId());
  assert.equal(ids.size, 500);
  for (const id of ids) assert.match(id, /^[A-Za-z0-9-]{8,64}$/);
});

test("unit conversion mirrors the server", () => {
  assert.equal(FC.gramsFor(150, "g", null), 150);
  assert.ok(Math.abs(FC.gramsFor(4, "oz", null) - 113.398) < 0.01);
  assert.equal(FC.gramsFor(2, "serving", 30), 60);
  assert.equal(FC.gramsFor(2, "serving", null), null);
  assert.equal(FC.gramsFor(1, "cup", 240), null);
});

test("scaling rounds calories to integers and protein to one decimal", () => {
  assert.deepEqual(FC.scale({ calories: 165, protein_g: 31 }, 100), { calories: 165, protein_g: 31 });
  assert.deepEqual(FC.scale({ calories: 165, protein_g: 31 }, 150), { calories: 248, protein_g: 46.5 });
});

test("totals sum calories and protein", () => {
  const t = FC.totals([{ calories: 100, protein_g: 5.5 }, { calories: 50, protein_g: 2.2 }]);
  assert.deepEqual(t, { calories: 150, protein_g: 7.7 });
});

test("dayEntries hides tombstones and other days", () => {
  const list = [
    { id: "a1", log_date: "2026-12-07", name: "x", calories: 1, protein_g: 0 },
    { id: "a2", log_date: "2026-12-07", deleted: true },
    { id: "a3", log_date: "2026-12-06", name: "y", calories: 1, protein_g: 0 }
  ];
  assert.deepEqual(FC.dayEntries(list, "2026-12-07").map(e => e.id), ["a1"]);
});

test("mergeById keeps the newer copy and never revives a tombstone", () => {
  const local = [{ id: "a1", updated_at: "2026-12-07T10:00:00Z", name: "old" }];
  const incoming = [
    { id: "a1", updated_at: "2026-12-07T09:00:00Z", name: "older" },
    { id: "a2", updated_at: "2026-12-07T09:00:00Z", deleted: true }
  ];
  const merged = FC.mergeById(local, incoming);
  const a1 = merged.find(e => e.id === "a1");
  assert.equal(a1.name, "old");
  assert.equal(merged.find(e => e.id === "a2").deleted, true);
});

test("outbox keeps only the latest unsent version per id", () => {
  let ob = FC.outboxPut([], { id: "a1", v: 1 });
  ob = FC.outboxPut(ob, { id: "a1", v: 2 });
  assert.deepEqual(ob, [{ id: "a1", v: 2 }]);
});

test("makeEntry trims names, rounds numbers, stamps updated_at", () => {
  const e = FC.makeEntry({ log_date: "2026-12-07", name: "  Egg  ", qty: 1, unit: "serving", calories: 72.4, protein_g: 6.26, source: "builtin" }, "2026-12-07T12:00:00.000Z");
  assert.equal(e.name, "Egg");
  assert.equal(e.calories, 72);
  assert.equal(e.protein_g, 6.3);
  assert.equal(e.updated_at, "2026-12-07T12:00:00.000Z");
  assert.match(e.id, /^[A-Za-z0-9-]{8,64}$/);
});

test("tombstone keeps id and date so the delete syncs", () => {
  const t = FC.tombstone({ id: "a1", log_date: "2026-12-07", name: "x" }, "2026-12-07T13:00:00.000Z");
  assert.deepEqual(t, { id: "a1", deleted: true, log_date: "2026-12-07", updated_at: "2026-12-07T13:00:00.000Z" });
});

test("legacy import uses the client-confirmed date and marks source import", () => {
  const out = FC.importLegacy([{ n: "Banana", c: 105, p: 1 }], "2026-12-01", "2026-12-07T14:00:00.000Z");
  assert.equal(out.length, 1);
  assert.equal(out[0].log_date, "2026-12-01");
  assert.equal(out[0].source, "import");
  assert.equal(out[0].unit, "serving");
  assert.equal(out[0].qty, 1);
});

test("batches split at 200 and settle drops answered and rejected ids", () => {
  const ob = Array.from({ length: 450 }, (_, i) => ({ id: "id" + String(i).padStart(6, "0") }));
  assert.deepEqual(FC.batches(ob).map(b => b.length), [200, 200, 50]);
  const { outbox, rejected } = FC.settle(ob.slice(0, 3), {
    results: [{ id: "id000000", status: "applied" }, { id: "id000001", status: "skipped" }],
    rejected: [{ id: "id000002", error: "id_conflict" }]
  });
  assert.deepEqual(outbox, []);
  assert.deepEqual(rejected, ["id000002"]);
});

test("USDA pick scales per 100 g and returns a logged entry", () => {
  const food = { fdc_id: "170", name: "Chicken", per_100g: { calories: 165, protein_g: 31 }, serving: { grams: 100, label: "100 g" } };
  const e = FC.fromUsda(food, 6, "oz");
  assert.equal(e.calories, 281); // 6 oz = 170.1 g
  assert.equal(e.protein_g, 52.7);
  assert.equal(e.source, "usda");
  assert.equal(FC.fromUsda({ ...food, serving: null }, 1, "serving"), null);
});
