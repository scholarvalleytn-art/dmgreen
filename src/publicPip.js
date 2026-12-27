import { clean } from "./guide.js";
import { advise } from "./advisor.js";
import { lookup, answerFor } from "./retrieval.js";
export function suggest(q, last, catalog, choice) {
  if (choice) return advise(q, last, catalog, choice);
  const x = clean(q);
  const count = x.match(
    /\b(\d+|trois|quatre|cinq|three|four|five)\s*(?:produits?|products?|references?|variants?|variantes?)\b/,
  )?.[1];
  const prev = last?.service ?? -1;
  const custom = (kind, service = prev, plan = last?.plan ?? -1) => ({
    kind,
    service,
    plan,
  });
  if (
    /\b(prix|tarifs?|couts?|budget|devis|price[s]?|pricing|quote|fees?|costs?|rates?|how much)\b/.test(
      x,
    ) ||
    /بقداش|قداش السعر/.test(q)
  ) {
    const service = advise(q, last, catalog).service;
    return custom(
      "private",
      service < 0 ? prev : service,
      service === prev ? last?.plan : -1,
    );
  }
  if (/unit[e]* fonction+el+e?|functional unit/.test(x)) return answerFor(2);
  if (/co ?produ[ict]|glycer(in|ol)|biodiesel.*glycer/.test(x))
    return custom("coproduct", 0, -1);
  if (
    /quels? produits?|which products?|quelle[s]? reference[s]? choisir|what should i test/.test(
      x,
    )
  )
    return custom("priority", prev >= 0 ? prev : 0, -1);
  if (count && (+count >= 3 || Number.isNaN(+count))) {
    let service = /epd|fdes/.test(x)
      ? 3
      : /pcf|carbone produit|product carbon/.test(x)
        ? 2
        : /lca|acv/.test(x)
          ? 0
          : [0, 2, 3].includes(prev)
            ? prev
            : 0;
    return { ...custom("range", service, 2), count };
  }
  if (
    last?.kind === "range" &&
    /matiere|material|poids|weight|fabrication|process/.test(x)
  )
    return custom("variants");
  if (/^(bonjour|salut|hello|hi|bonsoir)$/.test(x))
    return custom("all", -1, -1);
  return lookup(q) || advise(q, last, catalog);
}
