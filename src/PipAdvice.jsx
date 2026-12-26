import { knowledge } from "./knowledge";
import React from "react";
import { guideIndex, prompts } from "./advisor";
import { studies } from "./guide";

export function PipAdvice({ entry, t, catalog, examples, request, reply }) {
  const { kind, service: s, plan: p } = entry;
  const service = catalog[s];
  const pack = service?.plans[p];
  const lang = t("fr", "en");
  const price = (plan) =>
    Number.isFinite(plan.price) && plan.price > 0
      ? t("Dès ", "From ") +
        plan.price.toLocaleString(lang) +
        " TND " +
        t("HT", "excl. tax")
      : t("Sur devis", "Custom quote");
  const title = service && t(...service.heading);
  const name = pack && t(...pack.title);
  const guide = guideIndex[s];
  const quote = () =>
    request(
      t(
        "Je souhaite un devis pour " +
          title +
          (name ? " – " + name : "") +
          ". Mon projet : ",
        "Please quote " + title + (name ? " – " + name : "") + ". My project: ",
      ),
    );
  const ask = (
    <button className="link" onClick={quote}>
      {t("Demander un devis", "Request a quote")}
    </button>
  );
  if (kind === "knowledge") {
    const topic = knowledge[entry.id];
    return (
      <div className="pipResult">
        <small>
          {entry.semantic
            ? t(
                "Suggestion MiniLM · à confirmer",
                "MiniLM suggestion · please confirm",
              )
            : t("Guide pratique", "Practical guide")}
        </small>
        <p>{t(...topic.answer)}</p>
        <button
          className="link"
          onClick={() =>
            reply(name || title, { service: s, ...(pack ? { plan: p } : {}) })
          }
        >
          {pack
            ? name + " · " + price(pack)
            : t("Voir les formules", "Explore packages") +
              " · " +
              t(...service.label)}
        </button>
      </div>
    );
  }
  if (kind === "book")
    return (
      <p>
        {t(
          "Choisissez « Réserver » pour un échange de 30 minutes en semaine, de 9 h à 18 h à Tunis. Le calendrier affiche aussi l’heure de Paris.",
          "Choose Book for a 30-minute weekday call between 9 am and 6 pm Tunis time. The calendar can also show Paris time.",
        )}
      </p>
    );
  if (kind === "timing")
    return (
      <p>
        {t(
          "Nos experts confirment le délai selon vos données et le périmètre. Précisez votre échéance dans votre message.",
          "Timing depends on the scope and available data. Include your deadline in your message so our team can confirm it.",
        )}
      </p>
    );
  if (kind === "all")
    return (
      <>
        <p>
          {t(
            "Prix de départ par étude, hors taxes. Choisissez un service pour comparer ses formules.",
            "Starting prices per study before tax. Pick a service to compare its packages.",
          )}
        </p>
        {catalog.map((item, i) => (
          <button
            className="pipRate"
            key={i}
            onClick={() => reply(t(...item.label), { service: i })}
          >
            <b>{t(...item.label)}</b>
            <span>
              {item.plans
                .map((plan) =>
                  plan.price > 0
                    ? plan.price.toLocaleString(lang)
                    : t("sur devis", "quote"),
                )
                .join(" · ")}{" "}
              TND
            </span>
          </button>
        ))}
      </>
    );
  if (!service || kind === "clarify")
    return (
      <p>
        {t(
          "Quel est votre objectif ? Comparer plusieurs impacts (ACV), mesurer les émissions d’une entreprise (bilan carbone) ou d’un produit (PCF), ou préparer une déclaration environnementale (EPD) ?",
          "What do you need? Compare environmental impacts (LCA), measure emissions for an organisation (corporate carbon) or a product (PCF), or prepare an environmental declaration (EPD)?",
        )}
      </p>
    );
  if (kind === "custom")
    return (
      <>
        <p>
          {title} ·{" "}
          {t(
            "Ce périmètre dépasse nos formules standard. Précisez les sites, produits et étapes à inclure pour un devis personnalisé.",
            "This scope goes beyond the standard packages. Tell us which sites, products and stages to include for a custom quote.",
          )}
        </p>
        {ask}
      </>
    );
  if (kind === "docs")
    return (
      <>
        <b>{title}</b>
        <ul>
          {studies(t)[guide][3].map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </>
    );
  if (kind === "example") return <p>{examples[guide][3]}</p>;
  if ((kind === "plan" || kind === "details") && pack)
    return (
      <div className="pipResult">
        <small>
          {t("Ma recommandation", "My recommendation")} · {title}
        </small>
        <h3>{name}</h3>
        <b>{price(pack)}</b>
        <p>{t(...pack.description)}</p>
        <details open={kind === "details"}>
          <summary>{t("Prestations incluses", "What’s included")}</summary>
          <ul>
            {pack.items.map((pair) => (
              <li key={pair[0]}>{t(...pair)}</li>
            ))}
          </ul>
        </details>
        <small>{t(...service.note)}</small>
        {ask}
      </div>
    );
  return (
    <>
      <p>{studies(t)[guide][2]}</p>
      {service.plans.map((plan, i) => (
        <button
          className="pipRate"
          key={i}
          onClick={() => reply(t(...plan.title), { service: s, plan: i })}
        >
          <b>{t(...plan.title)}</b>
          <span>{price(plan)}</span>
        </button>
      ))}
      <p>{t(...prompts[s])}</p>
    </>
  );
}
