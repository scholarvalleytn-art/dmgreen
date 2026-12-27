import { knowledge } from "./knowledge";
import React from "react";
import { guideIndex, prompts } from "./advisor";
import { studies } from "./guide";

export function PipAdvice({ entry, t, catalog, examples, request, reply }) {
  const { kind, service: s, plan: p } = entry;
  const service = catalog[s];
  const pack = service?.plans[p];
  const title = service && t(...service.heading);
  const name = pack && t(...pack.title);
  const guide = guideIndex[s];
  const quote = () =>
    !title
      ? request(
          t(
            "Je souhaite un devis confidentiel pour mon projet. ",
            "I would like a private quote for my project. ",
          ),
        )
      : request(
          t(
            "Je souhaite un devis pour " +
              title +
              (name ? " – " + name : "") +
              ". Mon projet : ",
            "Please quote " +
              title +
              (name ? " – " + name : "") +
              ". My project: ",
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
            ? name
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
  if (kind === "private")
    return (
      <>
        <p>
          {t(
            "Nous vous envoyons une proposition en privé après avoir précisé le produit, les sites et les données disponibles. Indiquez votre objectif et votre échéance dans le message.",
            "We’ll send a private proposal once we understand your products, sites and available data. Include your goal and deadline in the message.",
          )}
        </p>
        {ask}
      </>
    );
  if (kind === "all")
    return (
      <p>
        {t(
          "Choisissez un service ou décrivez ce que votre acheteur vous demande. Je vous aiderai à préparer votre premier échange.",
          "Pick a service or tell me what your buyer asked for. I’ll help you prepare for your first call.",
        )}
      </p>
    );
  if (kind === "coproduct")
    return (
      <>
        <p>
          {t(
            "Si la glycérine et le biodiesel sortent du même procédé, ce sont des coproduits. Peut-on mesurer les consommations de chaque étape séparément ? Sinon, on étudiera les fonctions supplémentaires ou une règle de répartition justifiée.",
            "If glycerine and biodiesel come from the same process, they are co-products. Can you meter each step separately? Otherwise we can consider the additional functions or a justified allocation rule.",
          )}
        </p>
        <p>
          {t(
            "Pour commencer, quels volumes obtenez-vous par lot et à quoi sert la glycérine ?",
            "How much of each do you get per batch, and what is the glycerine used for?",
          )}
        </p>
      </>
    );
  if (kind === "variants")
    return (
      <>
        <p>
          {t(
            "Pour chaque référence, rassemblez les masses par matière, les volumes fabriqués et les consommations par lot. Si le procédé change, séparez les lignes de production. Quels chiffres avez-vous déjà ?",
            "For each variant, collect material weights, output volumes and energy per batch. Separate production lines if the process changes. What figures do you have so far?",
          )}
        </p>
        {ask}
      </>
    );
  if (kind === "range" || kind === "priority")
    return (
      <>
        <b>
          {title} · {t("Gamme de produits", "Product range")}
        </b>
        <p>
          {kind === "range" &&
            t(
              "Vous avez " + entry.count + " références. ",
              "You have " + entry.count + " products. ",
            )}
          {t(
            "Commencez par la référence la plus vendue et celle dont la matière ou le procédé diffère le plus. Pour les comparer, vérifiez qu’elles rendent le même service. Les autres peuvent être regroupées si leurs données sont proches.",
            "Start with your best seller and the product with the most distinct material or process. Check that they deliver the same service before comparing them. Group other variants only if their data are similar.",
          )}
        </p>
        <p>
          {t(
            "Qu’est-ce qui change entre vos produits — la matière, le poids ou la fabrication ?",
            "What varies across your products — material, weight or production method?",
          )}
        </p>
        {ask}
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
        </button>
      ))}
      <p>{t(...prompts[s])}</p>
    </>
  );
}
