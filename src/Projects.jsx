import React, { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { ProjectChart } from "./ProjectChart.jsx";
import "./projects.css";
export function Projects({ t, request }) {
  const [i, pick] = useState(0);

  const cases = [
    {
      org: "Attero",
      name: t("Compost", "Compost"),
      tag: t("Compostage", "Composting"),
      title: t(
        "Où réduire les émissions du compostage ?",
        "Where can composting emissions be cut?",
      ),
      text: t(
        "Nous avons calculé les émissions pour une tonne de compost et repéré les étapes les plus polluantes pour chaque type de déchet.",
        "We calculated emissions per tonne of compost and identified the biggest sources for each waste type.",
      ),
      decision: t(
        "Pour les déchets verts, la décomposition était la première source. Pour les biodéchets, le transport et l’électricité méritaient aussi une attention particulière.",
        "For garden waste, decomposition was the biggest source. For mixed food and garden waste, transport and electricity also deserved attention.",
      ),
      source: t(
        "Life Cycle Assessment of Compost · résumé, p. 5 du PDF. Résultats de procédé avant application de la formule d’empreinte circulaire.",
        "Life Cycle Assessment of Compost · abstract, PDF p. 5. Process results before applying the Circular Footprint Formula.",
      ),
      metric: t(
        "Climat · kg CO₂e par tonne de compost",
        "Climate · kg CO₂e per tonne of compost",
      ),
      max: 180,
      note: t(
        "Un écart de 0,7 kg CO₂e par tonne. Les sources d’émissions diffèrent malgré ces totaux proches.",
        "Only 0.7 kg CO₂e per tonne separates the two processes, but the main emission sources differ.",
      ),
      rows: [
        [t("Déchets verts", "Green waste"), 166.3],
        [t("Biodéchets (GFT)", "Biowaste (GFT)"), 165.6],
      ],
      caption: t(
        "Deux procédés, moins de 1 kg de CO₂e d’écart par tonne.",
        "Two processes, less than 1 kg CO₂e apart per tonne.",
      ),
    },
    {
      org: t("Drêches de brasserie", "Spent grain"),
      name: t("Résidus de bière", "Brewing waste"),
      tag: t("Modélisation · 2026", "Modelling · 2026"),
      title: t(
        "Du laboratoire à l’usine, que faut-il mesurer ?",
        "What should a brewery measure before scaling up?",
      ),
      text: t(
        "Nous avons comparé les besoins en eau et en énergie pour fabriquer un traitement des sols à partir des céréales du brassage, au laboratoire et dans une usine simulée.",
        "We compared water and energy needs for turning leftover grain into a soil treatment, first in the lab and then in a simulated factory.",
      ),
      decision: t(
        "Les premiers essais peuvent ainsi vérifier les consommations prévues pour chaque kilo produit.",
        "A pilot run can now check the predicted water and energy use per kilogram produced.",
      ),
      source: t(
        "Inventaire de cycle de vie · comparaison laboratoire / industrie, 2026. Modélisation préliminaire, hors usage au champ.",
        "Life cycle inventory · lab–industry comparison, 2026. Preliminary modelling. Field use excluded.",
      ),
      metric: t("Périmètre de l’inventaire", "Inventory boundary"),
      steps: [
        t("Drêches de brasserie", "Brewer’s spent grain"),
        t("Ajout de micro-organismes", "Add microorganisms"),
        t("Fermentation · 1 kg de bouillon", "Fermentation · 1 kg of broth"),
      ],
      caption: t(
        "18 indicateurs × 2 échelles de production modélisées",
        "18 indicators × 2 modelled production scales",
      ),
    },
    {
      org: t("Bioénergie", "Bioenergy"),
      name: t("Biodiesel de microalgues", "Algae biodiesel"),
      tag: "2025",
      chart: {
        metric: t(
          "Bassins ouverts · kg CO₂e par MJ de biodiesel",
          "Open ponds · kg CO₂e per MJ of biodiesel",
        ),
        max: 2.5,
        rows: [
          [t("A · Faible rendement", "A · Low yield"), 2.45],
          [t("B · Rendement moyen", "B · Medium yield"), 1.67],
          [t("C · Rendement élevé", "C · High yield"), 0.89],
        ],
        note: t(
          "Dans le modèle, le scénario C émet 64 % de moins que A. Le rendement, l’électricité et les réglages changent ensemble.",
          "Scenario C models 64% lower emissions than A. Yield, electricity supply and operating conditions all change together.",
        ),
        source: t(
          "Microalgae Biodiesel · tableau 19, PDF p. 41 · unité p. 14",
          "Microalgae Biodiesel · Table 19, PDF p. 41 · unit p. 14",
        ),
      },
      title: t(
        "Pour produire du biodiesel, où cultiver les algues ?",
        "Where should we grow algae for biodiesel?",
      ),
      text: t(
        "Nous avons comparé la culture en bassin ouvert et en tubes fermés pour trois niveaux de production.",
        "We compared growing algae in open ponds and in closed tubes at three production levels.",
      ),
      decision: t(
        "Pour les tubes, commencez par estimer la consommation d’énergie. Pour le bassin, regardez l’eau, la surface disponible et le risque de contamination.",
        "For tubes, start with energy use. For ponds, check water needs, available land and the risk of contamination.",
      ),
      source: t(
        "Comparative LCA of Microalgae Biodiesel, 2025. Scénarios modélisés.",
        "Comparative LCA of Microalgae Biodiesel, 2025. Modelled scenarios.",
      ),
      metric: t("Scénarios de culture", "Cultivation scenarios"),
      steps: [
        t("Faible rendement · charbon", "Low productivity · coal"),
        t(
          "Rendement intermédiaire · aération",
          "Medium productivity · aeration",
        ),
        t("Rendement élevé · optimisation", "High productivity · optimisation"),
      ],
      caption: t(
        "2 procédés comparés dans 3 scénarios",
        "2 routes compared across 3 scenarios",
      ),
    },
    {
      org: t("Matériaux", "Materials"),
      name: t("Bioplastiques", "Bioplastics"),
      tag: "2025",
      title: t(
        "Composter ou enfouir les bioplastiques ?",
        "Compost or landfill bioplastics?",
      ),
      text: t(
        "Nous avons comparé le compostage et la mise en décharge pour deux plastiques d’origine biologique, le PLA et le PHB.",
        "We compared composting and landfill for two bio-based plastics, PLA and PHB.",
      ),
      decision: t(
        "Le compostage obtenait généralement un meilleur score dans nos scénarios. Vérifiez si le centre local accepte le produit fini.",
        "Composting generally scored better in our scenarios. Check whether the local facility accepts the finished product.",
      ),
      metric: t("Comment tester la décision", "Testing the decision"),
      steps: [
        t("Comparer les deux matériaux", "Compare both materials"),
        t("Repérer les paramètres sensibles", "Identify sensitive inputs"),
        t(
          "Comparer le compostage et la décharge",
          "Compare composting and landfill",
        ),
      ],
      caption: t(
        "2 matériaux · 2 fins de vie",
        "2 materials · 2 disposal routes",
      ),
      source: "Comparative LCA of PLA vs PHB Bioplastics · 2025",
    },

    {
      org: "Aviation",
      chart: {
        metric: t(
          "Émissions projetées · g CO₂e par MJ de carburant",
          "Projected emissions · g CO₂e per MJ of fuel",
        ),
        max: 100,
        rows: [
          [
            t("Colza · scénario optimisé", "Canola · optimised scenario"),
            17,
            21,
          ],
          [t("Kérosène fossile", "Conventional jet fuel"), 90, 95],
        ],
        note: t(
          "Les segments montrent les fourchettes prévues. Le scénario colza suppose de l’hydrogène renouvelable et une forte récupération de chaleur.",
          "The segments show projected ranges. The canola scenario assumes renewable hydrogen and high heat recovery.",
        ),
        source: "HTL–HDO of Canola Meal · § 11.2.3 · PDF p. 42",
      },
      tag: "2025",
      name: t("Carburant aérien", "Jet fuel"),
      title: t(
        "Du colza au carburant, où se joue l’impact ?",
        "What drives the footprint of fuel made from canola?",
      ),
      text: t(
        "Nous avons suivi les résidus de colza depuis leur collecte jusqu’à la combustion du carburant dans l’avion.",
        "We traced canola residues from collection through fuel production to use in an aircraft.",
      ),
      decision: t(
        "Nous avons testé l’effet des engrais et de l’énergie utilisée en usine. Ces deux données permettent d’affiner le bilan avant d’investir.",
        "We tested how fertiliser use and refinery energy changed the result. Both are worth measuring before investing.",
      ),

      caption: t("Du champ au vol", "From field to flight"),
      metric: t("Étapes du calcul", "What we included"),
      steps: [
        t(
          "Collecte et transport des résidus",
          "Collecting and moving residues",
        ),
        t(
          "Transformation en huile puis en carburant",
          "Turning residues into oil and then fuel",
        ),
        t("Distribution et combustion", "Distribution and combustion"),
      ],
      source: "Life Cycle Assessment of Carbon-Neutral Jet Fuel · 2024",
    },
    {
      org: t("Économie circulaire", "Circular economy"),
      tag: "2025",
      name: t("Déchets", "Waste recovery"),
      chart: {
        metric: t(
          "Classement par impact · 1 = impact le plus faible",
          "Impact ranking · 1 = lowest impact",
        ),
        rank: [
          [t("Lent", "Slow"), 1, 2, 3],
          [t("Rapide", "Fast"), 2, 1, 1],
          [t("Mixte", "Mixed"), 3, 3, 2],
        ],
        note: t(
          "Le procédé lent arrive en tête pour le climat. Le procédé rapide consomme le moins d’énergie et d’eau.",
          "Slow pyrolysis ranks first for climate. Fast pyrolysis uses the least energy and water.",
        ),
        source: t(
          "Biomass & Plastic Waste Pyrolysis · tableau 27, PDF p. 52",
          "Biomass & Plastic Waste Pyrolysis · Table 27, PDF p. 52",
        ),
      },
      title: t(
        "Que peut-on récupérer en chauffant des déchets ?",
        "What can we recover by heating waste?",
      ),
      text: t(
        "Nous avons comparé trois façons de chauffer des déchets sans oxygène, avec des matières végétales seules ou mélangées à du plastique.",
        "We compared three ways of heating plant waste without oxygen, including one that adds plastic waste.",
      ),
      decision: t(
        "La comparaison montre comment évaluer si la chaleur et les produits récupérés compensent l’énergie utilisée.",
        "The comparison helps test whether recovered heat and materials justify the energy the process uses.",
      ),

      caption: t("3 procédés comparés", "3 processes compared"),
      metric: t("Scénarios de pyrolyse", "Pyrolysis scenarios"),
      steps: [
        t(
          "Chauffage lent de matières végétales",
          "Slow heating of plant material",
        ),
        t("Chauffage rapide", "Rapid heating"),
        t("Traitement conjoint avec du plastique", "Processing with plastics"),
      ],
      source: "LCA of Biomass & Plastic Waste Pyrolysis · 2025",
    },
    {
      org: t("Chimie", "Chemicals"),
      tag: "2025",
      name: t("Chimie biosourcée", "Bio-based chemicals"),
      chart: {
        metric: t(
          "Climat · kg CO₂e par kg d’acide lévulinique",
          "Climate · kg CO₂e per kg of levulinic acid",
        ),
        max: 4,
        rows: [
          [t("Origine végétale", "Plant-based"), 1.8, 2.8],
          [t("Origine fossile", "Fossil-based"), 2.8, 3.5],
        ],
        note: t(
          "Les intervalles de confiance à 95 % se touchent à 2,8. La voie végétale peut aussi nécessiter davantage de terres.",
          "The 95% confidence intervals meet at 2.8. The plant-based route can also require more land.",
        ),
        source: "Levulinic Acid · § 8.7.1 · PDF p. 125",
      },
      title: t(
        "Peut-on remplacer le pétrole par des végétaux ?",
        "Can plants replace petroleum?",
      ),
      text: t(
        "Pour produire le même ingrédient, l’acide lévulinique, nous avons comparé une voie végétale et une voie issue du pétrole.",
        "We compared two ways to make the same ingredient, levulinic acid. One uses plant material and the other uses petroleum.",
      ),
      decision: t(
        "Nous avons confronté coûts, impacts et risques pour repérer les données à confirmer avant de choisir un procédé.",
        "We weighed costs, environmental impacts and safety risks to identify what to verify before choosing a process.",
      ),

      caption: t("Un ingrédient, deux origines", "One ingredient, two sources"),
      metric: t("Critères de choix", "Decision criteria"),
      steps: [
        t("Coût de fabrication", "Production cost"),
        t("Impacts sur l’environnement", "Environmental impacts"),
        t("Risques liés à chaque procédé", "Process hazards"),
      ],
      source: "LCA under Uncertainty · Levulinic Acid · 2025",
    },
  ];
  const count = cases.length;
  const a = cases[i];

  const [paused, pause] = useState(false),
    [hover, setHover] = useState(false),
    [visible, see] = useState(false),
    [reduce, setReduce] = useState(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const root = React.useRef(),
    touch = React.useRef();
  React.useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)"),
      change = () => setReduce(mq.matches);
    mq.addEventListener("change", change);
    const observer = new IntersectionObserver(
      ([entry]) => see(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", change);
    };
  }, []);
  React.useEffect(() => {
    if (paused || hover || !visible || reduce) return;
    const id = setInterval(() => {
      if (!document.hidden) pick((j) => (j + 1) % count);
    }, 16000);
    return () => clearInterval(id);
  }, [paused, hover, visible, reduce, count]);
  const select = (j) => {
    pause(true);
    pick((j + count) % count);
  };
  const [author, file, lic] =
    [
      ["Forprajeesh", "IRTC_Biocomposting_Yard", "by-sa/4.0"],
      ["Neil916 (English Wikipedia)", "Spent_grain", "by/3.0"],
      ["AlgaEnergy", "Tubular_Photobioreactors", "by-sa/4.0"],
      ["Bioleaderpack", "PLA_cups_detail-top", "by/4.0"],
      ["Tim Sheerman-Chase", "Aircraft_Refueling_at_Gatwork_Airport", "by/2.0"],
      [
        "GIZ Bush Control and Biomass Utilisation Project",
        "Heaps_of_chipped_woody_biomass_in_Namibia",
        "by-sa/4.0",
      ],
      ["Diane A. Reid", "Flasks_and_beakers", null],
    ][i] || [];
  return (
    <section
      ref={root}
      className="show work"
      id="projects"
      aria-labelledby="projectTitle"
      onPointerEnter={(e) => setHover(e.pointerType === "mouse")}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) pause(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          select(i + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className="workHead">
        <h2 id="projectTitle">
          {t("Les projets de notre équipe", "Our team’s projects")}
        </h2>
        <div className="slideNav">
          {!reduce && (
            <button onClick={() => pause(!paused)}>
              {paused ? t("Lecture", "Play") : t("Pause", "Pause")}
            </button>
          )}
          <button
            aria-label={t("Projet précédent", "Previous project")}
            onClick={() => select(i - 1)}
          >
            ←
          </button>
          <span>
            0{i + 1} / 0{count}
          </span>
          <button
            aria-label={t("Projet suivant", "Next project")}
            onClick={() => select(i + 1)}
          >
            →
          </button>
        </div>
      </div>
      <div className="workTabs">
        {cases.map((c, j) => (
          <button key={j} aria-pressed={i === j} onClick={() => select(j)}>
            {c.name}
          </button>
        ))}
      </div>
      <div
        className="workPanel"
        aria-live={paused || reduce ? "polite" : "off"}
        key={i}
      >
        <div>
          <div
            className="scene"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              let d = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(d) > 50) select(i + (d > 0 ? 1 : -1));
            }}
          >
            <img
              alt=""
              loading="lazy"
              src={
                [
                  "./study0.jpg",
                  "./study1.jpg",
                  "./study2.jpg",
                  "./study3.jpg",
                  "./study4.jpg",
                  "./study5.jpg",
                  "./study6.jpg",
                ][i]
              }
            />
            <span>{a.caption}</span>
          </div>
          {file && (
            <small className="credit">
              {t("Photo illustrative, recadrée", "Illustrative photo, cropped")}{" "}
              ·{" "}
              <a
                href={
                  "https://commons.wikimedia.org/wiki/File:" + file + ".jpg"
                }
                target="_blank"
                rel="noreferrer"
              >
                {author}
              </a>{" "}
              ·{" "}
              {lic ? (
                <a
                  href={"https://creativecommons.org/licenses/" + lic + "/"}
                  target="_blank"
                  rel="noreferrer"
                >
                  CC {lic.replace("/", " ").toUpperCase()}
                </a>
              ) : (
                t("Domaine public", "Public domain")
              )}
            </small>
          )}
        </div>
        <div>
          <small>
            {a.org} · {a.tag}
          </small>
          <h3>{a.title}</h3>
          <h4>{t("Notre travail", "What we did")}</h4>
          <p>{a.text}</p>
          <h4>{t("À retenir", "What this tells us")}</h4>
          <p>{a.decision}</p>
          {(a.chart || a.rows) && <ProjectChart project={a.chart || a} t={t} />}
          {a.steps && (
            <details
              onToggle={(e) => {
                if (e.currentTarget.open) pause(true);
              }}
            >
              <summary>{t("Voir le détail", "See details")}</summary>
              <figure>
                <figcaption>{a.metric}</figcaption>
                <ol>
                  {a.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>

                <small>{a.source}</small>
              </figure>
            </details>
          )}
          <button
            className="link"
            onClick={() =>
              request(
                t(
                  "J’aimerais étudier une question similaire au projet « " +
                    a.name +
                    " ». Mon produit est…",
                  "I have a question similar to the " +
                    a.name +
                    " study. My product is…",
                ),
              )
            }
          >
            {t("Parler d’un projet similaire", "Discuss a similar project")}{" "}
            <ArrowUpRight />
          </button>
        </div>
      </div>
    </section>
  );
}
