import React from "react";
export function ProjectChart({ project, t }) {
  const fmt = (n) =>
    n.toLocaleString(t("fr", "en"), { maximumFractionDigits: 2 });
  const { metric, source, rows, max, rank, note } = project;
  return (
    <figure className="projectData">
      <figcaption>{metric}</figcaption>
      {rank ? (
        <table>
          <thead>
            <tr>
              <th scope="col">{t("Procédé", "Process")}</th>
              <th scope="col">{t("Climat", "Climate")}</th>
              <th scope="col">{t("Énergie", "Energy")}</th>
              <th scope="col">{t("Eau", "Water")}</th>
            </tr>
          </thead>
          <tbody>
            {rank.map(([label, ...values]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {values.map((v, k) => (
                  <td key={k}>
                    <span data-rank={v}>{v}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        rows.map(([label, first, last]) => {
          const range = last !== undefined;
          return (
            <div className="projectMeasure" key={label}>
              <div className="resultLine">
                <span>{label}</span>
                <b>{range ? fmt(first) + "–" + fmt(last) : fmt(first)}</b>
              </div>
              <div className="track" aria-hidden="true">
                <i
                  style={{
                    marginLeft: (range ? (100 * first) / max : 0) + "%",
                    width: (100 * (range ? last - first : first)) / max + "%",
                  }}
                />
              </div>
            </div>
          );
        })
      )}
      {max && rows[0].length === 3 && (
        <div className="axis" aria-hidden="true">
          <span>0</span>
          <span>{fmt(max / 2)}</span>
          <span>{fmt(max)}</span>
        </div>
      )}
      <p>{note}</p>
      <small>{source}</small>
    </figure>
  );
}
