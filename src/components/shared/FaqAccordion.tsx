export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex items-start justify-between gap-6 py-5 font-display text-lg font-semibold hover:text-kgm-emerald">
            {f.q}
            <span aria-hidden="true" className="turn relative mt-1.5 size-4 shrink-0 transition-transform before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:start-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-current rtl:after:translate-x-1/2" />
          </summary>
          <p className="max-w-2xl pb-6 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
