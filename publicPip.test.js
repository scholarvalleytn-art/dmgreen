import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { suggest } from "./src/publicPip.js";
const ctx = { window: {} };
runInNewContext(readFileSync("public/config.js", "utf8"), ctx);
const c = ctx.window.DMG.services;
test("website catalogue contains no amounts", () =>
  assert.ok(c.every((s) => s.plans.every((p) => !("price" in p)))));
test("portfolio scope and context", () => {
  const a = suggest("4 produit", undefined, c);
  assert.equal(a.kind, "range");
  assert.equal(a.plan, 2);
  assert.equal(suggest("4 products", { service: 2 }, c).service, 2);
  assert.equal(suggest("quels produits choisir ?", a, c).kind, "priority");
});
test("typo and co-products", () => {
  assert.equal(suggest("c'est quoi unitée fonctionelle", undefined, c).id, 2);
  assert.equal(
    suggest("glycerine et biodiesel", undefined, c).kind,
    "coproduct",
  );
});
test("individual quotes only", () => {
  for (const q of [
    "tarifs",
    "how much?",
    "EPD price",
    "bilan carbone devis",
    "بقداش",
  ])
    assert.equal(suggest(q, undefined, c).kind, "private");
});
