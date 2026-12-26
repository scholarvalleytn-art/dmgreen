import React, { useEffect, useRef, useState } from "react";
import { measure, publicPage } from "./carbon";

export function CarbonBadge({ t, theme }) {
  const host = useRef(null);
  const page = publicPage(location.href);
  const [reading, setReading] = useState(null);
  useEffect(() => {
    if (!page) return;
    let live = true;
    const load = () =>
      measure(page)
        .then((r) => {
          if (live) setReading(r);
        })
        .catch(() => {
          if (live) setReading(false);
        });
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer.disconnect();
            load();
          }
        },
        { rootMargin: "120px" },
      );
      observer.observe(host.current);
    } else load();
    return () => {
      live = false;
      observer?.disconnect();
    };
  }, [page]);
  const lang = t("fr", "en");
  return (
    <div
      id="wcb"
      ref={host}
      className={"carbonbadge" + (theme === "dark" ? " wcb-d" : "")}
    >
      <div className="carbonLine">
        <span>
          {reading
            ? reading.c.toLocaleString(lang, { maximumFractionDigits: 5 }) +
              t(" g de CO₂ / vue", " g CO₂ / view")
            : !page
              ? t("Aperçu local", "Local preview")
              : reading === false
                ? t("Mesure indisponible", "No result available")
                : t("Mesure du CO₂…", "Measuring CO₂…")}
        </span>
        <a
          href="https://www.websitecarbon.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Website Carbon ↗
        </a>
      </div>
      <small aria-live="polite">
        {reading
          ? t(
              "Moins de CO₂ que " +
                reading.p.toLocaleString(lang) +
                " % des pages testées",
              "Cleaner than " +
                reading.p.toLocaleString(lang) +
                "% of pages tested",
            )
          : !page
            ? t(
                "Estimation disponible sur le site public.",
                "Estimates require a public page.",
              )
            : " "}
      </small>
    </div>
  );
}
