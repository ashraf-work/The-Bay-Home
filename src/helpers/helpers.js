export function fmt(n) {
  return `$ ${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
export function fmtDate(d) {
  if (!d) return "";
  return d.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
  });
}
export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}
export function formatShort(d) {
  if (!d) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}