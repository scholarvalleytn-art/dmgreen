import { lookup, canSearch } from "./retrieval";
import { createSearch } from "./semantic";
import React, { useState, useRef, useEffect } from "react";
import { advise, needs } from "./advisor";
import { PipAdvice } from "./PipAdvice";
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
export function Chat({ t, open, request }) {
  const [log, set] = useState([]);
  const catalog = window.DMG.services;
  const last = log.at(-1);
  const topic = last?.service ?? -1;
  const end = useRef(null);
  useEffect(() => {
    end.current.scrollTop = end.current.scrollHeight;
  }, [log]);
  const [enhanced, enable] = useState(false);
  const [progress, report] = useState(null);
  const [failed, fail] = useState(false);
  const search = useRef(null);
  const turn = useRef(0);
  const busy = progress !== null;
  function stop() {
    turn.current++;
    search.current?.close();
    report(null);
    enable(false);
  }
  useEffect(
    () => () => {
      turn.current++;
      search.current?.close();
    },
    [],
  );
  async function refine(entry) {
    const id = ++turn.current;
    enable(true);
    fail(false);
    report(-1);
    try {
      search.current ??= createSearch();
      const match = await search.current.find(entry.q, (p) => {
        if (turn.current === id) report(p);
      });
      if (turn.current !== id) return;
      set((prev) =>
        prev.map((row) =>
          row === entry ? { ...row, ...(match || {}), checked: true } : row,
        ),
      );
    } catch {
      if (turn.current === id) {
        fail(true);
        enable(false);
        search.current?.close();
      }
    } finally {
      if (turn.current === id) report(null);
    }
  }
  function reply(q, choice) {
    if (busy) stop();
    fail(false);
    const answer = (!choice && lookup(q)) || advise(q, last, catalog, choice);
    const entry = { q, ...answer, searchable: !choice && canSearch(q, answer) };
    set((prev) => [...prev, entry]);
    if (enhanced && entry.searchable) refine(entry);
  }
  const all = { q: t("Tous les tarifs", "All prices"), kind: "all" };
  const options =
    topic < 0
      ? [...catalog.map((s, i) => ({ q: t(...s.label), service: i })), all]
      : [
          ...(last.plan < 0
            ? needs[topic].map((pair, i) => ({
                q: t(...pair),
                service: topic,
                plan: i,
              }))
            : [
                {
                  q: t("Comparer les formules", "Compare packages"),
                  service: topic,
                },
              ]),
          { q: t("Documents", "Records"), kind: "docs" },
          { q: t("Exemple", "Example"), kind: "example" },
          all,
        ];
  return (
    <>
      <div className="welcome">
        <Pip />
        <h2>{t("Bonjour, moi c’est Pip !", "Hi, I’m Pip!")}</h2>
      </div>
      <small>
        {t(
          "Décrivez votre projet pour trouver une formule et son prix.",
          "Describe your project to find a package and its price.",
        )}
      </small>
      <details className="miniInfo">
        <summary>
          {t("Recherche locale", "Local search")} · MiniLM {enhanced ? "✓" : ""}
        </summary>
        <small>
          {t(
            "Option gratuite pour les questions difficiles. Premier téléchargement ≈ 140 Mo depuis Hugging Face et jsDelivr. Wi-Fi conseillé. Recherche sur cet appareil, cache si disponible.",
            "Optional free search for difficult questions. First download ≈ 140 MB from Hugging Face and jsDelivr. Wi-Fi recommended. Runs on this device and caches files where supported.",
          )}
        </small>
        <button
          className="link"
          onClick={() =>
            enhanced ? stop() : last?.searchable ? refine(last) : enable(true)
          }
        >
          {enhanced
            ? t("Désactiver", "Disable")
            : t("Activer pour cette discussion", "Enable for this chat")}
        </button>
      </details>
      <div className="history" ref={end} role="log">
        {log.map((entry, i) => (
          <div key={i}>
            <p className="bubble">{entry.q}</p>
            <PipAdvice
              entry={entry}
              t={t}
              catalog={catalog}
              request={request}
              reply={reply}
              examples={journeys(t)}
            />
          </div>
        ))}
      </div>
      {busy ? (
        <div className="miniStatus" role="status">
          MiniLM ·{" "}
          {progress < 0
            ? t("Chargement…", "Loading…")
            : progress < 100
              ? progress + "%"
              : t("Recherche…", "Searching…")}{" "}
          <button className="link" onClick={stop}>
            {t("Annuler", "Cancel")}
          </button>
        </div>
      ) : failed ? (
        <small role="status">
          {t(
            "MiniLM indisponible. Le guide reste disponible.",
            "MiniLM unavailable. The standard guide still works.",
          )}
        </small>
      ) : last?.checked && !last.semantic ? (
        <small role="status">
          {t(
            "Aucune correspondance fiable. Précisez votre objectif.",
            "No confident match. Please clarify your goal.",
          )}
        </small>
      ) : last?.searchable && !enhanced ? (
        <button className="link tryMini" onClick={() => refine(last)}>
          {t(
            "Essayer MiniLM sur cet appareil · ≈ 140 Mo au premier chargement",
            "Try MiniLM on this device · ≈ 140 MB first load",
          )}
        </button>
      ) : null}
      <div className="chips">
        {options.map((option) => (
          <button key={option.q} onClick={() => reply(option.q, option)}>
            {option.q}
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
