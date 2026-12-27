import { scenario } from "./scenario.js";
export function coach({ weight, choices, volume }, t) {
  const r = scenario(weight, choices, volume);
  const fmt = (n) =>
    n.toLocaleString(t("fr", "en"), { maximumFractionDigits: 2 });
  const kg = (g) => fmt((g * volume) / 1000);
  const diff = r.base.map((n, i) => n - r.parts[i]);
  const names = [
    t("Plastique", "Plastic"),
    t("Électricité", "Electricity"),
    t("Livraison", "Delivery"),
  ];
  const top = diff.indexOf(Math.max(...diff));
  const candidates = [
    [
      t("Passez à 20 g", "Try 20 g"),
      (weight - 20) * (choices[0] ? 1.5 : 2),
      20,
    ],
    [
      t("Essayez 50 % de plastique recyclé", "Try 50% recycled plastic"),
      choices[0] ? 0 : weight * 0.5,
      0,
    ],
    [t("Essayez le solaire", "Try solar power"), choices[1] ? 0 : 7, 1],
    [t("Passez à 200 km", "Try 200 km"), choices[2] ? 0 : 3, 2],
    [t("Essayez 15 g", "Try 15 g"), (weight - 15) * (choices[0] ? 1.5 : 2), 15],
  ];
  const [action, delta, id] = candidates.find((c) => c[1] > 0) || [];
  const next = r.won
    ? t(
        "Défi réussi ! Avant de changer, testez la solidité et la conservation du jus.",
        "You did it! Before switching, test bottle strength and shelf life.",
      )
    : action +
      t(" pour économiser encore ", " to save another ") +
      kg(delta) +
      " kg CO₂e.";
  const why = r.saved
    ? t("Plus grand gain", "Biggest saving") +
      " · " +
      names[top] +
      " (−" +
      kg(diff[top]) +
      " kg CO₂e)."
    : t(
        "Le plastique représente 50 des 65 g CO₂e par bouteille. Commençons par là.",
        "Plastic accounts for 50 of the 65 g CO₂e per bottle. Let’s start there.",
      );
  const result =
    t("Pour ", "For ") +
    fmt(volume) +
    t(
      " bouteilles, votre simulation donne ",
      " bottles, your simulation gives ",
    ) +
    kg(r.total) +
    t(" kg CO₂e contre ", " kg CO₂e versus ") +
    kg(65) +
    t(" au départ.", " initially.") +
    " " +
    why;
  const details =
    names
      .map((n, i) => n + " " + kg(r.base[i]) + " → " + kg(r.parts[i]))
      .join(" · ") +
    t(
      " kg CO₂e pour le lot. La quantité change le total, pas le pourcentage.",
      " kg CO₂e per batch. Quantity changes the total, not the percentage.",
    );
  const goals = [
    [
      2,
      t("Mesurer le CO₂ de mon produit", "Measure my product’s carbon"),
      t(
        "Je recommande une empreinte carbone produit pour chiffrer les émissions par bouteille. Précisez si votre client veut inclure la livraison et la fin de vie.",
        "I recommend a product carbon footprint to measure emissions per bottle. Ask your buyer whether to include delivery and end of life.",
      ),
    ],
    [
      0,
      t("Comparer deux emballages", "Compare two packages"),
      t(
        "Je recommande une ACV comparative. Pour le même jus et la même durée de conservation, elle compare aussi les effets sur l’eau et les ressources.",
        "I recommend a comparative LCA. It checks water and resource impacts too, for the same juice volume and shelf life.",
      ),
    ],
    [
      1,
      t("Évaluer mon entreprise", "Assess my company"),
      t(
        "Je recommande un bilan carbone de votre entreprise. Partons de vos sites et de vos consommations annuelles. Une bouteille ne représente pas toute votre activité.",
        "I recommend a corporate carbon inventory. Start with your sites and annual energy use. One bottle cannot represent your whole business.",
      ),
    ],
    [
      3,
      t("Préparer une EPD", "Prepare an EPD"),
      t(
        "Je recommande la création d’une EPD à partir de votre ACV. Nous vous guidons ensuite pour la publier. Avez-vous déjà une ACV et un programme en tête ?",
        "I recommend preparing an EPD from your LCA and guiding you through publication. Do you have an LCA and a programme in mind?",
      ),
    ],
  ];
  const brief =
    t("Simulation fictive", "Illustrative simulation") +
    " · " +
    fmt(volume) +
    " × " +
    weight +
    " g · " +
    (choices[0] ? t("50 % recyclé", "50% recycled") : t("vierge", "virgin")) +
    " · " +
    (choices[1] ? t("solaire", "solar") : t("réseau", "grid")) +
    " · " +
    (choices[2] ? 200 : 500) +
    " km · " +
    kg(r.total) +
    " kg CO₂e";
  function bookingBrief(id) {
    const service = [
      t("ACV comparative", "Comparative LCA"),
      t("Bilan carbone de l’entreprise", "Corporate carbon inventory"),
      t("Empreinte carbone produit", "Product carbon footprint"),
      t(
        "Création d’une EPD et accompagnement à la publication",
        "EPD preparation and publication guidance",
      ),
    ][id];
    return [
      t("Pip recommande", "Pip recommends") + " · " + service,
      t("Objectif", "Goal") + " · " + goals.find(([key]) => key === id)[1],
      brief,
      t("Départ", "Baseline") +
        " · " +
        kg(65) +
        " kg CO₂e → " +
        kg(r.total) +
        " kg CO₂e",
      t("Économie simulée", "Modelled savings") +
        " · " +
        fmt(r.saved) +
        " kg CO₂e (" +
        fmt(Math.round(r.percent * 10) / 10) +
        " %)",
      details,
    ].join("\n");
  }
  return {
    bookingBrief,
    next,
    why,
    result,
    details,
    goals,
    brief,
    id: r.won ? null : id,
  };
}
export function coachIntent(q) {
  const x = q
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (/prix|devis|price|cost|how much|quote|tarif|cout/.test(x)) return;
  if (/\b(epd|fdes)\b/.test(x)) return 3;
  if (/entreprise|company|corporate|organisation|business/.test(x)) return 1;
  if (/compar|plastique ou|water impact|impact.*eau/.test(x)) return 0;
  if (
    /product carbon|empreinte carbone produit|carbon.*product|co2.*produit/.test(
      x,
    )
  )
    return 2;
  if (/recommend|recommand|which service|quel service|conseill|choisir/.test(x))
    return "goals";
  if (
    /next|improve|reduce|reduire|astuce|30\s*%|gagner|suivant|help|aide/.test(x)
  )
    return "next";
  if (
    /result|explain|expliqu|why|pourquoi|breakdown|calcul|simulat|score|volume|quantite/.test(
      x,
    )
  )
    return "result";
}
