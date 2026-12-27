import { coach, coachIntent } from "./coach.js";
import { suggest } from "./publicPip.js";
import React, { useState, useRef, useEffect } from "react";
import { needs } from "./advisor";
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
      t("Étude ACV", "LCA study"),
      t("Rédaction de l’EPD", "EPD drafting"),
      t("Guide de publication", "Publication guide"),
      t(
        "Un appel d’offres exige une EPD pour votre isolant ? Nous reprenons les résultats de son ACV, préparons la déclaration et ses tableaux d’impact, puis vous expliquons où et comment déposer le dossier.",
        "Does a tender require an EPD for your insulation? We turn the LCA results into a declaration with impact tables and show you where and how to submit it.",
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
export function Chat({ book, t, open, request, simulation }) {
  const g = simulation ? coach(simulation, t) : null;
  const question = t(
    "Quel est votre objectif réel ?",
    "What do you want to do in real life?",
  );
  const goalButtons = g?.goals.map(([id, q]) => (
    <button key={id} onClick={() => reply(q, { intent: id })}>
      {q}
    </button>
  ));
  const [log, set] = useState([]);
  const catalog = window.DMG.services;
  const last = log.at(-1);
  const topic = last?.service ?? -1;
  const end = useRef(null);
  useEffect(() => {
    end.current.scrollTop = end.current.scrollHeight;
  }, [log]);
  function reply(q, choice) {
    const intent = g ? (choice ? choice.intent : coachIntent(q)) : undefined;
    if (intent !== undefined) {
      const goal = g.goals.find(([id]) => id === intent);
      set([
        ...log,
        { q, kind: "coach", intent, service: goal?.[0] ?? -1, plan: -1 },
      ]);
      return;
    }
    set([...log, { q, ...suggest(q, last, catalog, choice) }]);
  }
  const all = { q: t("Tous les services", "All services"), kind: "all" };
  const options =
    topic < 0
      ? [...catalog.map((s, i) => ({ q: t(...s.label), service: i }))]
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
        {g
          ? t("Simulateur · Données fictives", "Simulator · Illustrative data")
          : t(
              "Guide gratuit · Quel produit fabriquez-vous et quelle décision devez-vous prendre ?",
              "Free guide · What do you make, and what decision are you facing?",
            )}
      </small>

      <div className="history" ref={end} role="log">
        {g && (
          <div className="simReply">
            <p>{g.result}</p>
            <p>{g.next}</p>
            {!log.length && (
              <>
                <button
                  className="link"
                  onClick={() =>
                    reply(t("Voir le détail", "See breakdown"), {
                      intent: "result",
                    })
                  }
                >
                  {t("Voir le détail", "See breakdown")}
                </button>
                <p>{question}</p>
              </>
            )}
          </div>
        )}
        {log.map((entry, i) => (
          <div key={i}>
            <p className="bubble">{entry.q}</p>
            {entry.kind === "coach" ? (
              <div className="simReply">
                {entry.service >= 0 ? (
                  <>
                    <p>{g.goals.find(([id]) => id === entry.service)[2]}</p>
                    <p>
                      {t(
                        "Choisissez un créneau de 30 minutes. J’ai préparé un résumé que vous pouvez modifier avant de réserver.",
                        "Choose a 30-minute slot. I’ve prepared a summary you can edit before booking.",
                      )}
                    </p>
                    <button
                      className="primary pipBooking"
                      onClick={() => book(g.bookingBrief(entry.service))}
                    >
                      {t("Choisir un créneau", "Choose a time")} →
                    </button>
                    <br />
                    <button
                      className="link"
                      onClick={() =>
                        request(
                          g.goals.find(([id]) => id === entry.service)[1] +
                            "\n" +
                            g.brief,
                        )
                      }
                    >
                      {t("Envoyer un message", "Send a message")} →
                    </button>
                  </>
                ) : (
                  <p>
                    {entry.intent === "goals"
                      ? question
                      : entry.intent === "next"
                        ? g.next
                        : g.details}
                  </p>
                )}
              </div>
            ) : (
              <PipAdvice
                entry={entry}
                t={t}
                catalog={catalog}
                request={(msg) =>
                  request(
                    [msg, ...log.slice(-6).map((r) => r.q)]
                      .join("\n")
                      .slice(0, 4800),
                  )
                }
                reply={reply}
                examples={journeys(t)}
              />
            )}
          </div>
        ))}
      </div>
      <div className="chips">
        {g && (!last || (last.kind === "coach" && topic < 0))
          ? goalButtons
          : options.map((option) => (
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
        {g && (
          <button className="link" onClick={() => open("")}>
            {t("Retour au simulateur", "Back to simulator")}
          </button>
        )}
        <button className="link" onClick={() => open("guide")}>
          {t("Préparer mon brief", "Build my brief")}
        </button>
        <button
          className="link"
          onClick={() =>
            request(
              log
                .filter((r) => r.q)
                .slice(-6)
                .map((r) => r.q)
                .join("\n"),
            )
          }
        >
          {t("Écrire", "Contact")}
        </button>
        <button className="link" onClick={() => open("book")}>
          {t("Réserver", "Book")}
        </button>
      </div>
    </>
  );
}
