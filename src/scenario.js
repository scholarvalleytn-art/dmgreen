export function scenario(weight, [blend, solar, near], volume) {
  const base = [50, 10, 5];
  const parts = [weight * (blend ? 1.5 : 2), solar ? 3 : 10, near ? 2 : 5];
  const total = parts.reduce((a, b) => a + b, 0);
  const saved = ((65 - total) * volume) / 1000;
  return {
    base,
    parts,
    total,
    saved,
    percent: ((65 - total) * 100) / 65,
    won: total <= 45.5,
  };
}
