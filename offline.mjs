import { readFileSync, writeFileSync } from "node:fs";
const read = (name) => readFileSync("dist/client/" + name, "utf8");
const data = (path) =>
  "data:" +
  (path.endsWith("woff2")
    ? "font/woff2"
    : path.endsWith("jpg")
      ? "image/jpeg"
      : "image/webp") +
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
)
  .replaceAll("./logo.webp", data("logo.webp"))
  .replaceAll("./study0.jpg", data("study0.jpg"))
  .replaceAll("./study1.jpg", data("study1.jpg"))
  .replaceAll("./study2.jpg", data("study2.jpg"))
  .replaceAll("./study3.jpg", data("study3.jpg"))
  .replaceAll("./study4.jpg", data("study4.jpg"))
  .replaceAll("./study5.jpg", data("study5.jpg"))
  .replaceAll("./study6.jpg", data("study6.jpg"));
writeFileSync(
  "OPEN-ME.html",
  '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>D&amp;M Green</title><style>' +
    css.replaceAll("../hero.webp", data("hero.webp")) +
    '</style><body><div id="root"></div><script>' +
    read("config.js") +
    "\n" +
    js +
    "</script></body></html>",
);
