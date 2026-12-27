import test from "node:test";
import assert from "node:assert/strict";
import { scenario } from "./src/scenario.js";
test("all 264 bottle combinations and target", () => {
  for (let w = 15; w <= 25; w++)
    for (let b of [0, 1])
      for (let s of [0, 1])
        for (let n of [0, 1])
          for (let v of [1000, 10000, 100000]) {
            const r = scenario(w, [b, s, n], v);
            const delta = (25 - w) * 2 + (w * b) / 2 + 7 * s + 3 * n;
            assert.equal(r.saved, (delta * v) / 1000);
            assert.equal(r.won, delta >= 19.5);
            assert.equal(r.total, 65 - delta);
          }
});
