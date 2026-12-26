import React, { useState, useRef, useEffect } from "react";
import { clean, classify, studies } from "./guide";
import { ArrowRight, PaperPlaneRight } from "@phosphor-icons/react";

export function journeys(t) {
  return [
    [
      t("Même usage", "Same function"),
      t("Cycle de vie", "Life cycle"),
      t("Choix matière", "Material choice"),
      t(
        "Pour livrer 1 000 repas, combien de fois faut-il réutiliser une boîte pour réduire ses impacts ? Nous testons plusieurs durées de vie et intégrons le lavage, le transport et la fin de vie.",
        "For 1,000 meals, how many uses make a reusable box worthwhile? We model different lifetimes, washing, transport and disposal across multiple impacts.",
      ),
    ],
    [
      t("Sites et année", "Sites & year"),
      t("Scopes 1–3", "Scopes 1–3"),
      t("Plan d’action", "Action plan"),
      t(
        "Pour une usine, nous séparons les combustibles brûlés sur place, l’électricité achetée et les émissions de la chaîne de valeur. Vous voyez quels postes traiter en priorité et comment suivre les progrès chaque année.",
        "For a factory, we separate on-site fuel use, purchased electricity and value chain emissions. You see where to act first and how to track progress year by year.",
      ),
    ],
    [
      t("Règles produit", "Product rules"),
      t("Calcul ACV", "LCA results"),
      t("Vérification", "Verification"),
      t(
        "Un appel d’offres exige une déclaration pour votre isolant ? Nous vérifions les règles du programme, préparons les tableaux et réunissons les preuves pour le vérificateur indépendant avant publication.",
        "Does a tender require a declaration for your insulation? We check the programme rules, prepare the tables and organise evidence for independent verification before publication.",
      ),
    ],
    [
      t("Unité vendue", "Sales unit"),
      t("Flux et facteurs", "Flows & factors"),
      t("kg CO₂e / unité", "kg CO₂e / unit"),
      t(
        "Pour une bouteille de jus à la sortie de l’usine, nous attribuons les émissions des ingrédients, du conditionnement et de la production à une bouteille. Le rapport précise les étapes exclues et les hypothèses.",
        "For a bottle of juice at the factory gate, we allocate ingredient, packaging and manufacturing emissions to one bottle. The report explains assumptions and excluded stages.",
      ),
    ],
  ];
}
export function Pipeline({ t, i }) {
  const row = journeys(t)[i];
  return (
    <>
      <ol className="flow">
        {row.slice(0, 3).map((v, j) => (
          <li key={v}>
            {v}
            {j < 2 && <ArrowRight aria-hidden />}
          </li>
        ))}
      </ol>
      <p>{row[3]}</p>
    </>
  );
}
export function Pip() {
  return (
    <svg viewBox="0 0 90 96" width="74" aria-hidden="true">
      <g stroke="#083d34" strokeWidth="3.5" strokeLinejoin="round">
        <path
          fill="#a9e641"
          d="M44 32Q16 31 14 7Q42 4 44 32M44 32Q45 4 74 5Q72 30 44 32"
        />
        <path fill="#58bd7e" d="M27 76Q15 95 36 90L44 82L56 91Q74 94 63 75" />
        <path
          fill="#c4ef73"
          d="M44 24C7 24 0 60 13 75C24 89 67 88 79 73C91 54 78 24 44 24Z"
        />
        <rect fill="#073f38" x="17" y="39" width="56" height="35" rx="17" />
      </g>
      <g fill="white">
        <ellipse cx="32" cy="54" rx="3.5" ry="5" />
        <ellipse cx="58" cy="54" rx="3.5" ry="5" />
      </g>
      <path
        d="M40 60Q45 67 50 60"
        stroke="white"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        stroke="#ffa68c"
        strokeWidth="4"
        strokeLinecap="round"
        d="M26 62h4m30 0h4"
      />
    </svg>
  );
}
export function Chat({ t, open }) {
  const [log, set] = useState([]);
  const [topic, remember] = useState(-1);
  const end = useRef(null);
  useEffect(() => {
    end.current.scrollTop = end.current.scrollHeight;
  }, [log]);
  function reply(q) {
    const x = clean(q);
    const docs = /documents|donnees|data|records|pieces/.test(x);
    const id = classify(q);
    const i = id < 0 && (docs || /example|exemple/.test(x)) ? topic : id;
    const service = studies(t)[i];
    let answer;
    if (
      /prix|cout|devis|tarif|budget|cost|price|delai|duration|how long/.test(x)
    )
      answer = t(
        "Le devis et le délai dépendent du nombre de produits ou de sites et des données disponibles. Indiquez ces éléments et votre échéance à nos experts.",
        "Pricing and timing depend on product or site count and available data. Share those details and your deadline with our experts.",
      );
    else if (/rdv|rendez vous|horaire|meeting|book|appointment/.test(x))
      answer = t(
        "Choisissez 30 minutes du lundi au vendredi, entre 9 h et 18 h, heure de Tunis.",
        "Choose a 30-minute consultation on weekdays between 9 am and 6 pm Tunis time.",
      );
    else if (service) {
      remember(i);
      answer =
        service[0] +
        " — " +
        (docs
          ? service[3].join(" • ")
          : /example|exemple/.test(x)
            ? journeys(t)[i][3]
            : service[2]);
    } else
      answer = t(
        "Je peux expliquer nos quatre études. Cherchez-vous à comparer des produits (ACV), à mesurer les émissions d’une entreprise ou d’un produit, ou à préparer une EPD ? Pour une autre question, écrivez à nos experts.",
        "I can explain our four studies. Are you comparing products (LCA), measuring company or product emissions, or preparing an EPD? Our experts can help with other questions.",
      );
    set([...log, { q, answer }]);
  }
  return (
    <>
      <div className="welcome">
        <Pip />
        <h2>{t("Bonjour, moi c’est Pip !", "Hi, I’m Pip!")}</h2>
      </div>
      <small>
        {t(
          "Guide local · Posez une question sur nos études.",
          "Local guide · Ask about our services.",
        )}
      </small>
      <div className="history" ref={end} role="log">
        {log.map(({ q, answer }, i) => (
          <div key={i}>
            <p className="bubble">{q}</p>
            <p>{answer}</p>
          </div>
        ))}
      </div>
      <div className="chips">
        {(topic < 0
          ? ["ACV", "Bilan carbone", "EPD", "PCF"].map((v, i) =>
              t(v, ["LCA", "Company emissions", "EPD", "PCF"][i]),
            )
          : [
              t("Un exemple ?", "Example?"),
              t("Quels documents ?", "What records?"),
            ]
        ).map((q) => (
          <button key={q} onClick={() => reply(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        className="chatline"
        onSubmit={(e) => {
          e.preventDefault();
          const field = e.target.elements.question;
          if (field.value.trim()) {
            reply(field.value.trim());
            field.value = "";
            field.focus();
          }
        }}
      >
        <input
          name="question"
          maxLength={600}
          required
          aria-label={t("Question", "Question")}
          placeholder={t("Votre question…", "Your question…")}
        />
        <button className="primary" aria-label={t("Envoyer", "Send")}>
          <PaperPlaneRight />
        </button>
      </form>
      <div className="actions">
        <button className="link" onClick={() => open("guide")}>
          {t("Préparer mon brief", "Build my brief")}
        </button>
        <button className="link" onClick={() => open("message")}>
          {t("Écrire", "Contact")}
        </button>
        <button className="link" onClick={() => open("book")}>
          {t("Réserver", "Book")}
        </button>
      </div>
    </>
  );
}
