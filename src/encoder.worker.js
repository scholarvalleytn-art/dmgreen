// Dedicated worker. Only model files are requested. No inference endpoint.
const revision = "2c4055b12046f11709e9df2c122e59ffbdc2f900";
let encoder;
async function load() {
  const { env, pipeline } =
    await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js");
  env.allowLocalModels = false;
  env.useBrowserCache = typeof caches !== "undefined";
  env.backends.onnx.wasm.numThreads = 1;
  return pipeline(
    "feature-extraction",
    "Xenova/paraphrase-multilingual-MiniLM-L12-v2",
    {
      dtype: "q8",
      device: "wasm",
      revision,
      progress_callback: (info) => {
        if (info.status === "progress" && info.file.endsWith(".onnx"))
          self.postMessage({ percent: Math.floor(info.progress) });
      },
    },
  );
}
self.onmessage = async ({ data }) => {
  try {
    encoder ??= load();
    const model = await encoder;
    const result = await model(data, { pooling: "mean", normalize: true });
    self.postMessage({ vectors: result.tolist() });
  } catch (error) {
    self.postMessage({ failure: String(error) });
  }
};
