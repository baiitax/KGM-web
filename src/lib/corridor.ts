export type Corridor = "nigeria" | "saudi";
export const isSaudiPath = (p: string) => /\/(saudi-consultancy|real-estate)/.test(p);

/** Working days run 0 (Sunday) to 6 (Saturday); hours are local. */
export const DESKS = {
  nigeria: { tz: "Africa/Lagos", zone: "WAT", days: [1, 2, 3, 4, 5, 6], from: 8, to: 18 },
  saudi: { tz: "Asia/Riyadh", zone: "AST", days: [0, 1, 2, 3, 4], from: 9, to: 18 },
} as const;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Local time, weekday and open state for a desk. */
export function deskState(c: Corridor, now: Date) {
  const d = DESKS[c];
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: d.tz, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map((p) => [p.type, p.value]));
  const day = DAYS.indexOf(parts.weekday), hour = Number(parts.hour);
  return { time: `${parts.hour}:${parts.minute}`, day, open: (d.days as readonly number[]).includes(day) && hour >= d.from && hour < d.to };
}
