import { coach } from "./coach.js";
import { Pip } from "./Companion";
import { scenario } from "./scenario.js";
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
export function Showcase({ book, t, lang, request, simulation, update, ask }) {
  const { weight, volume, choices } = simulation;
  const set = (weight) => update((old) => ({ ...old, weight })),
    scale = (volume) => update((old) => ({ ...old, volume })),
    choose = (f) =>
      update((old) => ({
        ...old,
        choices: typeof f === "function" ? f(old.choices) : f,
      }));
  const guide = coach(simulation, t);
  const anchor = React.useRef(null),
    buddy = React.useRef(null);
  const [inView, setInView] = useState(false);
  React.useEffect(() => {
    const section = anchor.current.closest("#case");
    if (!window.IntersectionObserver) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(section);
    return () => io.disconnect();
  }, []);
  const [arrived, arrive] = useState(false),
    [hidden, hide] = useState(false),
    [goal, selectGoal] = useState(null),
    [more, showMore] = useState(false);
  React.useEffect(() => {
    const el = anchor.current.parentElement.querySelector("label");
    if (!window.IntersectionObserver) {
      arrive(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          arrive(true);
          io.disconnect();
        }
      },
      { rootMargin: "-60px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [servicesShown, showServices] = useState(false);
  const active = arrived && !hidden;
  const target =
    guide.id == null ? "finish" : guide.id > 2 ? "weight" : String(guide.id);
  React.useEffect(() => {
    if (target !== "finish") showServices(false);
  }, [target]);
  const chosen = guide.goals.find(([id]) => goal === id);

  React.useLayoutEffect(() => {
    const pet = buddy.current;
    if (!active || target === "finish") return;
    const panel = anchor.current.parentElement;
    const destination = panel.querySelector(
      target === "weight" ? "input[type=range]" : "[data-suggested=true]",
    );
    if (!destination) return;
    const dock = anchor.current;
    const row = destination.closest("label,.simChoice,summary");
    function align() {
      const rect = destination.getBoundingClientRect();
      const origin = panel.getBoundingClientRect().top;
      const center = rect.top + rect.height / 2 - origin;
      if (pet) pet.style.top = center + "px";
      const bottom = row.getBoundingClientRect().bottom - origin;
      const y = Math.max(
        bottom + 18,
        center + (pet?.offsetHeight || 48) / 2 + 11,
      );
      dock.style.top = y + "px";
      row.style.marginBottom =
        Math.ceil(y - bottom + dock.offsetHeight + 17) + "px";
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(panel);
    for (const child of panel.children)
      if (child !== pet) observer.observe(child);
    return () => {
      observer.disconnect();
      row.style.removeProperty("margin-bottom");
    };
  }, [active, inView, target, lang, more, goal]);
  // Follow steps, never scroll events: leaving the simulator stays under visitor control.
  const dragging = React.useRef(false);
  React.useEffect(() => {
    if (!active) return;
    const dock = anchor.current,
      panel = dock.parentElement;
    const viewport = window.visualViewport;
    let timer;
    function cancel() {
      clearTimeout(timer);
    }
    function follow() {
      if (
        dragging.current ||
        document.querySelector("dialog[open]") ||
        !buddy.current
      )
        return;
      const finished = target === "finish";
      const section = panel.closest("#case");
      const row = finished
        ? section.querySelector(
            servicesShown
              ? goal !== null
                ? ".finishGoals .pipRecommendation"
                : ".finishGoals"
              : ".chartWalk",
          )
        : panel.querySelector(".pipTarget");
      if (!row) return;
      const bounds = (finished ? [row] : [row, buddy.current, dock]).map((el) =>
        el.getBoundingClientRect(),
      );
      const top = Math.min(...bounds.map((b) => b.top)),
        bottom = Math.max(...bounds.map((b) => b.bottom));
      const edge = viewport?.offsetTop || 0;
      const start =
        Math.max(
          edge,
          document.querySelector("header")?.getBoundingClientRect().bottom || 0,
        ) + 12;
      const end = edge + (viewport?.height || window.innerHeight) - 16;
      if (top >= start && bottom <= end) return;
      const room = end - start - (bottom - top);
      const delta = top - start - Math.max(0, room * 0.42);
      if (Math.abs(delta) > 1)
        window.scrollBy({
          top: delta,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
    }
    function queue() {
      cancel();
      if (!dragging.current)
        timer = setTimeout(
          follow,
          matchMedia("(prefers-reduced-motion: reduce)").matches ? 60 : 470,
        );
    }
    function release() {
      if (!dragging.current) return;
      dragging.current = false;
      queue();
    }
    function abort() {
      dragging.current = false;
      cancel();
    }
    queue();
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", abort);
    window.addEventListener("pointerdown", cancel);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchmove", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    return () => {
      cancel();
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", abort);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchmove", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, [active, target, more, simulation, lang, servicesShown, goal]);
  const groups = [
    [
      t("Plastique", "Plastic"),
      t("Vierge", "Virgin"),
      t("50 % recyclé", "50% recycled"),
    ],
    [
      t("Électricité", "Electricity"),
      t("Réseau", "Grid"),
      t("Solaire", "Solar"),
    ],
    [t("Livraison", "Delivery"), "500 km", "200 km"],
  ];
  const fmt = (x) => x.toLocaleString(lang, { maximumFractionDigits: 2 });
  const { base, parts, total, percent, saved, won } = scenario(
    weight,
    choices,
    volume,
  );
  const kg = (n) => fmt((n * volume) / 1000);
  const labels = [
    t("Matière", "Material"),
    t("Fabrication", "Forming"),
    t("Livraison", "Delivery"),
  ];
  const prompt = won
    ? t("Défi réussi !", "Challenge complete!")
    : t("Objectif −30 %", "Goal −30%");
  const summary = groups
    .map(([label, ...options], i) => label + " · " + options[choices[i]])
    .join(" / ");
  const goalOptions = (
    <>
      <p>{t("Que souhaitez-vous faire ?", "What’s your goal?")}</p>
      <div className="chips">
        {guide.goals.map(([id, label]) => (
          <button
            key={id}
            aria-pressed={goal === id}
            onClick={() => selectGoal(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {chosen && (
          <div className="pipRecommendation">
            {chosen[2]}
            <p>
              {t(
                "Choisissez un créneau de 30 minutes. J’ai préparé un résumé que vous pouvez modifier avant de réserver.",
                "Choose a 30-minute slot. I’ve prepared a summary you can edit before booking.",
              )}
            </p>
            <button
              className="primary pipBooking"
              onClick={() => book(guide.bookingBrief(chosen[0]))}
            >
              {t("Choisir un créneau", "Choose a time")} →
            </button>
            <br />
            <button
              className="link"
              onClick={() => request(chosen[1] + "\n" + guide.brief)}
            >
              {t("Envoyer un message", "Send a message")} →
            </button>
          </div>
        )}
      </div>
    </>
  );
  return (
    <section id="case" className="show split">
      <div className="pipBoard" data-guided={active} data-step={target}>
        {active && !won && inView && (
          <div ref={buddy} className="pipMover" aria-hidden="true">
            <div className="pipBuddy">
              <Pip />
              {won && <span>✦</span>}
              <i key={target}>➜</i>
            </div>
          </div>
        )}
        <strong>
          {t("Simulateur · Données fictives", "Simulator · Illustrative data")}
        </strong>
        <h2>{t("Mission −30 %", "Mission −30%")}</h2>
        <p>
          {t(
            "Même jus, même bouteille de 50 cl. Pouvez-vous réduire de 30 % les émissions de son emballage ?",
            "Same juice, same 500 ml capacity. Can you cut packaging emissions by 30%?",
          )}
        </p>
        <div ref={anchor} className="pipDock" data-follow={active}>
          {hidden ? (
            <button className="again" onClick={() => hide(false)}>
              ✦ {t("Faire revenir Pip", "Bring Pip back")}
            </button>
          ) : (
            active &&
            !won && (
              <div className="simCoach">
                <div className="pipTalk">
                  <div aria-live="polite" aria-atomic="true">
                    <div key={target} className="pipLine">
                      <strong>
                        {!saved
                          ? t("Salut, c’est Pip !", "Hi, I’m Pip!")
                          : won
                            ? t("Bravo !", "You did it!")
                            : t("Bien joué !", "Nice move!")}
                      </strong>{" "}
                      {!saved
                        ? t(
                            "Faisons plus léger. Glissez le curseur sur 20 g.",
                            "Let’s go lighter. Move the slider to 20 g.",
                          )
                        : won
                          ? t("Vous évitez ", "You save ") +
                            fmt(saved) +
                            " kg CO₂e. " +
                            guide.why
                          : t("Déjà ", "So far, ") +
                            fmt(saved) +
                            t(" kg CO₂e évités. ", " kg CO₂e saved. ") +
                            guide.next}
                    </div>
                  </div>
                  {guide.id != null && (
                    <button
                      className="pipTry"
                      onClick={() =>
                        guide.id > 2
                          ? set(guide.id)
                          : choose((old) =>
                              old.map((v, j) => (j === guide.id ? 1 : v)),
                            )
                      }
                    >
                      {t("Essayer cette idée", "Try this idea")}
                    </button>
                  )}
                  <button
                    className="pipWhy"
                    aria-expanded={more}
                    onClick={() => showMore(!more)}
                  >
                    {more ? t("Moins", "Less") : t("Pourquoi ?", "Why?")}
                  </button>
                  <button
                    className="pipDismiss"
                    aria-label={t("Masquer Pip", "Hide Pip")}
                    onClick={() => hide(true)}
                  >
                    ×
                  </button>
                  {more && (
                    <div className="pipMath">
                      {guide.result} {guide.details}
                    </div>
                  )}
                </div>
              </div>
            )
          )}
        </div>
        <label className={active && target === "weight" ? "pipTarget" : ""}>
          {t("Poids de la bouteille", "Bottle weight")} <b>{weight} g</b>
          <input
            type="range"
            onPointerDown={() => {
              dragging.current = true;
            }}
            min="15"
            max="25"
            value={weight}
            aria-valuetext={weight + " g"}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        {groups.map(([name, ...options], i) => (
          <div
            className={
              "simChoice " + (active && target === String(i) ? "pipTarget" : "")
            }
            key={i}
            role="group"
            aria-label={name}
          >
            <span>{name}</span>
            {options.map((option, j) => (
              <button
                key={j}
                data-suggested={active && target === String(i) && j === 1}
                aria-pressed={choices[i] === j}
                onClick={() =>
                  choose((old) => old.map((n, k) => (i === k ? j : n)))
                }
              >
                {option}
              </button>
            ))}
          </div>
        ))}
        <div
          className="volumes"
          role="group"
          aria-label={t("Quantité", "Quantity")}
        >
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
        <button
          className="again"
          onClick={() => {
            selectGoal(null);
            showMore(false);
            set(25);
            scale(1000);
            choose([0, 0, 0]);
          }}
        >
          ↺ {t("Recommencer", "Reset")}
        </button>
        {active && !won && (
          <div className="pipGoals">
            <details open={goal !== null}>
              <summary>
                {t("Pip, quel service choisir ?", "Pip, which service fits?")}
              </summary>
              {goalOptions}
            </details>
          </div>
        )}
      </div>
      <div className="report">
        <div className={"mission " + (won ? "won" : "")} role="status">
          <div
            className="dial"
            style={{ "--arc": Math.min(100, (percent / 30) * 100) + "%" }}
          >
            <span>
              {percent ? "−" : ""}
              {fmt(Math.round(percent * 10) / 10)}%
            </span>
          </div>
          <div>
            <h3>
              {won && <CheckCircle weight="fill" />} {prompt}
            </h3>
            <strong>
              {t("Économie simulée", "Modelled savings")} · {fmt(saved)} kg CO₂e
            </strong>
          </div>
        </div>

        <div className="chartWalk">
          {[base, parts].map((values, i) => (
            <div className="productRow" key={i}>
              <Bottle light={i === 1} />
              <div>
                <div className="spread">
                  <span>
                    {i
                      ? t("Votre bouteille", "Your bottle")
                      : t("Départ", "Original")}{" "}
                    · {i ? weight : 25} g
                  </span>
                  <b>{kg(i ? total : 65)} kg CO₂e</b>
                </div>
                <div className="stack" aria-hidden="true">
                  {values.map((n, j) => (
                    <span key={j} style={{ width: (100 * n) / 65 + "%" }} />
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="keyline">
            {labels.map((l, j) => (
              <span key={j}>
                {l} · {kg(parts[j])}
              </span>
            ))}
          </div>
          {active && won && (
            <div className="finishGuide">
              {!servicesShown && inView && (
                <div ref={buddy} className="finishPet" aria-hidden="true">
                  <Pip />
                  <span>↑</span>
                </div>
              )}
              <div className="finishSpeech" aria-live="polite">
                <strong>{t("Bravo !", "You did it!")}</strong>{" "}
                {t(
                  "La barre du haut montre le départ, celle du bas votre choix. Pour ",
                  "The top bar is the original, the lower bar is your design. For ",
                )}
                {fmt(volume)}
                {t(" bouteilles, vous passez de ", " bottles, you go from ")}
                {kg(65)}
                {t(" à ", " to ")}
                {kg(total)} kg CO₂e.
                <p>
                  {t("Économie simulée", "Modelled savings")} ·{" "}
                  <b>
                    {fmt(saved)} kg CO₂e ({fmt(Math.round(percent * 10) / 10)}{" "}
                    %)
                  </b>
                  . {guide.why}
                </p>
                <button
                  className="toGoals"
                  aria-expanded={servicesShown}
                  onClick={() => showServices(!servicesShown)}
                >
                  {servicesShown
                    ? t("Revoir le graphique", "Review the chart")
                    : t(
                        "Quel service pour mon projet ?",
                        "Which service fits my project?",
                      )}{" "}
                  {servicesShown ? "↑" : "↓"}
                </button>
                <button
                  className="finishHide"
                  aria-label={t("Masquer Pip", "Hide Pip")}
                  onClick={() => hide(true)}
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </div>
        {active && won && servicesShown && (
          <div className="finishGoals pipGoals">
            {inView && (
              <div ref={buddy} className="finishPet" aria-hidden="true">
                <Pip />
              </div>
            )}
            <div className="finishSpeech">
              {goalOptions}
              <button
                className="finishHide"
                aria-label={t("Masquer Pip", "Hide Pip")}
                onClick={() => hide(true)}
              >
                ×
              </button>
            </div>
          </div>
        )}
        <button className="simExplain" onClick={ask}>
          {t("Continuer avec Pip", "Chat with Pip")} →
        </button>
        <details>
          <summary>
            {t("D’où viennent ces chiffres ?", "How does it work?")}
          </summary>
          <p>
            {t(
              "Exemple fictif en g CO₂e par bouteille. Multipliez le poids par 2 pour le plastique vierge ou par 1,5 pour le mélange à 50 % recyclé. Ajoutez 10 pour la fabrication sur réseau ou 3 pour le solaire, puis 0,01 par km de livraison. Le point de départ est de 65 g CO₂e.",
              "Illustrative grams of CO₂e per bottle. Multiply weight by 2 for virgin plastic or 1.5 for the 50% recycled blend. Add 10 for grid-powered forming or 3 for solar, then 0.01 per delivery kilometre. The baseline is 65 g CO₂e.",
            )}
          </p>
          <p>
            {t(
              "Les barres indiquent les kg CO₂e pour le lot. On suppose une protection identique et une charge de transport fixe. Jus, bouchon et fin de vie exclus. Ce jeu explore le climat uniquement. Une ACV réelle exige vos données.",
              "Bars show kg CO₂e per batch. We assume equal protection and a fixed freight load. Juice, caps and end of life are excluded. This game covers climate only. An actual LCA requires your data.",
            )}
          </p>
        </details>
        <button
          className="link"
          onClick={() =>
            request(
              t(
                "Je souhaite étudier mon emballage. Scénario fictif testé",
                "I’d like to assess my packaging. Illustrative scenario tested",
              ) +
                " · " +
                fmt(volume) +
                " × " +
                weight +
                " g / " +
                summary,
            )
          }
        >
          {t("Étudier mon produit", "Assess my product")} <ArrowUpRight />
        </button>
      </div>
    </section>
  );
}
