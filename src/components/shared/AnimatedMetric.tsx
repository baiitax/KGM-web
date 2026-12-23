"use client";
import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";
import type { Metric } from "@/data/company";

/** The final figure is always in the HTML. Counting only runs for counters that start below the fold, so "0+" can never be shown as a result. */
export function AnimatedMetric({ metric }: { metric: Pick<Metric, "value" | "prefix" | "suffix" | "raw"> }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { value, prefix = "", suffix = "", raw } = metric;
  const decimals = Number.isInteger(value) ? 0 : 1;
  const final = raw ?? `${prefix}${value.toFixed(decimals)}${suffix}`;
  useEffect(() => {
    const el = ref.current;
    if (!el || raw || reduced || value < 5 || el.getBoundingClientRect().top < window.innerHeight) return;
    let controls: ReturnType<typeof animate> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      controls = animate(Math.round(value * 0.4), value, { duration: 1.1, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`; }, onComplete: () => { el.textContent = final; } });
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); controls?.stop(); el.textContent = final; };
  }, [value, prefix, suffix, raw, reduced, decimals, final]);
  return <span ref={ref} dir={raw ? "auto" : "ltr"} className="num inline-block">{final}</span>;
}

export function KpiStrip({ metrics, dark, className = "" }: { metrics: Metric[]; dark?: boolean; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-panel border md:grid-cols-4 ${dark ? "border-white/10 bg-white/10" : "border-line bg-line"} ${className}`}>
      {metrics.map((m) => (
        <div key={m.label} className={`flex flex-col-reverse justify-end p-5 md:p-7 ${dark ? "bg-kgm-obsidian-raised" : "bg-white"}`}>
          <dt className={`mt-1 text-sm ${dark ? "text-slate-300" : "text-muted"}`}>{m.label}</dt>
          <dd className={`font-display text-3xl font-semibold md:text-4xl ${dark ? "text-white" : "text-kgm-emerald"}`}><AnimatedMetric metric={m} /></dd>
        </div>
      ))}
    </dl>
  );
}
