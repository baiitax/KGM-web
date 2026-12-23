"use client";
import { useSyncExternalStore } from "react";

let now = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const subs = new Set<() => void>();
const tick = () => { now = Date.now(); subs.forEach((f) => f()); };
function subscribe(f: () => void) {
  subs.add(f);
  if (!timer) { timer = setInterval(tick, 10_000); queueMicrotask(tick); }
  return () => { subs.delete(f); if (!subs.size) { clearInterval(timer); timer = undefined; } };
}

/** One shared clock for the page. Null on the server and during hydration. */
export function useNow(): Date | null {
  const n = useSyncExternalStore(subscribe, () => now, () => 0);
  return n ? new Date(n) : null;
}
