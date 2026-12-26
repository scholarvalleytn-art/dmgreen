import source from "./encoder.worker.js?raw";
import rows from "./pip-index.json";
import { nearest, unpack } from "./retrieval";

let index;
export function createSearch() {
  let worker, idle, timer, rejectPending;
  function close() {
    clearTimeout(idle);
    clearTimeout(timer);
    worker?.terminate();
    worker = null;
    rejectPending?.(Error("Search stopped"));
    rejectPending = null;
  }
  function find(q, progress) {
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
          index ??= unpack(rows);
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
