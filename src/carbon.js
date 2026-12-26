// Website Carbon badge endpoint and 24-hour result lifetime documented by Wholegrain.
// https://gitlab.com/wholegrain/website-carbon-badges
export function publicPage(url) {
  const { protocol, hostname, origin, pathname } = new URL(url);
  if (
    !["https:", "http:"].includes(protocol) ||
    !hostname.includes(".") ||
    /(?:^|\.)(localhost|local|internal|test|invalid|lan|home|example)\.?$|^[\d.]+$/i.test(
      hostname,
    )
  )
    return null;
  return origin + pathname;
}

function valid(r) {
  return (
    Number.isFinite(r?.c) &&
    r.c >= 0 &&
    Number.isFinite(r.p) &&
    r.p >= 0 &&
    r.p <= 100
  );
}
const pending = new Map();
export async function measure(page) {
  const key = "wcb_" + encodeURIComponent(page);
  let cached;
  try {
    cached = JSON.parse(localStorage.getItem(key));
  } catch {}
  const age = Date.now() - cached?.t;
  if (valid(cached) && age >= 0 && age < 86400000) return cached;
  if (!pending.has(page)) {
    const task = fetch(
      "https://api.websitecarbon.com/b?url=" + encodeURIComponent(page),
      {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(12000),
      },
    )
      .then(async (response) => {
        if (!response.ok) throw Error("Badge unavailable");
        const result = await response.json();
        if (!valid(result)) throw Error("Invalid measurement");
        const record = { c: result.c, p: result.p, t: Date.now() };
        try {
          localStorage.setItem(key, JSON.stringify(record));
        } catch {}
        return record;
      })
      .finally(() => pending.delete(page));
    pending.set(page, task);
  }
  return pending.get(page);
}
