/** The next Tuesday after a time (a week on when it is already Tuesday), which is roast day. */
export function nextRoastDay(now: number): Date {
  const d = new Date(now);
  const toTue = (9 - d.getDay()) % 7 || 7;
  return new Date(now + toTue * 864e5);
}

/** "Tuesday Dec 8" */
export function roastLabel(now: number): string {
  if (!now) return "every Tuesday";
  return "Tuesday " + nextRoastDay(now).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** "Tue, Dec 8" from an API date like 2026-12-08. */
export function shortDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
}
