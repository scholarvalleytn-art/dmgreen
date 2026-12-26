import { clean, classify } from "./guide.js";

// The assessment guide lists EPD before PCF. The pricing catalogue reverses them.
export const guideIndex = [0, 1, 3, 2];
const groups =
  /\b(gamme|famille|range|family|variantes|variants|references|three products|trois produits|3 products|3 produits)\b/;
const multiSite =
  /\b(multi ?sites?|(?:plusieurs|multiple|several|two|three|deux|trois|[2-9]) (?:sites?|factories|usines?|filiales?|plants?))\b/;
const beyondGate =
  /\b(grave|fin de vie|usage phase|use phase|cycle complet|full life cycle|end of life|utilisation|recyclage|disposal)\b/;
const price =
  /\b(prix|cout|combien|devis|tarifs?|budget|costs?|pricing|prices?|how much|fees?|tnd|dt|rates?)\b/;
const scope3 =
  /\b(scope[s]? .*3|scope 3|achats|fournisseurs|suppliers|value chain|supply chain|chaine de valeur|indirectes)\b/;
const compare =
  /compar|versus|\b(vs|deux|two|2) (emballages|products|produits|materials|materiaux|options|bottles|bouteilles)|plastique ou carton/;
const single =
  /\b(un seul|un|une|one|single|1) (seul |single )?(produit|product|reference|bouteille|bottle|article|packaging|emballage)\b/;
export const needs = [
  [
    ["Un seul produit", "One product"],
    ["Comparer deux options", "Compare two options"],
    ["Trois variantes", "Three variants"],
  ],
  [
    ["Scopes 1 et 2", "Scopes 1 and 2"],
    ["Inclure le scope 3", "Include scope 3"],
    ["Plusieurs sites", "Multiple sites"],
  ],
  [
    ["Sortie d’usine", "Factory gate"],
    ["Jusqu’à la fin de vie", "Through end of life"],
    ["Trois variantes", "Three variants"],
  ],
  [
    ["Vérifier mes données", "Check readiness"],
    ["Préparer une EPD", "Prepare one EPD"],
    ["EPD de gamme", "Family EPD"],
  ],
];
export const prompts = [
  [
    "Combien de produits souhaitez-vous étudier ?",
    "How many products do you want to assess?",
  ],
  [
    "Quels sites et quelles émissions souhaitez-vous couvrir ?",
    "Which sites and emissions should we cover?",
  ],
  [
    "Où souhaitez-vous arrêter le calcul ?",
    "Where should the footprint calculation end?",
  ],
  [
    "Avez-vous besoin d’un diagnostic ou d’un dossier à soumettre ?",
    "Do you need a readiness review or a submission file?",
  ],
];

function matchService(x) {
  if (
    /\b(epds?|fdes|15804|14025|declaration environnementale|environmental product declaration|pcr)\b/.test(
      x,
    )
  )
    return 3;
  if (/\b(pcf|14067|product carbon|empreinte carbone produit)\b/.test(x))
    return 2;
  if (
    /\b(acv|lca|life cycle assessment|analyse du cycle de vie|14044|14040)\b/.test(
      x,
    )
  )
    return 0;
  if (
    /\b(scopes? [123]|bilan carbone|corporate|organisation|organization|company emissions|14064|inventaire ges)\b/.test(
      x,
    ) ||
    multiSite.test(x)
  )
    return 1;
  if (/carbon|co2|emissions/.test(x)) {
    if (
      /produit|product|bouteille|bottle|unite|unit|par |per |packaging|emballage/.test(
        x,
      )
    )
      return 2;
    if (/entreprise|company|factory|site|usine|business/.test(x)) return 1;
  }
  if (compare.test(x) || groups.test(x) || single.test(x)) return 0;
  return guideIndex.indexOf(classify(x));
}
function tier(s, x) {
  if (s === 0)
    return groups.test(x)
      ? 2
      : compare.test(x)
        ? 1
        : single.test(x) ||
            /screening|simplifie|hotspots|premiere estimation/.test(x)
          ? 0
          : -1;
  if (s === 1)
    return multiSite.test(x)
      ? 2
      : scope3.test(x)
        ? 1
        : /scopes? 1|scope 2|first inventory|premier bilan|direct emissions|emissions directes/.test(
              x,
            )
          ? 0
          : -1;
  if (s === 2)
    return groups.test(x)
      ? 2
      : beyondGate.test(x)
        ? 1
        : /factory gate|cradle to gate|sortie (d )?usine|fabrication|manufacturing/.test(
              x,
            )
          ? 0
          : -1;
  if (s === 3)
    return groups.test(x)
      ? 2
      : /diagnostic|readiness|pre requis|prerequis|eligib|check readiness|verifier mes donnees|missing data/.test(
            x,
          )
        ? 0
        : /prepar|redig|dossier|submit|publier|publish|tender|appel d offres|verification|need an epd|besoin d une epd/.test(
              x,
            )
          ? 1
          : -1;
  return -1;
}
export function advise(q, previous = {}, catalog, choice = {}) {
  const x = clean(q);
  const prev = previous.service ?? -1;
  const result = (kind, service = prev, plan = previous.plan ?? -1) => ({
    kind,
    service,
    plan,
  });
  if (choice.service !== undefined)
    return result(
      choice.plan === undefined ? "menu" : "plan",
      choice.service,
      choice.plan ?? -1,
    );
  if (
    choice.kind === "all" ||
    /tous les tarifs|tous les prix|all prices|all services|toutes les prestations|autres services|other services|start over|recommencer/.test(
      x,
    )
  )
    return result("all", -1, -1);
  if (/rdv|rendez vous|horaire|meeting|book|appointment/.test(x))
    return result("book");
  if (/pas de |pas d |without |not an? |sans scope|exclude scope/.test(x))
    return result("clarify", -1, -1);
  if (
    /compare (the )?(packages|plans|prices)|comparer (les )?(formules|tarifs)|your services|vos services/.test(
      x,
    )
  )
    return prev < 0 || /services/.test(x)
      ? result("all", -1, -1)
      : result("menu", prev, -1);
  const explicit = matchService(x);
  // Accept package names typed directly, including renamed catalogue entries.
  const named = catalog.flatMap((service, i) =>
    service.plans.flatMap((plan, j) =>
      plan.title.some((label) => clean(label) === x) ? [{ i, j }] : [],
    ),
  );
  if (named.length === 1 && !(prev >= 0 && tier(prev, x) >= 0))
    return result("plan", named[0].i, named[0].j);

  const context =
    prev >= 0 &&
    !/\b(epd|pcf|acv|lca|bilan carbone|corporate|product carbon|empreinte carbone|scope[s]? [123]|carbon footprint)\b/.test(
      x,
    );
  const s =
    context && tier(prev, x) >= 0 ? prev : explicit >= 0 ? explicit : prev;
  if (
    choice.kind === "docs" ||
    /documents|records|justificatifs|pieces a fournir/.test(x)
  )
    return result("docs", s, s === prev ? previous.plan : -1);
  if (choice.kind === "example" || /example|exemple/.test(x))
    return result("example", s, s === prev ? previous.plan : -1);
  if (/delai|duration|how long|deadline/.test(x))
    return result("timing", s, -1);
  if (s < 0) return result(price.test(x) ? "all" : "clarify", -1, -1);
  if (
    /\b([4-9]|[1-9]\d+|quatre|cinq|four|five|six|seven|huit|ten) (sites|usines|factories|produits|products|variantes|variants|references)\b/.test(
      x,
    ) ||
    (s === 0 && beyondGate.test(x)) ||
    (s === 2 && groups.test(x) && beyondGate.test(x))
  )
    return result("custom", s, -1);
  if (
    /inclus|included|details|comprend/.test(x) &&
    previous.plan >= 0 &&
    prev === s
  )
    return result("details", s, previous.plan);
  if (/^(one|un|une|1)$/.test(x) && s === 0) return result("plan", s, 0);
  if (/^(two|deux|2)$/.test(x) && s === 0) return result("plan", s, 1);
  if (/^(three|trois|3)$/.test(x) && s === 0) return result("plan", s, 2);
  if (
    s === 1 &&
    /(?:one|un|1) (?:site|factory|usine)/.test(x) &&
    !scope3.test(x)
  )
    return result("plan", 1, 0);
  const p = tier(s, x);
  if (p >= 0) return result("plan", s, p);

  if (
    s === prev &&
    previous.plan >= 0 &&
    explicit < 0 &&
    /prix|price|combien|cost|how much|inclus|included|details|devis|tarif|budget/.test(
      x,
    )
  )
    return result("plan", s, previous.plan);
  if (
    explicit < 0 &&
    !price.test(x) &&
    !/(formule|package|recommand|recommend|conseil|choisir|choose|besoin|need|site|produit|product|carbone|carbon)/.test(
      x,
    )
  )
    return result("clarify", -1, -1);
  return result("menu", s, -1);
}
