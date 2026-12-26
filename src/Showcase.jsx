import React, { useState } from "react";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react";

function Bottle({ light }) {
  return (
    <svg
      width="52"
      height="100"
      viewBox="0 0 60 120"
      aria-hidden="true"
      fill={light ? "#bde96d" : "#abd3c1"}
      stroke="#104a41"
      strokeWidth="2"
    >
      <rect x="20" y="3" width="20" height="12" rx="3" fill="#135244" />
      <path d="M22 15h16v12c0 12 13 13 13 28v51q0 9-9 9H18q-9 0-9-9V55c0-15 13-16 13-28Z" />
      <path d="M9 57h42v31H9Z" fill="#fffdf2" />
      <path d="M22 80Q15 66 40 63Q40 85 22 80M21 81l12-11" fill="#84c335" />
      <path
        d="M16 51l7-10M16 96v10"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
function Study({ t, lang }) {
  const [weight, set] = useState(20);
  const [volume, scale] = useState(1000);
  // Per bottle, illustrative grams of CO2e for resin, forming and delivery.
  const baseline = 25 * 2 + 10 + 5;
  const saving = (25 - weight) * 2;
  const fmt = (n) => n.toLocaleString(lang, { maximumFractionDigits: 1 });
  const legend = [
    t("Plastique", "Plastic"),
    t("Fabrication", "Forming"),
    t("Transport", "Transport"),
  ];
  return (
    <section id="case" className="show split">
      <div>
        <strong>
          {t(
            "Cas pratique · Données fictives",
            "Case study · Illustrative data",
          )}
        </strong>
        <h2>
          {t(
            "Même jus, bouteille plus légère ?",
            "Same juice, lighter bottle?",
          )}
        </h2>
        <p>
          {t(
            "Comparons deux bouteilles de 50 cl qui protègent le même jus aussi longtemps. Quel poids de plastique peut-on éviter ?",
            "Compare two 500 ml bottles that keep the same juice fresh for the same time. How much plastic could we save?",
          )}
        </p>
        <label>
          {t("Poids de la nouvelle bouteille", "New bottle weight")}{" "}
          <b>{weight} g</b>
          <input
            type="range"
            min="15"
            max="25"
            value={weight}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        <div className="volumes">
          {[1000, 10000, 100000].map((n) => (
            <button
              key={n}
              aria-pressed={volume === n}
              onClick={() => scale(n)}
            >
              {fmt(n)}
            </button>
          ))}{" "}
          {t("bouteilles", "bottles")}
        </div>
      </div>
      <div className="report">
        <h3>
          {t("Empreinte carbone des emballages", "Packaging carbon footprint")}
        </h3>
        <small>
          {t(
            "Du plastique à la livraison · kg CO₂e",
            "From resin to delivery · kg CO₂e",
          )}
        </small>
        {[25, weight].map((w, i) => (
          <div className="productRow" key={i}>
            <Bottle light={i === 1} />
            <div>
              <div className="spread">
                <span>
                  {i ? t("Proposée", "Proposed") : t("Actuelle", "Current")} ·{" "}
                  {w} g
                </span>
                <b>{fmt(((2 * w + 15) * volume) / 1000)} kg CO₂e</b>
              </div>
              <div className="stack">
                {[2 * w, 10, 5].map((v, j) => (
                  <span
                    key={j}
                    style={{ width: (100 * v) / baseline + "%" }}
                    title={
                      legend[j] + " · " + fmt((v * volume) / 1000) + " kg CO₂e"
                    }
                  >
                    {fmt((v * volume) / 1000)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
        <div className="keyline">
          {legend.map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
        <div className="verdict" aria-live="polite">
          <h3>
            {saving
              ? t(
                  fmt((saving * 100) / baseline) + " % d’émissions en moins",
                  fmt((saving * 100) / baseline) + "% lower emissions",
                )
              : t("Empreintes identiques", "Equal footprints")}
          </h3>
          {saving
            ? t(
                "Avec " +
                  fmt((saving * volume) / 2000) +
                  " kg de plastique en moins, vous évitez " +
                  fmt((saving * volume) / 1000) +
                  " kg CO₂e. Testez la résistance de la bouteille avant de changer de format.",
                "Using " +
                  fmt((saving * volume) / 2000) +
                  " kg less plastic saves " +
                  fmt((saving * volume) / 1000) +
                  " kg CO₂e. Test the lighter bottle for breakage before switching.",
              )
            : t(
                "Déplacez le curseur pour tester une bouteille plus légère.",
                "Move the slider to try a lighter bottle.",
              )}
        </div>
        <details>
          <summary>
            {t("Comment lire ce résultat ?", "How is this calculated?")}
          </summary>
          <p>
            {t(
              "Par bouteille, nous supposons 2 g CO₂e par gramme de plastique, 10 g CO₂e pour la fabrication et 5 g CO₂e pour le transport. Le jus, le bouchon et la fin de vie sont exclus. Cet exemple illustre un seul indicateur. Une ACV complète examine aussi les autres impacts.",
              "Per bottle we assume 2 g CO₂e per gram of plastic, 10 g CO₂e for forming and 5 g CO₂e for transport. Juice, caps and end of life are excluded. This example shows one indicator. A full LCA also assesses other impacts.",
            )}
          </p>
        </details>
      </div>
    </section>
  );
}

function Illustration({ i }) {
  return (
    <svg
      className="projectArt"
      viewBox="0 0 320 140"
      aria-hidden="true"
      stroke="#09473e"
      strokeWidth="2.5"
      strokeLinejoin="round"
      fill="#fbfff5"
    >
      <circle cx="165" cy="71" r="62" stroke="none" fill="#c8ef86" />
      <ellipse
        cx="164"
        cy="124"
        rx="98"
        ry="6"
        fill="#104a4120"
        stroke="none"
      />
      {i === 0 ? (
        <g>
          {[80, 167].map((x, k) => (
            <g key={x} transform={"translate(" + x + " 0)"}>
              <path
                d="M1 45h77l-10 71q-28 11-56 0Z"
                fill={k ? "#85cb98" : "#fffdf1"}
              />
              <ellipse cx="40" cy="45" rx="41" ry="10" />
              <path d="M10 45q30-10 60 0" fill="none" />
              <text
                x="40"
                y="91"
                textAnchor="middle"
                fontSize="18"
                fontWeight="700"
                stroke="none"
                fill="#09473e"
              >
                {k ? "PHB" : "PLA"}
              </text>
            </g>
          ))}
        </g>
      ) : i === 1 ? (
        <g>
          <rect x="53" y="76" width="133" height="44" rx="22" fill="#60b784" />
          <rect x="68" y="90" width="103" height="15" rx="8" />
          {[194, 219, 244].map((x) => (
            <g key={x}>
              <rect x={x} y="22" width="19" height="99" rx="8" />
              <rect
                x={x + 3}
                y="45"
                width="13"
                height="72"
                rx="5"
                fill="#47ac67"
                stroke="none"
              />
              <circle cx={x + 8} cy="70" r="3" stroke="none" />
              <circle cx={x + 11} cy="58" r="2" stroke="none" />
            </g>
          ))}
          <path d="M203 22V14h50v8m-25-8v8" fill="none" />
        </g>
      ) : (
        <g transform="rotate(-16 160 70)">
          <path d="M61 75L44 42h14l29 23h48L99 14h17l63 51h65q25 0 32 11-4 9-30 9h-67l-63 43H99l36-43H81Z" />
          <path
            d="M83 75h151"
            stroke="#46a977"
            strokeDasharray="5 5"
            strokeWidth="5"
          />
          <path d="M243 69l12 7h-16" fill="#12473e" />
        </g>
      )}
    </svg>
  );
}
function Projects({ t }) {
  const [active, pick] = useState(0);
  const items = [
    [
      t("Bioplastiques", "Bioplastics"),
      2025,
      t(
        "PLA ou PHB, et après usage ?",
        "PLA or PHB, and what happens after use?",
      ),
      [
        t("PLA et PHB", "PLA and PHB"),
        t("Compostage ou enfouissement", "Composting or landfill"),
        t("Classement multicritère", "Multi-criteria ranking"),
      ],
      t(
        "Dans les scénarios étudiés, le compostage obtenait généralement un meilleur score global que l’enfouissement. Les simulations ont testé l’influence de l’électricité, de l’eau, des enzymes et du transport.",
        "In the scenarios studied, composting generally scored better overall than landfill. Simulations tested how electricity, water, enzymes and transport affected the results.",
      ),
    ],
    [
      t("Biodiesel de microalgues", "Algae biodiesel"),
      2025,
      t("Bassin ouvert ou réacteur fermé ?", "Open pond or closed reactor?"),
      [
        t("Deux cultures", "Two cultivation systems"),
        t("Trois scénarios", "Three scenarios"),
        t("Énergie, eau et sol", "Energy, water and land"),
      ],
      t(
        "Le réacteur fermé demande une attention particulière à l’énergie. Pour les bassins ouverts, il faut aussi considérer l’eau, la surface et la contamination. Trois scénarios permettent de comparer ces contraintes selon le rendement et le mode d’alimentation en énergie.",
        "Energy use is a key consideration for closed reactors. Open ponds also raise questions about water use, land and contamination. Three scenarios compare these constraints across different yields and energy supplies.",
      ),
    ],
    [
      t("Carburant aérien", "Aviation fuel"),
      2024,
      t(
        "Des résidus de colza au carburant",
        "From canola residues to jet fuel",
      ),
      [
        t("Tourteau de colza", "Canola meal"),
        t("Conversion et raffinage", "Conversion and upgrading"),
        t("Distribution et vol", "Distribution and flight"),
      ],
      t(
        "L’étude suit le carburant jusqu’à sa combustion. Elle teste comment les hypothèses sur les engrais et l’énergie de transformation modifient le bilan et repère les étapes qui pèsent sur les coûts et les impacts.",
        "The study follows fuel through combustion. It tests how assumptions about fertiliser and process energy change the footprint and identifies stages that drive costs and impacts.",
      ),
    ],
  ];
  const [, year, title, steps, result] = items[active];
  return (
    <section id="projects" className="show tinted">
      <strong>
        {t("Expérience de notre équipe", "Our team’s experience")}
      </strong>
      <h2>{t("Projets ACV", "LCA projects")}</h2>
      <div className="projectGrid">
        {items.map(([name, y], i) => (
          <button key={i} aria-pressed={active === i} onClick={() => pick(i)}>
            <Illustration i={i} />
            <span className="spread">
              {name}
              <ArrowUpRight />
            </span>
          </button>
        ))}
      </div>
      <div className="projectBody" key={active}>
        <div>
          <small>openLCA · {year}</small>
          <h3>{title}</h3>
          <ol className="flow">
            {steps.map((s, j) => (
              <li key={j}>
                {s}
                {j < 2 && (
                  <svg width="18" height="14" aria-hidden="true">
                    <path
                      d="M1 7h15m-5-5 5 5-5 5"
                      stroke="currentColor"
                      fill="none"
                    />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </div>
        <p>{result}</p>
      </div>
    </section>
  );
}

function Pricing({ t, request, lang }) {
  const [index, choose] = useState(0);
  const services = window.DMG.services;
  const service = services[index];
  const packs = service.plans.map(({ title, description, items }) => [
    t(...title),
    t(...description),
    ...items.map((pair) => t(...pair)),
  ]);
  const amount = (price) =>
    Number.isFinite(price) && price > 0 ? (
      <>
        <small>{t("À partir de", "From")}</small>
        <b>
          {price.toLocaleString(lang)} <span>TND</span>
        </b>
      </>
    ) : (
      <b>{t("Sur devis", "Custom quote")}</b>
    );
  return (
    <section className="show" id="pricing">
      <strong>{t("Nos formules", "Our packages")}</strong>
      <h2>{t("Tarifs", "Pricing")}</h2>
      <p>
        {t(
          "Prix indicatifs hors taxes par étude. Nous confirmons le devis après un échange de 30 minutes sur votre projet et vos données.",
          "Indicative prices per study, excluding tax. We confirm your quote after a 30-minute discussion about your project and data.",
        )}
      </p>
      <div
        className="servicePicker"
        role="group"
        aria-label={t("Choisir une prestation", "Choose a service")}
      >
        {services.map(({ label }, i) => (
          <button key={i} aria-pressed={index === i} onClick={() => choose(i)}>
            {t(...label)}
          </button>
        ))}
      </div>
      <h3 className="serviceTitle" aria-live="polite">
        {t(...service.heading)}
      </h3>
      <div className="packages" key={index}>
        {packs.map(([name, desc, ...list], i) => (
          <div key={i}>
            {i === 1 && (
              <span className="pickLabel">
                {t("Recommandé", "Recommended")}
              </span>
            )}
            <h4>{name}</h4>
            <p>{desc}</p>
            <div className="rate">{amount(service.plans[i].price)}</div>
            <ul>
              {list.map((s) => (
                <li key={s}>
                  <CheckCircle />
                  {s}
                </li>
              ))}
            </ul>
            <button
              className="primary"
              onClick={() =>
                request(
                  t(
                    "Je souhaite un devis pour " +
                      service.heading[0] +
                      " – formule « " +
                      name +
                      " ». Mon projet : ",
                    "Please quote " +
                      service.heading[1] +
                      " – " +
                      name +
                      ". My project: ",
                  ),
                )
              }
            >
              {t("Demander un devis", "Request a quote")}
              <ArrowUpRight />
            </button>
          </div>
        ))}
      </div>
      <p className="extras">{t(...service.note)}</p>
    </section>
  );
}
export function Showcase(props) {
  return (
    <>
      <Study {...props} />
      <Projects {...props} />
      <Pricing {...props} />
    </>
  );
}
