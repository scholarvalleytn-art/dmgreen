import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Globe,
  ArrowRight,
  ArrowLeft,
  X,
  List,
  DownloadSimple,
  PaperPlaneRight,
  CheckCircle,
  Moon,
  Sun,
} from "@phosphor-icons/react";
import { studies, classify } from "./guide";
import { analyze } from "./ai";
const { email, bookingUrl, aiUrl, formUrl } = window.DMG;
const mail = (subject, body) =>
  "mailto:" +
  email +
  "?subject=" +
  encodeURIComponent(subject) +
  "&body=" +
  encodeURIComponent(body);
function save(text) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([text], { type: "text/plain;charset=utf-8" }),
  );
  link.download = "DM-Green-brief.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1500);
}
function Language({ lang, setLang }) {
  return (
    <div className="language">
      <Globe size="1.25em" />
      {["fr", "en"].map((l) => (
        <button
          key={l}
          aria-label={l === "fr" ? "Français" : "English"}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
function Appointment({ t, brief }) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  async function submit() {
    setStatus("busy");
    try {
      const r = await fetch(formUrl, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ subject: "D&M Green", message: draft }),
        signal: AbortSignal.timeout(15000),
      });
      setStatus(r.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }
  const day = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Africa/Tunis",
  }).format(new Date());
  const title = t("Échange de 30 minutes", "30-minute consultation");
  return (
    <>
      <h2>{title}</h2>
      <p>
        {t(
          "Proposez un créneau en heure de Tunis. Notre équipe le confirmera par e-mail.",
          "Suggest a time in Tunis local time. Our team will confirm by email.",
        )}
      </p>
      {bookingUrl && (
        <a
          className="primary"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          {t("Voir le calendrier", "View calendar")} <ArrowUpRight />
        </a>
      )}
      <form
        hidden={!!draft}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          setDraft(
            [
              t(
                "Bonjour, je souhaite un échange de 30 minutes.",
                "Hello, I would like to arrange a 30-minute consultation.",
              ),
              f.get("date") + " • " + f.get("time") + " (Tunis)",
              f.get("name"),
              f.get("address"),
              f.get("message"),
              f.has("include") ? brief : "",
            ]
              .filter(Boolean)
              .join("\n\n"),
          );
        }}
      >
        <label>
          {t("Nom et entreprise", "Name and company")}
          <input name="name" required maxLength="90" autoComplete="name" />
        </label>
        <label>
          E-mail
          <input
            name="address"
            type="email"
            required
            autoComplete="email"
            maxLength="120"
          />
        </label>
        <div className="pair">
          <label>
            Date
            <input
              name="date"
              type="date"
              min={day}
              required
              onInput={(e) => e.target.setCustomValidity("")}
            />
          </label>
          <label>
            {t("Heure", "Time")}
            <input
              name="time"
              type="time"
              required
              onInput={(e) => e.target.setCustomValidity("")}
            />
          </label>
        </div>
        <label>
          {t("Votre besoin (facultatif)", "Your request (optional)")}
          <textarea name="message" maxLength="350" rows="2" />
        </label>
        {brief && (
          <label className="option">
            <input name="include" type="checkbox" />
            {t(
              "Inclure mon brief dans le message",
              "Include my brief in the email",
            )}
          </label>
        )}
        <button
          className="primary"
          onClick={(e) => {
            const f = e.currentTarget.form;
            f.elements
              .namedItem("time")
              .setCustomValidity(
                Date.parse(
                  f.elements.namedItem("date").value +
                    "T" +
                    f.elements.namedItem("time").value +
                    ":00+01:00",
                ) <= Date.now()
                  ? t("Choisissez un créneau futur.", "Choose a future time.")
                  : "",
              );
          }}
        >
          {t("Préparer ma demande", "Prepare my request")} <ArrowRight />
        </button>
      </form>
      {draft && (
        <>
          <div className="note">{draft}</div>
          {!formUrl && <p>
            {t(
              "Envoyez ce message via votre messagerie ou copiez-le à destination de",
              "Send this through your email app or copy it into a message to",
            )}{" "}
            {email}.{" "}
            {t(
              "Le créneau reste à confirmer.",
              "Time subject to confirmation.",
            )}
          </p>}
          <p role="status">
            {status === "sent" && t("Demande envoyée. Nous confirmerons le créneau par e-mail.", "Request sent. We will confirm the time by email.")}
            {status === "error" && t("L’envoi a échoué. Utilisez votre messagerie.", "Sending failed. Please use your email app.")}
          </p>
          <div className="actions">
            {formUrl && status !== "sent" && (
              <button className="primary" disabled={status === "busy"} onClick={submit}>
                {t("Envoyer ma demande", "Send my request")}
              </button>
            )}
            <a className={formUrl ? "link" : "primary"} href={mail(title, draft)}>
              {t("Ouvrir ma messagerie", "Open email app")} <ArrowUpRight />
            </a>
            <button className="link" onClick={() => {
              setDraft("");
              setStatus("");
            }}>
              {t("Modifier", "Edit")}
            </button>
          </div>
        </>
      )}
    </>
  );
}
export function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("dmg-language") === "en" ? "en" : "fr";
    } catch {
      return "fr";
    }
  });
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("dmg-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("dmg-theme", theme);
    } catch {}
  }, [theme]);
  // Le script du badge cherche #wcb : on le charge après l'affichage de la page.
  useEffect(() => {
    if (document.getElementById("wcb-script")) return;
    const script = document.createElement("script");
    script.id = "wcb-script";
    script.src = "https://unpkg.com/website-carbon-badges@1.1.3/b.min.js";
    script.defer = true;
    document.body.appendChild(script);
  }, []);
  const t = (fr, en) => (lang === "fr" ? fr : en);
  const services = studies(t),
    [expanded, expand] = useState(-1),
    [menu, toggle] = useState(false),
    [modal, open] = useState(""),
    dialog = useRef(null);
  const [step, go] = useState(0),
    [request, setRequest] = useState(""),
    [id, choose] = useState(-1),
    [scope, describe] = useState(""),
    [docs, mark] = useState([]),
    [sample, setSample] = useState(7.5),
    [ai, setAi] = useState(null),
    [consent, setConsent] = useState(false),
    [busy, setBusy] = useState(false),
    turn = useRef(0);
  const nav = [
    ["services", t("Nos services", "Our services")],
    ["method", t("Accompagnement", "Our approach")],
    ["case", t("Cas pratique", "Case study")],
    ["contact", "Contact"],
  ];
  const offer = services[id],
    missing = offer?.[3].filter((_, j) => !docs.includes(j)) || [];
  const question = missing.length
    ? t(
        "Bonjour, pourriez-vous préciser les éléments suivants et joindre les justificatifs disponibles pour ce périmètre ?",
        "Hello, could you clarify the following items and share supporting records for this scope?",
      ) +
      "\n" +
      scope +
      "\n" +
      missing.map((m) => "• " + m).join("\n")
    : t(
        "Les pièces déclarées disponibles restent à vérifier par nos experts.",
        "Our experts still need to check the listed records.",
      );
  const brief =
    step === 4
      ? [
          offer[0],
          request,
          scope,
          t("Pièces déclarées disponibles", "Reported as available"),
          ...offer[3].filter((_, j) => docs.includes(j)),
          t("Suivi proposé", "Suggested follow-up"),
          question,
          t(
            "Orientation provisoire à confirmer par nos experts.",
            "Preliminary guidance for expert review.",
          ),
        ].join("\n")
      : "";
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("dmg-language", lang);
    } catch {}
    document.title =
      "D&M Green — " +
      t("Études environnementales", "Environmental assessments");
  }, [lang]);
  useEffect(() => {
    if (modal) {
      if (!dialog.current.open) dialog.current.showModal();
      dialog.current.scrollTop = 0;
      document.body.style.overflow = "hidden";
    } else {
      dialog.current.close();
      document.body.style.overflow = "";
    }
  }, [modal, step]);
  const langUI = <Language {...{ lang, setLang }} />;
  const booking = (
    <button className="primary" onClick={() => open("book")}>
      {t("Réserver un échange de 30 min", "Book a 30-minute consultation")}{" "}
      <ArrowUpRight size="1.12em" weight="bold" />
    </button>
  );
  const ask = (
    <button className="secondary" onClick={() => open("guide")}>
      {t("Discuter avec notre assistant", "Chat with our assistant")}
    </button>
  );
  const example = t(
    "Notre acheteur demande l’empreinte carbone par t-shirt, du coton à la sortie de l’usine. Nous avons la facture électrique annuelle du site.",
    "Our buyer wants the carbon footprint per T-shirt, from cotton to factory gate. We have the annual electricity bill for the whole site.",
  );
  async function send(msg) {
    const current = ++turn.current;
    setRequest(msg);
    setBusy(true);
    const r =
      aiUrl && consent
        ? await analyze(msg, lang, classify, aiUrl)
        : { study: classify(msg) };
    if (current !== turn.current) return; // l'utilisateur a recommencé
    setBusy(false);
    setAi(r.source === "ai" ? r : null);
    choose(r.study);
    mark([]);
    describe((r.product || msg).slice(0, 300));
    go(1);
  }
  const start = () => {
    turn.current++;
    setBusy(false);
    setAi(null);
    setRequest("");
    choose(-1);
    go(0);
    mark([]);
    describe("");
  };
  return (
    <>
      <header id="top">
        <a href="#top" aria-label="D&M Green">
          <img src="./logo.webp" alt="D&M Green" />
        </a>
        <nav className={menu ? "visible" : ""}>
          {nav.map(([key, title]) => (
            <a key={key} href={"#" + key} onClick={() => toggle(false)}>
              {title}
            </a>
          ))}
        </nav>
        {langUI}
        <button
          className="theme"
          aria-label={theme === "dark" ? t("Passer au mode clair", "Switch to light mode") : t("Passer au mode sombre", "Switch to dark mode")}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>
        <button
          className="mobile"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <List />}
        </button>
      </header>
      <main>
        <section className="hero">
          <div className="copy">
            <strong>
              {t(
                "Bureau d’études environnementales",
                "Environmental consultancy",
              )}
            </strong>
            <h1>
              {t("Quelle étude", "Which study")}
              <br />
              {t("vous faut-il ?", "do you need?")}
            </h1>
            <p>
              {t(
                "En 30 minutes, nos experts vous aident à préciser votre besoin, les données à réunir et les étapes de votre étude.",
                "In 30 minutes, our experts help you define your needs, the data to gather and the steps in your assessment.",
              )}
            </p>
            {booking}
            {ask}
          </div>
        </section>
        <section id="services" className="split">
          <div>
            <h2>{nav[0][1]}</h2>
            <p>
              {t(
                "Nos experts ACV vous accompagnent du cadrage à la restitution des résultats.",
                "Our LCA experts guide you from defining the scope to presenting the results.",
              )}
            </p>
          </div>
          <div>
            {services.map(([name, iso, detail], i) => (
              <article key={i}>
                <button
                  className="service"
                  aria-expanded={expanded === i}
                  onClick={() => expand(expanded === i ? -1 : i)}
                >
                  <span>0{i + 1}</span>
                  <span>
                    {name}
                    <small>{iso}</small>
                  </span>
                  <ArrowUpRight />
                </button>
                {expanded === i && (
                  <div className="detail">
                    <p>{detail}</p>
                    <button
                      className="link"
                      onClick={() => {
                        start();
                        choose(i);
                        go(2);
                        open("guide");
                      }}
                    >
                      {t("Préparer cette mission", "Prepare this study")}
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
        <section className="split tinted" id="method">
          <div>
            <h2>{t("Notre approche", "Our approach")}</h2>
            <p>
              {t(
                "Une question de votre acheteur peut être le point de départ.",
                "A question from your buyer is enough to get started.",
              )}
            </p>
            {ask}
          </div>
          <div>
            {[
              [
                t("Comprendre votre demande", "Understand your request"),
                t(
                  "Notre assistant vous aide à identifier la prestation et les documents utiles. Nos experts confirment le périmètre et préparent un devis.",
                  "Our assistant suggests a service and records to collect. Our experts confirm the scope and prepare a quote.",
                ),
              ],
              [
                t("Vérifier les données", "Check the data"),
                t(
                  "Nous étudions les pièces avec vos équipes et vérifions en priorité les hypothèses qui peuvent changer la conclusion.",
                  "We review records with your team and prioritize the assumptions that could change the decision.",
                ),
              ],
              [
                t("Expliquer les résultats", "Explain the findings"),
                t(
                  "Nous vous remettons un rapport et présentons les recommandations, leurs limites et les prochaines actions.",
                  "You receive a report and a walkthrough of recommendations, limitations and next steps.",
                ),
              ],
            ].map(([h, p]) => (
              <div key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="case" className="split">
          <div>
            <strong>
              {t("Cas pratique • Simulation", "Case study • Simulation")}
            </strong>
            <h2>
              {t(
                "Moins de matière ou d’électricité ?",
                "Less material or less electricity?",
              )}
            </h2>
            <p>
              {t(
                "Pour 100 m² de fenêtres à performance égale, quelle action évite le plus d’émissions ?",
                "For 100 m² of equally performing windows, which action saves more emissions?",
              )}
            </p>
          </div>
          <div>
            <label>
              {t(
                "Réduction de la masse d’aluminium",
                "Aluminium mass reduction",
              )}{" "}
              <b>{sample.toLocaleString(lang)} %</b>
              <input
                type="range"
                min="5"
                max="10"
                step=".5"
                value={sample}
                onChange={(e) => setSample(+e.target.value)}
              />
            </label>
            <h3>
              {t("Aluminium", "Aluminium")} : {(sample * 12).toLocaleString(lang)} kg CO₂e
              <br />
              <span>{t("Électricité", "Electricity")} : 90 kg CO₂e</span>
            </h3>
            <p aria-live="polite">
              {sample === 7.5
                ? t(
                    "À 7,5 %, les deux actions se valent. Demandez au fournisseur de confirmer la masse du profilé.",
                    "At 7.5%, both actions save the same amount. Ask the supplier to confirm the profile weight.",
                  )
                : sample > 7.5
                  ? t(
                      "Le profilé allégé évite davantage d’émissions.",
                      "The lighter profile saves more emissions.",
                    )
                  : t(
                      "Réduire l’électricité de 15 % évite davantage d’émissions.",
                      "Cutting electricity by 15% saves more emissions.",
                    )}
            </p>
            <small>
              {t(
                "Exemple fictif sur deux postes. Aluminium 300 kg × 4 kg CO₂e/kg. Électricité 1 200 kWh × 0,5 kg CO₂e/kWh × 15 %.",
                "Illustrative two-source calculation. Aluminium 300 kg × 4 kg CO₂e/kg. Electricity 1,200 kWh × 0.5 kg CO₂e/kWh × 15%.",
              )}
            </small>
          </div>
        </section>
        <section className="split" id="expertise">
          <div>
            <h2>{t("Notre expertise", "Our expertise")}</h2>
          </div>
          <div>
            <p>{t("Ingénierie environnementale et analyse du cycle de vie : modélisation avec openLCA, base ecoinvent, comptabilité carbone, analyses de sensibilité et d’incertitude.", "Environmental engineering and life cycle assessment: openLCA modelling, ecoinvent database, carbon accounting, sensitivity and uncertainty analysis.")}</p>
            <p>{t("D&M Green est un projet en phase de prototype.", "D&M Green is a project at prototype stage.")}</p>
          </div>
        </section>
        <footer id="contact">
          <div>
            <h2>
              {t("Parlons de votre projet", "Let’s discuss your project")}
            </h2>
            <a href={"mailto:" + email}>{email}</a>
          </div>
          {booking}
          <div id="wcb" className={"carbonbadge" + (theme === "dark" ? " wcb-d" : "")} />
        </footer>
      </main>
      <dialog
        ref={dialog}
        onCancel={() => open("")}
        aria-label={t("Accompagnement", "Support")}
      >
        <div className="tools">
          {langUI}
          <button aria-label={t("Fermer", "Close")} onClick={() => open("")}>
            <X />
          </button>
        </div>
        {modal === "book" ? (
          <Appointment t={t} brief={brief} />
        ) : (
          modal === "guide" && (
            <>
              <strong>{t("Assistant D&M Green", "D&M Green assistant")}</strong>
              {step === 0 && (
                <>
                  <h2>{t("Que souhaitez-vous faire ?", "How can we help?")}</h2>
                  <p>
                    {t(
                      "Décrivez votre besoin ou collez la demande de votre client, sans données sensibles.",
                      "Describe your needs or paste your buyer’s request without sensitive data.",
                    )}
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      send(request.trim());
                    }}
                  >
                    <textarea
                      required
                      maxLength="1200"
                      aria-label={t("Votre message", "Your message")}
                      value={request}
                      onChange={(e) => setRequest(e.target.value)}
                      rows="4"
                      placeholder={t(
                        "Mon client me demande…",
                        "My client is asking for…",
                      )}
                    />
                    {aiUrl && (
                      <label className="option">
                        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                        {t("J’accepte que mon message soit analysé par un service d’IA externe (Claude, Anthropic).", "I agree to my message being analysed by an external AI service (Claude, Anthropic).")}
                      </label>
                    )}
                    <div className="actions">
                      <button className="primary" disabled={!request.trim() || busy}>
                        {busy ? t("Analyse en cours…", "Analysing…") : t("Envoyer", "Send")}{" "}
                        <PaperPlaneRight />
                      </button>
                      <button
                        type="button"
                        className="link"
                        disabled={busy}
                        onClick={() => send(example)}
                      >
                        {t(
                          "Essayer un exemple textile",
                          "Try a textile example",
                        )}
                      </button>
                    </div>
                  </form>
                  <p>
                    <small>
                      {aiUrl && consent
                        ? t("N’indiquez aucune donnée confidentielle.", "Do not include confidential data.")
                        : t("Le classement se fait dans votre navigateur. Votre message ne part vers aucun serveur.", "Classification runs in your browser. Your message is not sent to a server.")}
                    </small>
                  </p>
                </>
              )}
              {step === 1 && (
                <>
                  <p className="bubble">{request}</p>
                  <h3>
                    {id < 0
                      ? t(
                          "Pour préciser, quel résultat recherchez-vous ?",
                          "Which result do you need?",
                        )
                      : t("Je vous propose cette piste", "My recommendation")}
                  </h3>
                  {id >= 0 && (
                    <>
                      <h3 className="green">{offer[0]}</h3>
                      <p>{(ai && ai.study === id && ai.reason) || offer[2]}</p>
                      <button className="primary" onClick={() => go(2)}>
                        {t("Continuer", "Continue")} <ArrowRight />
                      </button>
                    </>
                  )}
                  <p>
                    {id >= 0
                      ? t(
                          "Ou choisissez un autre besoin",
                          "Or choose another need",
                        )
                      : t(
                          "Choisissez le périmètre le plus proche.",
                          "Select the closest scope.",
                        )}
                  </p>
                  {services.map(
                    ([name], i) =>
                      i !== id && (
                        <button
                          className="choice"
                          key={i}
                          onClick={() => {
                            choose(i);
                            mark([]);
                            go(2);
                          }}
                        >
                          {name}
                          <ArrowRight />
                        </button>
                      ),
                  )}
                  <button className="link" onClick={() => open("book")}>
                    {t(
                      "Je préfère en parler à vos experts",
                      "I’d like to ask your experts",
                    )}
                  </button>
                </>
              )}
              {step === 2 && (
                <>
                  <h2>{offer[0]}</h2>
                  <p>{offer[2]}</p>
                  {ai?.study === id && ai.questions.length > 0 && (
                    <div className="note">
                      {t("À préciser si possible :", "If possible, also tell us:")}
                      {ai.questions.map((q) => "\n• " + q)}
                    </div>
                  )}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      go(3);
                    }}
                  >
                    <label>
                      {
                        [
                          t(
                            "Quels produits comparez-vous et pour quel usage ?",
                            "Which products and use are you comparing?",
                          ),
                          t(
                            "Quels sites et quelle année souhaitez-vous couvrir ?",
                            "Which sites and year should we cover?",
                          ),
                          t(
                            "Quel produit et quel programme EPD, si vous le connaissez ?",
                            "Which product and EPD program, if known?",
                          ),
                          t(
                            "Quel produit, quelle unité et quelles étapes de fabrication ?",
                            "Which product, unit and production stages?",
                          ),
                        ][id]
                      }
                      <textarea
                        rows="3"
                        maxLength="600"
                        value={scope}
                        onChange={(e) => describe(e.target.value)}
                        required
                      />
                    </label>
                    <button className="primary" disabled={!scope.trim()}>
                      {t("Voir les pièces à réunir", "Review required records")}{" "}
                      <ArrowRight />
                    </button>
                  </form>
                </>
              )}
              {step === 3 && (
                <>
                  <p className="bubble">{scope}</p>
                  <h2>
                    {t(
                      "Que pouvez-vous déjà fournir ?",
                      "What do you already have?",
                    )}
                  </h2>
                  <p>
                    {t(
                      "Cochez uniquement les éléments disponibles. Vous pouvez continuer sans document.",
                      "Select available records only. You can proceed without any documents.",
                    )}
                  </p>
                  {offer[3].map((d, i) => (
                    <label key={i} className="option">
                      <input
                        type="checkbox"
                        checked={docs.includes(i)}
                        onChange={() =>
                          mark(
                            docs.includes(i)
                              ? docs.filter((j) => j !== i)
                              : [...docs, i],
                          )
                        }
                      />
                      {d}
                    </label>
                  ))}
                  <button className="primary" onClick={() => go(4)}>
                    {t("Préparer mon brief", "Prepare my brief")} <ArrowRight />
                  </button>
                </>
              )}
              {step === 4 && (
                <>
                  <h2>{offer[0]}</h2>
                  <p>{scope}</p>
                  <strong>
                    {t("À confirmer par nos experts", "For expert review")}
                  </strong>
                  <h3>
                    {t("Pièces disponibles", "Available records")} ·{" "}
                    {docs.length}/{offer[3].length}
                  </h3>
                  {docs.map((i) => (
                    <p key={i}>
                      <CheckCircle /> {offer[3][i]}
                    </p>
                  ))}
                  <h3>{t("Suivi proposé", "Suggested follow-up")}</h3>
                  <p className="note">{question}</p>
                  <div className="actions">
                    <button className="primary" onClick={() => save(brief)}>
                      {t("Télécharger le brief", "Download brief")}{" "}
                      <DownloadSimple />
                    </button>
                    {booking}
                  </div>
                </>
              )}
              {step > 0 && (
                <div className="actions bottom">
                  <button
                    onClick={() => go(step === 2 && !request ? 0 : step - 1)}
                  >
                    <ArrowLeft /> {t("Retour", "Back")}
                  </button>
                  <button className="link" onClick={start}>
                    {t("Recommencer", "Restart")}
                  </button>
                </div>
              )}
            </>
          )
        )}
      </dialog>
    </>
  );
}
