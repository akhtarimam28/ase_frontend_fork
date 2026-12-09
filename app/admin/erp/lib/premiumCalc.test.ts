// Run: npx tsx --test app/admin/erp/lib/premiumCalc.test.ts
// Reference: 15 kWp hybrid quote ASE/26-27/212 (Vrindavan), ₹10,22,000 incl. GST, 15.36 kWh battery.
import { test } from "node:test";
import assert from "node:assert/strict";
import { backupLabel, environment, generation, roi, usableKwh } from "./premiumCalc";

const g = generation({ kwp: 15 });
const r = roi(1022000, g.rows);
const e = environment(g.lifetimeUnits);

test("generation and savings", () => {
  assert.equal(g.annual, 24645);
  assert.equal(g.year1Savings, 172515);
  assert.equal(Math.round(g.rows[4].units), 24253);
  assert.equal(g.rows[4].tariff.toFixed(2), "7.88");
  assert.equal(Math.round(g.lifetimeSavings), 5960358);
});

test("returns", () => {
  assert.equal(r.payback!.toFixed(1), "5.6");
  assert.equal(Math.round(r.roiPct), 483);
  assert.equal((r.irr! * 100).toFixed(1), "19.1");
});

test("environment", () => {
  assert.equal(e.co2T.toFixed(1), "481.7");
  assert.equal(e.trees, 918);
  assert.equal(Math.round(e.waterKl), 940);
});

test("battery backup", () => {
  const wh = usableKwh(15.36) * 1000;
  assert.equal(backupLabel(wh, 1000), "≈ 13 hrs");
  assert.equal(backupLabel(wh, 15000), "≈ 53 min");
  assert.equal(backupLabel(wh, 3000), "≈ 4.4 hrs");
});
