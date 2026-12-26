// IA avec repli sur le classement local : l'assistant marche même si l'API est en panne.
const INDEX = { lca: 0, corporate: 1, epd: 2, pcf: 3, unclear: -1 };

export async function analyze(message, lang, classify, endpoint = "/api/analyze") {
  try {
    const r = await fetch(endpoint, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ message, lang }), signal: AbortSignal.timeout(16_000),
    });
    if (!r.ok) throw new Error(String(r.status));
    const d = await r.json();
    if (!(d.study in INDEX) || !Array.isArray(d.questions)) throw new Error("bad_reply");
    return { ...d, study: INDEX[d.study], source: "ai" };
  } catch {
    return { study: classify(message), reason: "", product: "", market: "", questions: [], source: "local" };
  }
}
