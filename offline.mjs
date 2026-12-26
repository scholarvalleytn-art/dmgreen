import { readFileSync, writeFileSync } from "node:fs";
const read = (name) => readFileSync("dist/client/" + name, "utf8");
const data = (path) =>
  "data:" +
  (path.endsWith("woff2") ? "font/woff2" : "image/webp") +
  ";base64," +
  readFileSync("dist/client/" + path, "base64");
const html = read("index.html");
const css = read(html.match(/href="\.\/([^"]+css)"/)[1]).replace(
  /url\(\.\/([^)]+)\)/g,
  (_, path) => "url(" + data("assets/" + path) + ")",
);
const js = read(
  html.match(/src="\.\/([^"]+js)" crossorigin/)?.[1] ||
    html.match(/src="\.\/(assets\/[^"]+js)"/)[1],
).replaceAll("./logo.webp", data("logo.webp"));
writeFileSync(
  "OPEN-ME.html",
  '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>D&amp;M Green</title><style>' +
    css.replaceAll("../hero.webp", data("hero.webp")) +
    '</style><body><div id="root"></div><script>' +
    read("config.js") +
    "\nwindow.DMG.localIndex=" +
    read("pip-index.json") +
    ";\n" +
    "\n" +
    js +
    "</script></body></html>",
);
