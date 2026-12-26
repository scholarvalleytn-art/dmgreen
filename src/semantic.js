import source from "./encoder.worker.js?raw";

import { nearest, unpack } from "./retrieval";

let index;
export function createSearch() {
  let worker, idle, timer, rejectPending;
  let revision = 0;
  function close() {
    revision++;
    clearTimeout(idle);
    clearTimeout(timer);
    worker?.terminate();
    worker = null;
    rejectPending?.(Error("Search stopped"));
    rejectPending = null;
  }
  async function find(q, progress) {
    if (!index) {
      const task = ++revision;
      const rows =
        window.DMG.localIndex ??
        (await fetch("./pip-index.json", {
          signal: AbortSignal.timeout(12000),
        }).then((r) => r.json()));
      if (task !== revision) throw Error("Search cancelled");
      index = unpack(rows);
    }
    clearTimeout(idle);
    if (!worker) {
      const url = URL.createObjectURL(
        new Blob([source], { type: "text/javascript" }),
      );
      try {
        // Classic workers also support dynamic import from the standalone file preview.
        worker = new Worker(url);
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    return new Promise((resolve, reject) => {
      rejectPending = reject;
      timer = setTimeout(close, 180000);
      worker.onerror = close;
      worker.onmessage = ({ data }) => {
        if (data.failure) return close();
        if (data.percent !== undefined) return progress(data.percent);
        clearTimeout(timer);
        rejectPending = null;
        try {
          resolve(nearest(data.vectors[0], index));
        } catch (error) {
          reject(error);
        }
        idle = setTimeout(close, 90000);
      };
      worker.postMessage([q]);
    });
  }
  return { find, close };
}
