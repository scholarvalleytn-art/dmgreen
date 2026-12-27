// Local bilingual nearest-neighbour classifier. One example per phrase.
// 0 multi-impact study, 1 organisational inventory, 2 declaration, 3 product carbon.
const examples = [
  "ACV|LCA|analyse du cycle de vie|life cycle assessment|compare two products|comparer deux emballages|compare packaging materials|éco conception|ecodesign|comparer matières|impacts environnementaux|environmental impacts|eau et carbone|water and carbon|packaging comparison|plastique ou carton|réduire les impacts|ISO 14044",
  "bilan carbone|inventaire GES|scopes 1 2 3|scope 3|company emissions|corporate footprint|émissions annuelles|mon entreprise|notre usine|our factory|site industriel|whole business|organisation|annual emissions|ISO 14064|bilan du site|évaluer mon entreprise",
  "EPD|FDES|déclaration environnementale|environmental product declaration|fiche environnementale|verified declaration|type III|ISO 14025|EN 15804|publication EPD",
  "empreinte carbone produit|product carbon footprint|PCF|ISO 14067|carbone par unité|emissions per unit|kilogrammes par pièce|per shirt|par t-shirt|par produit|CO2 par bouteille|carbon per item|per product|cradle to gate|kg CO2e per kg|sortie usine",
];
export const clean = (t) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const tokens = (t) =>
  new Set(
    clean(t)
      .split(" ")
      .filter(
        (x) =>
          x.length > 1 &&
          !"a la le de les du des the in and of une un for et pour notre mon ou my to an on we"
            .split(" ")
            .includes(x),
      ),
  );
const corpus = examples.flatMap((s, id) =>
  s.split("|").map((x) => ({ id, w: tokens(x) })),
);
const idf = (x) =>
  Math.log((1 + corpus.length) / (1 + corpus.filter((r) => r.w.has(x)).length));
const features = new Map(
  corpus.flatMap((r) => [...r.w].map((x) => [x, idf(x) ** 2])),
);
const dot = (a, b) =>
  [...a].reduce((z, k) => z + (b.has(k) ? features.get(k) || 0 : 0), 0);
export function classify(t) {
  const x = clean(t),
    q = tokens(t),
    scores = examples.map(() => 0);
  if (
    /\b(pas de|pas d|sans|not an?|no|without) (an? )?(acv|lca|epd|fdes|pcf|bilan|empreinte|carbon|carbone)\b/.test(x)
  )
    return -1;
  if (/\b(epd|fdes|14025|15804)\b/.test(x)) return 2;
  if (/\bpcf\b/.test(x)) return 3;
  if (
    /\b(empreinte carbone|carbon footprint|carbone|co2|carbon)\b/.test(x) &&
    /\b(produit|product|article|per|par|unite|piece|shirt|unit)\b/.test(x) &&
    !/(compar|company|entreprise)/.test(x)
  )
    return 3;
  if (
    /^(carbone|carbon|carbon footprint|empreinte carbone|emissions|impact|co2)$/.test(
      x,
    )
  )
    return -1;
  for (const { id, w } of corpus) {
    const sim = dot(q, w) / Math.sqrt((dot(q, q) || 1) * dot(w, w));
    scores[id] = Math.max(scores[id], sim);
  }
  const [a, b] = scores.slice().sort((a, b) => b - a);
  return a < 0.43 || a - b < 0.075 ? -1 : scores.indexOf(a);
}
export function studies(t) {
  const product = [
    t(
      "Achats — composition et masses par référence",
      "Purchasing — material composition and mass per item",
    ),
    t(
      "Production — quantités fabriquées et pertes",
      "Production — output volumes and losses",
    ),
    t(
      "Énergie — relevés et règle de répartition entre produits",
      "Energy — meter readings and allocation across products",
    ),
    t(
      "Logistique — distances et modes de transport",
      "Logistics — distances and transport modes",
    ),
  ];
  return [
    [
      t("Analyse du cycle de vie (ACV)", "Life cycle assessment (LCA)"),
      t("ISO 14040 et ISO 14044", "ISO 14040 and ISO 14044"),
      t(
        "Pour comparer les impacts de produits à service équivalent. Nos experts modélisent chaque étape et vous remettent un rapport avec des pistes d’amélioration.",
        "Compare the impacts of products that serve the same purpose. Our experts model each stage and deliver a report with improvement options.",
      ),
      [
        t(
          "Conception — service rendu et durée de vie",
          "Design — function and lifetime",
        ),
        ...product,
        t(
          "Utilisation et fin de vie — scénarios documentés",
          "Use and end of life — documented scenarios",
        ),
      ],
    ],
    [
      t("Bilan carbone de l’organisation", "Organizational carbon footprint"),
      "ISO 14064-1",
      t(
        "Pour mesurer les émissions d’une organisation sur une période définie. Vous recevez un inventaire par poste et des actions prioritaires.",
        "Measure an organization’s emissions over a defined period. Receive an inventory by source and a prioritized reduction plan.",
      ),
      [
        t(
          "Direction — entités, sites et période",
          "Management — entities, sites and period",
        ),
        t(
          "Maintenance — combustibles et fluides frigorigènes",
          "Maintenance — fuels and refrigerants",
        ),
        t(
          "Énergie — factures et relevés par site",
          "Energy — bills and meter readings by site",
        ),
        t(
          "Achats et logistique — achats, fret et déplacements",
          "Purchasing and logistics — purchases, freight and travel",
        ),
      ],
    ],
    [
      t(
        "Déclaration environnementale de produit (EPD)",
        "Environmental product declaration (EPD)",
      ),
      "ISO 14025",
      t(
        "Nous rédigeons votre EPD à partir des résultats de l’ACV de votre produit, selon les règles de sa catégorie. Nous vous guidons ensuite dans les démarches de publication auprès du programme choisi.",
        "We use your product’s LCA results to write an EPD following the applicable product category rules. We then guide you through the steps to publish it with your chosen programme.",
      ),
      [
        t(
          "Client — programme EPD et règles de catégorie applicables",
          "Buyer — EPD program and applicable category rules",
        ),
        ...product,
        t(
          "Qualité — preuves et descriptif technique",
          "Quality — supporting records and specifications",
        ),
      ],
    ],
    [
      t("Empreinte carbone produit", "Product carbon footprint"),
      "ISO 14067",
      t(
        "Pour quantifier les émissions par unité de produit sur un périmètre convenu. Une facture globale ne suffit pas à attribuer les émissions à une référence.",
        "Quantify emissions per product unit within agreed boundaries. A site bill alone cannot attribute emissions to a particular item.",
      ),
      [
        t(
          "Client — unité, période et étapes à couvrir",
          "Buyer — unit, period and stages in scope",
        ),
        ...product,
      ],
    ],
  ];
}
