// Run from the repository root after changing knowledge questions.
// Install playwright-core and Edge, then run node scripts/build-index.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { knowledge } from "../src/knowledge.js";
const { chromium } = createRequire(import.meta.url)("playwright-core");
const browser = await chromium.launch({ channel: "msedge", headless: true });
try {
  const page = await browser.newPage();
  await page.route("http://localhost:5187/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<title>Build Pip index</title>",
    }),
  );
  await page.goto("http://localhost:5187/");
  const rows = await page.evaluate(
    async ({ source, anchors }) => {
      const worker = new Worker(
        URL.createObjectURL(new Blob([source], { type: "text/javascript" })),
      );
      const rows = [];
      for (const pair of anchors) {
        const vectors = await new Promise((resolve, reject) => {
          worker.onerror = (e) => reject(Error(e.message));
          worker.onmessage = ({ data }) => {
            if (data.failure) reject(Error(data.failure));
            if (data.vectors) resolve(data.vectors);
          };
          worker.postMessage(pair);
        });
        rows.push(
          vectors.map((v) =>
            btoa(
              String.fromCharCode(...v.map((x) => Math.round(x * 127) & 255)),
            ),
          ),
        );
      }
      worker.terminate();
      return rows;
    },
    {
      source: readFileSync("src/encoder.worker.js", "utf8"),
      anchors: knowledge.map((k) => k.questions.slice(0, 4)),
    },
  );
  writeFileSync("public/pip-index.json", JSON.stringify(rows) + "\n");
  console.log(rows.length, "indexed topics");
} finally {
  await browser.close();
}
