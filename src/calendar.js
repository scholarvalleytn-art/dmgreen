export const dayKey = (date) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Africa/Tunis" }).format(date);
export const times = Array.from(
  { length: 18 },
  (_, i) =>
    String(9 + Math.floor(i / 2)).padStart(2, "0") + (i % 2 ? ":30" : ":00"),
);
export function available(day, busy, now = Date.now()) {
  const weekday = new Date(day + "T12:00Z").getUTCDay();
  if (!weekday || weekday === 6) return [];
  return times.filter((time) => {
    const delta = Date.parse(day + "T" + time + ":00+01:00") - now;
    return (
      delta > 0 && delta <= 93 * 86400000 && !busy.includes(day + " " + time)
    );
  });
}
