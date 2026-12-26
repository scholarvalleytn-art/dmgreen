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
window.DMG.services = [
  {
    label: ["ACV", "LCA"],
    heading: ["Analyse du cycle de vie", "Life cycle assessment"],
    note: [
      "Variantes supplémentaires, phase d’utilisation, fin de vie et revue critique indépendante sur devis séparé.",
      "Extra variants, use, end of life and independent critical review are quoted separately.",
    ],
    plans: [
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
    ],
  },
  {
    label: ["Bilan carbone", "Corporate carbon"],
    heading: [
      "Bilan carbone de l’organisation",
      "Organisational carbon footprint",
    ],
    note: [
      "Chaque bilan couvre une année de référence. Les visites sur site et la vérification externe font l’objet d’un devis séparé.",
      "Each inventory covers one reporting year. Site visits and external verification are quoted separately.",
    ],
    plans: [
      {
        price: 3000,
        title: ["Premier bilan", "First inventory"],
        description: [
          "Mesurez les émissions directes et celles de l’énergie achetée.",
          "Measure direct emissions and emissions from purchased energy.",
        ],
        items: [
          ["Un site, scopes 1 et 2", "One site, scopes 1 and 2"],
          [
            "Collecte des factures et relevés",
            "Invoice and meter data collection",
          ],
          ["Calcul des émissions en t CO₂e", "Emissions calculated in t CO₂e"],
          ["Graphiques par source", "Charts by source"],
          [
            "Synthèse PDF et actions prioritaires",
            "PDF summary and priority actions",
          ],
        ],
      },
      {
        price: 6000,
        title: ["Chaîne de valeur", "Value chain"],
        description: [
          "Intégrez les achats, le transport et les autres émissions indirectes.",
          "Include purchases, transport and other indirect emissions.",
        ],
        items: [
          ["Un site, scopes 1 et 2", "One site, scopes 1 and 2"],
          [
            "Examen des catégories du scope 3",
            "Screening of scope 3 categories",
          ],
          [
            "Calcul des postes significatifs retenus",
            "Estimates for agreed material categories",
          ],
          ["Inventaire Excel et rapport PDF", "Excel inventory and PDF report"],
          [
            "Atelier sur les leviers de réduction",
            "Emissions reduction workshop",
          ],
        ],
      },
      {
        price: 10500,
        title: ["Multisite", "Multi-site"],
        description: [
          "Comparez les sites et consolidez les résultats du groupe.",
          "Compare sites and consolidate group results.",
        ],
        items: [
          [
            "Jusqu’à trois sites sur un même périmètre",
            "Up to three sites with a common boundary",
          ],
          [
            "Scopes 1, 2 et postes clés du scope 3",
            "Scopes 1, 2 and key scope 3 sources",
          ],
          [
            "Tableau de bord par site et consolidé",
            "Site and group dashboards",
          ],
          ["Plan de réduction par site", "Reduction plan for each site"],
          ["Restitution à la direction", "Management presentation"],
        ],
      },
    ],
  },
  {
    label: ["Empreinte carbone produit", "Product carbon"],
    heading: [
      "Empreinte carbone produit (PCF)",
      "Product carbon footprint (PCF)",
    ],
    note: [
      "Ces études portent uniquement sur le climat. La vérification indépendante et les variantes supplémentaires sont proposées sur devis.",
      "These studies assess climate impact only. Independent verification and additional variants are quoted separately.",
    ],
    plans: [
      {
        price: 2200,
        title: ["Sortie d’usine", "Factory gate"],
        description: [
          "Répondez à une demande de CO₂e par unité vendue.",
          "Report CO₂e per unit sold to your buyer.",
        ],
        items: [
          ["Un produit sur un site", "One product at one site"],
          [
            "Des matières premières à la sortie d’usine",
            "Raw materials through manufacturing",
          ],
          ["Résultat en kg CO₂e par unité", "Result in kg CO₂e per unit"],
          ["Répartition par étape", "Breakdown by stage"],
          [
            "Fiche PDF avec hypothèses et limites",
            "PDF factsheet with assumptions and limits",
          ],
        ],
      },
      {
        price: 4000,
        title: ["Cycle complet", "Full life cycle"],
        description: [
          "Suivez les émissions du produit jusqu’à sa fin de vie.",
          "Track emissions through the end of a product’s life.",
        ],
        items: [
          [
            "Un produit, fabrication incluse",
            "One product including production",
          ],
          [
            "Distribution, utilisation et fin de vie",
            "Distribution, use and disposal",
          ],
          ["Test de deux scénarios d’usage", "Two use scenarios tested"],
          [
            "Comparaison des émissions par étape",
            "Emissions comparison by stage",
          ],
          ["Rapport et pistes de réduction", "Report and reduction options"],
        ],
      },
      {
        price: 5700,
        title: ["Famille de produits", "Product family"],
        description: [
          "Comparez trois variantes fabriquées sur une même ligne.",
          "Compare three variants made on the same line.",
        ],
        items: [
          [
            "Trois variantes jusqu’à la sortie d’usine",
            "Three cradle-to-gate footprints",
          ],
          ["Modèle de production commun", "Shared production model"],
          [
            "Empreinte unitaire par référence",
            "Unit footprint for each variant",
          ],
          ["Comparatif Excel et graphiques", "Excel comparison and charts"],
          [
            "Atelier de sélection des actions",
            "Workshop to prioritise actions",
          ],
        ],
      },
    ],
  },
  {
    label: ["EPD", "EPD"],
    heading: [
      "Déclaration environnementale de produit (EPD)",
      "Environmental Product Declaration (EPD)",
    ],
    note: [
      "Les prix couvrent notre accompagnement. La vérification indépendante, l’enregistrement et les frais du programme sont exclus. La publication dépend de la validation du dossier.",
      "Prices cover consultancy only. Independent verification, registration and programme fees are excluded. Publication depends on approval.",
    ],
    plans: [
      {
        price: 2500,
        title: ["Diagnostic", "Readiness review"],
        description: [
          "Vérifiez les prérequis avant de lancer une déclaration.",
          "Check requirements before starting a declaration.",
        ],
        items: [
          ["Un produit et un marché cible", "One product and target market"],
          [
            "Identification du programme et des règles produit (PCR)",
            "Programme and product category rule (PCR) selection",
          ],
          ["Revue des données disponibles", "Review of available data"],
          ["Liste des justificatifs manquants", "Missing evidence checklist"],
          [
            "Plan de travail, sans ACV ni rédaction d’EPD",
            "Work plan only, excluding LCA and EPD drafting",
          ],
        ],
      },
      {
        price: 8500,
        title: ["Dossier EPD", "EPD preparation"],
        description: [
          "Préparez le dossier d’un produit pour une vérification externe.",
          "Prepare a single product for external review.",
        ],
        items: [
          [
            "Cadrage selon les règles du programme",
            "Scoping against programme rules",
          ],
          [
            "Collecte guidée et ACV d’un produit",
            "Guided data collection and single-product LCA",
          ],
          ["Tableaux des indicateurs requis", "Required indicator tables"],
          ["Rapport de projet et projet d’EPD", "Project report and draft EPD"],
          [
            "Un cycle de réponses au vérificateur",
            "One round of verifier responses",
          ],
        ],
      },
      {
        price: 14500,
        title: ["EPD de gamme", "Family EPD"],
        description: [
          "Mutualisez le travail pour des produits similaires.",
          "Share modelling work across similar products.",
        ],
        items: [
          [
            "Jusqu’à trois variantes éligibles au regroupement",
            "Up to three variants eligible for grouping",
          ],
          [
            "Vérification des critères de regroupement",
            "Grouping eligibility assessment",
          ],
          [
            "Modèle ACV commun et analyse des écarts",
            "Shared LCA model and variation analysis",
          ],
          [
            "Rapport et projet de déclaration commune",
            "Report and joint declaration draft",
          ],
          [
            "Deux cycles de réponses au vérificateur",
            "Two rounds of verifier responses",
          ],
        ],
      },
    ],
  },
];
