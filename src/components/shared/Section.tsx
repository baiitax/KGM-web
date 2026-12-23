import Image from "next/image";
import type { ReactNode } from "react";

export function SectionHead({ title, intro, action, dark, editorial, className = "" }: { title: string; intro?: string; action?: ReactNode; dark?: boolean; editorial?: boolean; className?: string }) {
  return (
    <div className={`mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 md:mb-14 ${className}`}>
      <div className="max-w-2xl">
        <h2 className={`h-section ${editorial ? "font-editorial font-medium" : ""}`}>{title}</h2>
        {intro && <p className={`mt-4 text-lg ${dark ? "text-slate-300" : "text-muted"}`}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ title, intro, image, alt = "", children, saudi, badge }: { title: string; intro: string; image: string; alt?: string; children?: ReactNode; saudi?: boolean; badge?: ReactNode }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-kgm-obsidian text-white">
      <div className={`absolute inset-0 -z-10 ${saudi ? "girih" : "grid-lines"}`} />
      <div className="wrap grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          {badge}
          <h1 className={`h-page ${saudi ? "font-editorial font-medium" : ""}`}>{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-panel border border-white/10">
          <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="on-dark bg-kgm-emerald text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-8 py-14 md:py-16">
        <div className="max-w-xl"><h2 className="h-section">{title}</h2><p className="mt-3 text-lg text-emerald-100">{text}</p></div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}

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
