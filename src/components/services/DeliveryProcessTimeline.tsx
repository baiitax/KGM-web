/** Numbered because order matters: each stage depends on the one before. */
export function DeliveryProcessTimeline({ steps, dark, cols = 4 }: { steps: { title: string; text: string }[]; dark?: boolean; cols?: 3 | 4 }) {
  return (
    <ol className={`grid gap-x-8 gap-y-10 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className={`relative border-t-2 pt-6 ${dark ? "border-white/15" : "border-line"}`}>
          <span className={`absolute -top-0.5 start-0 h-0.5 w-12 ${dark ? "bg-kgm-gold" : "bg-kgm-emerald"}`} />
          <span className={`num font-display text-3xl font-semibold ${dark ? "text-kgm-gold" : "text-kgm-emerald"}`}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-lg">{s.title}</h3><p className={`mt-2 ${dark ? "text-slate-300" : "text-muted"}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
