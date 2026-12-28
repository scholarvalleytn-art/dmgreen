import React, { useState, useRef } from "react";
import {
  ArrowUpRight,
  MagnifyingGlassPlus,
  X,
  Printer,
} from "@phosphor-icons/react";
import "./deliverables.css";

function Report({ i, t }) {
  const fr = t(true, false);
  const num = (n) =>
    n.toLocaleString(fr ? "fr" : "en", { maximumFractionDigits: 2 });
  const [title, scope, metric, unit, rows, note] = [
    [
      t("Comparaison des emballages", "Packaging comparison"),
      t(
        "1 000 repas livrés · fabrication, lavage, livraison et fin de vie",
        "1,000 meals delivered · production, washing, delivery and disposal",
      ),
      t("Usage unique", "Single use"),
      t("Réemploi", "Reuse"),
      [
        [t("Climat · kg CO₂e", "Climate · kg CO₂e"), 84, 58],
        [t("Eau · m³", "Water · m³"), 1.2, 1.8],
        [t("Énergie · MJ", "Energy · MJ"), 960, 810],
      ],
      t(
        "Avec 30 utilisations par boîte, le réemploi réduit les émissions de 26 kg CO₂e mais demande 600 litres d’eau de plus. Mesurer l’eau de lavage avant de généraliser.",
        "At 30 uses per box, reuse saves 26 kg CO₂e but requires 600 extra litres of water. Meter the wash line before expanding the scheme.",
      ),
    ],
    [
      t("Inventaire des émissions", "Emissions inventory"),
      t(
        "Exercice 2025 · un site de production · électricité selon le réseau local",
        "2025 reporting year · one manufacturing site · location-based electricity",
      ),
      "1 240",
      "t CO₂e",
      [
        [t("Scope 1 · Combustibles", "Scope 1 · Fuels"), 186],
        [t("Scope 2 · Électricité", "Scope 2 · Electricity"), 310],
        [t("Scope 3 · Achats et fret", "Scope 3 · Purchases and freight"), 744],
      ],
      t(
        "Les achats et le fret représentent 60 % du total couvert. Demander en priorité les données des principaux fournisseurs. Seules ces deux catégories du scope 3 sont incluses.",
        "Purchases and freight account for 60% of the reported total. Request data from major suppliers first. Only these two Scope 3 categories are included.",
      ),
    ],
    [
      t(
        "Déclaration environnementale de produit",
        "Environmental Product Declaration",
      ),
      t(
        "Pavés en béton · épaisseur 60 mm · unité déclarée 1 m²",
        "Concrete pavers · 60 mm thick · declared unit 1 m²",
      ),
      "A1–A3",
      "",
      [
        [t("A1 · Matières premières", "A1 · Raw materials"), 12],
        [t("A2 · Transport", "A2 · Transport"), 1.5],
        [t("A3 · Fabrication", "A3 · Manufacturing"), 2.5],
      ],
      t(
        "Extrait de la section climat. La déclaration complète reprend les indicateurs et modules requis par les règles de catégorie du programme choisi.",
        "Climate section excerpt. The full declaration covers the indicators and modules required by the selected programme’s product category rules.",
      ),
    ],
    [
      t("Empreinte carbone produit", "Product carbon footprint"),
      t(
        "Une bouteille vide de 500 ml · du plastique à la livraison · hors bouchon",
        "One empty 500 ml bottle · from resin to delivery · cap excluded",
      ),
      "65",
      t("g CO₂e / bouteille", "g CO₂e / bottle"),
      [
        [t("Plastique", "Resin"), 50],
        [t("Mise en forme", "Forming"), 10],
        [t("Livraison", "Delivery"), 5],
      ],
      t(
        "Le plastique représente 77 % du total. Tester une bouteille de 20 g à résistance égale, puis confirmer les données matière auprès du fournisseur.",
        "Resin accounts for 77% of the total. Test a 20 g bottle for equal strength and confirm material data with the supplier.",
      ),
    ],
  ][i];
  const total = rows.reduce((sum, r) => sum + r[1], 0);
  return (
    <div className="samplePaper">
      <div className="paperLine">
        <b>D&M Green</b>
        <span>
          {t("Exemple fictif", "Illustrative data")}　/　0{i + 1}
        </span>
      </div>
      <h3>{title}</h3>
      <div className="paperScope">{scope}</div>
      {i === 0 ? (
        <>
          <div className="compareKey">
            <span>{metric}</span>
            <span>{unit}</span>
          </div>
          {rows.map(([name, a, b]) => (
            <div className="pairBars" key={name}>
              {name}
              {[a, b].map((v, k) => (
                <div key={k}>
                  <i style={{ width: (80 * v) / Math.max(a, b) + "%" }} />
                  <b>{num(v)}</b>
                </div>
              ))}
            </div>
          ))}
        </>
      ) : i === 2 ? (
        <>
          <div className="epdSample">
            <svg viewBox="0 0 160 76" aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <g
                  key={k}
                  transform={"translate(" + k * 32 + " " + k * 10 + ")"}
                  stroke="#506964"
                >
                  <path d="M4 26 55 3 87 13 36 36Z" fill="#dfe3df" />
                  <path d="M4 26 36 36V52L4 42Z" fill="#aabdb4" />
                  <path d="M36 36 87 13V29L36 52Z" fill="#819990" />
                </g>
              ))}
            </svg>
            <b>
              {t("Projet de déclaration", "Draft declaration")}
              <br />
              GWP-total · {metric}
            </b>
          </div>
          <table>
            <thead>
              <tr>
                <th>{t("Module", "Module")}</th>
                <th>kg CO₂e / m²</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, v]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{num(v)}</td>
                </tr>
              ))}
              <tr>
                <th>A1–A3</th>
                <th>16</th>
              </tr>
            </tbody>
          </table>
        </>
      ) : (
        <>
          <div className="paperMetric">
            {metric} <small>{unit}</small>
          </div>
          <div className="paperBand">
            {rows.map(([label, v]) => (
              <i key={label} style={{ width: (v / total) * 100 + "%" }} />
            ))}
          </div>
          {rows.map(([label, v]) => (
            <div className="paperEntry" key={label}>
              <span>{label}</span>
              <b>
                {num(v)} {i === 1 ? "t" : "g"} CO₂e
              </b>
            </div>
          ))}
        </>
      )}
      <div className="paperNote">{note}</div>
    </div>
  );
}
export function Deliverables({ services, t, start }) {
  const [i, pick] = useState(0),
    modal = useRef(null);
  const [name, iso, detail] = services[i];
  const names = [
    t("ACV", "LCA"),
    t("Bilan carbone", "Corporate carbon"),
    "EPD",
    t("Carbone produit · PCF", "Product carbon · PCF"),
  ];
  const items = [
    [
      t(
        "Rapport ACV avec les données et hypothèses",
        "LCA report with data and assumptions",
      ),
      t(
        "Comparaison du climat, de l’eau et de l’énergie",
        "Comparison of climate, water and energy impacts",
      ),
      t("Recommandations de conception", "Design recommendations"),
    ],
    [
      t(
        "Inventaire annuel par site et par scope",
        "Annual inventory by site and scope",
      ),
      t(
        "Répartition des émissions par activité",
        "Emissions breakdown by activity",
      ),
      t(
        "Plan de réduction et indicateurs de suivi",
        "Reduction plan and tracking indicators",
      ),
    ],
    [
      t(
        "Déclaration rédigée à partir de votre ACV",
        "Declaration prepared from your LCA",
      ),
      t("Tableaux d’impact par module", "Impact tables by module"),
      t("Guide de dépôt et de publication", "Submission and publication guide"),
    ],
    [
      t("Empreinte par unité de produit", "Footprint per product unit"),
      t("Répartition par étape de production", "Breakdown by production stage"),
      t(
        "Pistes de réduction et données à confirmer",
        "Reduction options and data to confirm",
      ),
    ],
  ][i];
  return (
    <section id="services" className="outputs">
      <h2>{t("Nos services", "Our services")}</h2>
      <div className="outNav">
        {names.map((label, k) => (
          <button key={k} aria-pressed={i === k} onClick={() => pick(k)}>
            0{k + 1}　{label}
          </button>
        ))}
      </div>
      <div className="outGrid" key={i}>
        <div className="outCopy">
          <small>{iso}</small>
          <h3>{name}</h3>
          <p>{detail}</p>
          <h4>{t("Ce que vous recevez", "What you receive")}</h4>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <button className="primary" onClick={() => start(i)}>
            {t("Préparer mon projet", "Start my brief")} <ArrowUpRight />
          </button>
        </div>
        <div className="paperDesk">
          <Report i={i} t={t} />
          <button onClick={() => modal.current.showModal()}>
            <MagnifyingGlassPlus />
            {t("Agrandir l’exemple", "Enlarge sample")}
          </button>
        </div>
      </div>
      <dialog ref={modal} className="outModal" aria-label={name}>
        <div className="tools">
          <button onClick={() => window.print()}>
            <Printer /> {t("Imprimer", "Print")}
          </button>
          <button
            aria-label={t("Fermer", "Close")}
            onClick={() => modal.current.close()}
          >
            <X />
          </button>
        </div>
        <Report t={t} i={i} />
      </dialog>
    </section>
  );
}
