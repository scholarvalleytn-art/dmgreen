import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { knowledge } from "./src/knowledge.js";
import { lookup, canSearch, unpack, nearest } from "./src/retrieval.js";
const index = unpack(JSON.parse(readFileSync("public/pip-index.json", "utf8")));
test("each bilingual question retrieves its own answer without downloading a model", () => {
  assert.equal(knowledge.length, index.length);
  knowledge.forEach((topic, id) => {
    assert.equal(topic.questions.length, 8);
    assert.ok(topic.answer.every(Boolean));
    topic.questions.forEach((q) => assert.equal(lookup(q)?.id, id, q));
  });
});
test("MiniLM anchor vectors identify each topic and reject weak or tied matches", () => {
  index.forEach((pair, id) =>
    pair.forEach((v) => assert.equal(nearest(v, index)?.id, id)),
  );
  assert.equal(nearest(new Float32Array(384), index), null);
  assert.equal(nearest(index[0][0], [index[0], index[0]]), null);
});
test("skip paid, scoped, and negated requests during semantic fallback", () => {
  const fallback = { kind: "clarify" };
  for (const q of [
    "not a product footprint",
    "combien pour mon entreprise",
    "what is your budget",
    "send to me@example.com",
  ])
    assert.equal(canSearch(q, fallback), false);
  for (const kind of ["plan", "book", "all", "custom", "docs", "knowledge"])
    assert.equal(
      canSearch("What information about olive oil?", { kind }),
      false,
    );
  assert.equal(canSearch("What information about olive oil?", fallback), true);
});
