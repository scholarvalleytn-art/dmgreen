import { clean } from "./guide.js";
import { knowledge } from "./knowledge.js";

const normalise = (q) =>
  clean(q.replaceAll("₂", "2"))
    .replace(/^(bonjour|hello|hi|svp|please) /, "")
    .replace(/ (please|svp|merci)$/, "");
const exact = new Map(
  knowledge.flatMap((topic, i) =>
    topic.questions.map((question) => [normalise(question), i]),
  ),
);
export function answerFor(id, semantic = false) {
  const { service, plan } = knowledge[id];
  return { kind: "knowledge", service, plan, id, semantic };
}
export function lookup(q) {
  const id = exact.get(normalise(q));
  return id === undefined ? null : answerFor(id);
}
export function canSearch(q, base) {
  const x = normalise(q);
  if (
    /^(merci|thank you|thanks|salut|how are you|comment ca va|who are you|qui es tu|can you help|what do you do)\b/.test(
      x,
    )
  )
    return false;
  // A recognised service request already has a useful package menu.
  if (
    base.kind === "menu" &&
    /^(?:(?:i need|we need|je veux|je souhaite|i want|what is|what s|c est quoi|explain|tell me about) )?(?:(?:a|an|une?|l|the) )?(?:epd|pcf|lca|acv|bilan carbone|product carbon footprint|empreinte carbone produit|life cycle assessment|analyse du cycle de vie|corporate carbon footprint)$/.test(
      x,
    )
  )
    return false;
  // Keep account data, transactional requests, explicit exclusions and scope limits out of semantic routing.
  return (
    ["clarify", "menu"].includes(base.kind) &&
    x.split(" ").length >= 3 &&
    !/\b(not|without|sans|pas|ni|prix|tarif|tarifs|prices?|pricing|budget|devis|cost|fees|tnd|combien|how much|quote|bonjour|hello)\b/.test(
      x,
    ) &&
    !q.includes("@")
  );
}
export function unpack(rows) {
  return rows.map((pair) =>
    pair.map((text) => {
      const bytes = Int8Array.from(atob(text), (c) => c.charCodeAt(0));
      const norm = Math.hypot(...bytes);
      if (bytes.length !== 384 || !norm) throw Error("Invalid MiniLM index");
      return Float32Array.from(bytes, (x) => x / norm);
    }),
  );
}
export function nearest(vector, index) {
  const scores = index
    .map((pair, id) => ({
      id,
      score: Math.max(
        ...pair.map((anchor) =>
          anchor.reduce((acc, x, i) => acc + x * vector[i], 0),
        ),
      ),
    }))
    .sort((a, b) => b.score - a.score);
  const [best, next] = scores;
  if (!(best.score >= 0.64 && best.score - next.score >= 0.045)) return null;
  return answerFor(best.id, true);
}
export function allowAutomaticSearch({ onLine, connection, deviceMemory }) {
  return (
    onLine !== false &&
    !connection?.saveData &&
    !connection?.metered &&
    connection?.type !== "cellular" &&
    !["slow-2g", "2g", "3g"].includes(connection?.effectiveType) &&
    !(deviceMemory && deviceMemory <= 2)
  );
}
