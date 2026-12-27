import React, { useState, useEffect } from "react";
import { available, dayKey, times, displayTime } from "./calendar";
const { formUrl, email } = window.DMG;

export function Contact({ fromPip, t, meeting, brief }) {
  const today = dayKey(new Date());
  const [month, setMonth] = useState(today.slice(0, 7));
  const [day, pick] = useState("");
  const [time, select] = useState("");
  const [busy, setBusy] = useState([]);
  const [state, status] = useState("");
  const [refresh, reload] = useState(0);
  const [ready, setReady] = useState(!formUrl || !meeting);
  const [failed, fail] = useState(false);
  const locale = t("fr", "en");
  const [zone, setZone] = useState("Europe/Paris");
  const localTime = (v) => displayTime(day || today, v, zone);
  const city = zone === "Europe/Paris" ? "Paris" : "Tunis";
  const selected = time ? day + " " + localTime(time) + " (" + city + ")" : "";
  function choose(d) {
    pick(d);
    select("");
  }
  useEffect(() => {
    if (!formUrl || !meeting) return;
    let live = true;
    setReady(false);
    fail(false);
    fetch(formUrl + "?at=" + Date.now(), { signal: AbortSignal.timeout(15000) })
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data.busy)) throw Error();
        if (live) {
          setBusy(data.busy);
          setReady(true);
        }
      })
      .catch(() => {
        if (live) fail(true);
      });
    return () => {
      live = false;
    };
  }, [refresh, meeting]);
  const first = new Date(month + "-01T12:00Z");
  function shift(n) {
    return new Date(
      Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + n, 1),
    )
      .toISOString()
      .slice(0, 7);
  }
  const days = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
  ).getUTCDate();
  const slot = meeting ? day + " " + time : "";
  async function submit(e) {
    e.preventDefault();
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), slot };
    if (!data.name.trim() || !data.message.trim()) return status("invalid");
    if (!formUrl) {
      location.href =
        "mailto:" +
        email +
        "?subject=D%26M%20Green&body=" +
        encodeURIComponent(
          [data.name, data.email, selected, data.message].join("\n"),
        );
      return;
    }
    status("sending");
    try {
      const r = await fetch(formUrl, {
        method: "POST",
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(30000),
      });
      const result = await r.json();
      if (result.error === "taken") {
        select("");
        reload(refresh + 1);
        status("taken");
      } else status(result.ok === true ? "sent" : "error");
    } catch {
      status("error");
    }
  }
  if (state === "sent")
    return (
      <h2 role="status">
        {meeting
          ? t("Rendez-vous confirmé", "Meeting confirmed") + " · " + selected
          : t("Message reçu", "Message received")}
      </h2>
    );
  return (
    <>
      <h2>
        {meeting
          ? t("Échange de 30 minutes", "30-minute consultation")
          : t("Écrire à nos experts", "Message our experts")}
      </h2>
      {!formUrl && (
        <p className="note">
          {t(
            "Mode aperçu. Envoyez votre demande par e-mail. Aucun créneau ne sera réservé automatiquement.",
            "Preview mode. Send your request by email. No time will be reserved automatically.",
          )}
        </p>
      )}
      {fromPip && (
        <p className="note">
          {brief.split("\n")[0]}
          <br />
          {t(
            "Votre simulation est jointe dans le champ « Votre demande ». Vous pouvez la modifier avant de réserver.",
            "Your simulation is included under “Your request”. You can edit it before booking.",
          )}
        </p>
      )}
      <form onSubmit={submit}>
        <fieldset disabled={state === "sending"}>
          {meeting && (
            <>
              <label>
                {t("Fuseau horaire", "Time zone")}
                <select
                  className="zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                >
                  <option value="Europe/Paris">
                    {t(
                      "Europe centrale · Paris (GMT+1 / GMT+2)",
                      "Central Europe · Paris (GMT+1 / GMT+2)",
                    )}
                  </option>
                  <option value="Africa/Tunis">
                    {t("Tunisie · Tunis (GMT+1)", "Tunisia · Tunis (GMT+1)")}
                  </option>
                </select>
              </label>
              <p aria-live="polite">
                {t("Lundi au vendredi", "Monday to Friday")} ·{" "}
                {day || city === "Tunis"
                  ? localTime("09:00") +
                    " – " +
                    localTime("18:00") +
                    " · " +
                    city
                  : t(
                      "Choisissez une date pour voir les horaires à Paris.",
                      "Choose a date to see Paris hours.",
                    )}
              </p>
              {failed ? (
                <button
                  type="button"
                  className="link"
                  onClick={() => reload(refresh + 1)}
                >
                  {t(
                    "Calendrier indisponible. Réessayer",
                    "Calendar unavailable. Retry",
                  )}
                </button>
              ) : !ready ? (
                <p role="status">…</p>
              ) : (
                <>
                  <div className="month">
                    {[-1, 1].map((n) => (
                      <React.Fragment key={n}>
                        {n === 1 && (
                          <b aria-live="polite">
                            {first.toLocaleDateString(locale, {
                              month: "long",
                              year: "numeric",
                              timeZone: "UTC",
                            })}
                          </b>
                        )}
                        <button
                          type="button"
                          aria-label={
                            n < 0
                              ? t("Mois précédent", "Previous month")
                              : t("Mois suivant", "Next month")
                          }
                          disabled={
                            shift(n) < today.slice(0, 7) ||
                            shift(n) >
                              dayKey(
                                new Date(Date.now() + 93 * 86400000),
                              ).slice(0, 7)
                          }
                          onClick={() => {
                            setMonth(shift(n));
                            choose("");
                          }}
                        >
                          {n < 0 ? "←" : "→"}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="dates">
                    {t("Lu Ma Me Je Ve Sa Di", "Mo Tu We Th Fr Sa Su")
                      .split(" ")
                      .map((v) => (
                        <b key={v}>{v}</b>
                      ))}
                    {Array.from({ length: days }, (_, i) => {
                      const d = month + "-" + String(i + 1).padStart(2, "0");
                      return (
                        <button
                          type="button"
                          key={d}
                          aria-label={d}
                          style={
                            i ? {} : { gridColumn: first.getUTCDay() || 7 }
                          }
                          disabled={!available(d, busy).length}
                          aria-pressed={day === d}
                          onClick={() => choose(d)}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>
                  {day && (
                    <div className="times">
                      {times.map((v) => (
                        <button
                          key={v}
                          type="button"
                          aria-pressed={time === v}
                          disabled={!available(day, busy).includes(v)}
                          onClick={() => select(v)}
                        >
                          {localTime(v)}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
          <label>
            {t("Nom", "Name")}
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          <input
            hidden
            style={{ display: "none" }}
            name="trap"
            autoComplete="off"
          />
          <label>
            {t("Votre demande", "Your request")}
            <textarea
              name="message"
              defaultValue={brief}
              rows={fromPip ? 8 : 3}
              required
              maxLength={5000}
            />
          </label>
          <small>
            {t(
              "Notre équipe reçoit vos coordonnées et votre demande pour vous répondre.",
              "Our team receives your details and request to follow up.",
            )}
          </small>
          <p role="status">
            {
              {
                invalid: t("Vérifiez les champs.", "Check your details."),
                sending: "…",
                taken: t(
                  "Créneau indisponible. Choisissez une autre heure.",
                  "Slot unavailable. Select another time.",
                ),
                error: t(
                  "Envoi non confirmé. Contactez-nous avant de réessayer.",
                  "Submission unconfirmed. Contact us before retrying.",
                ),
              }[state]
            }
          </p>
          <button className="primary" disabled={!ready || (meeting && !time)}>
            {!formUrl
              ? t("Ouvrir ma messagerie", "Open email app")
              : meeting
                ? t("Réserver", "Book")
                : t("Envoyer", "Send")}{" "}
            {selected}
          </button>
        </fieldset>
      </form>
    </>
  );
}
