// aiUrl : "/api/analyze" active l'IA (laisser vide = classement local).
// formUrl : adresse HTTPS d'un service de formulaire pour recevoir les demandes (vide = e-mail).
window.DMG = {
  email: "dorradhibi.pro@gmail.com",
  bookingUrl: "",
  aiUrl: "",
  formUrl:
    "https://script.google.com/macros/s/AKfycbyFIq7PESdclipO0mQ1YyDkrCFPM5o1vpNpraSZeijleecDcBxvHp4f4iaLAJ54u_PR/exec",
};

// Montants indicatifs HT par mission en TND. Remplacer le montant par null pour afficher « Sur devis ».
// Chaque paire de textes contient la version française puis anglaise.
window.DMG.packages = [
  {
    price: 3500,
    title: ["Un produit", "One product"],
    description: [
      "Repérez les étapes qui pèsent le plus sur votre bilan.",
      "Find the stages that contribute most to your footprint.",
    ],
    items: [
      [
        "ACV simplifiée d’un produit sur un site",
        "Screening LCA for one product at one site",
      ],
      [
        "Des matières premières à la sortie d’usine",
        "From raw materials to the factory gate",
      ],
      [
        "Données disponibles et moyennes sectorielles",
        "Available data and industry averages",
      ],
      [
        "Graphiques par étape pour le climat, l’eau et l’énergie",
        "Climate, water and energy charts by stage",
      ],
      [
        "Synthèse PDF et trois pistes d’amélioration",
        "PDF summary and three improvement ideas",
      ],
    ],
  },
  {
    price: 6500,
    title: ["Comparaison", "Comparison"],
    description: [
      "Choisissez entre deux produits qui rendent le même service.",
      "Choose between two products that serve the same purpose.",
    ],
    items: [
      [
        "Deux ACV sur un périmètre commun jusqu’à la sortie d’usine",
        "Two cradle-to-gate LCAs with a shared scope",
      ],
      [
        "Collecte guidée de vos données de production",
        "Guided collection of your production data",
      ],
      [
        "Comparatif climat, eau et énergie",
        "Climate, water and energy comparison",
      ],
      [
        "Test des hypothèses qui peuvent changer le classement",
        "Sensitivity tests on assumptions that could change the ranking",
      ],
      [
        "Rapport PDF, recommandation et restitution en visio",
        "PDF report, recommendation and video debrief",
      ],
    ],
  },
  {
    price: 9000,
    title: ["Gamme", "Product range"],
    description: [
      "Identifiez les références à améliorer en priorité.",
      "Decide which products to improve first.",
    ],
    items: [
      [
        "Trois variantes d’une même famille sur un site",
        "Three variants in one product family at one site",
      ],
      [
        "Modèle commun des matières premières à la sortie d’usine",
        "Shared cradle-to-gate model",
      ],
      [
        "Tableau Excel des impacts par référence",
        "Excel breakdown of impacts by variant",
      ],
      ["Plan d’action par ordre de priorité", "Prioritised action plan"],
      [
        "Rapport PDF et atelier avec votre équipe",
        "PDF report and team workshop",
      ],
    ],
  },
];
