"use client";
import { useState } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { m } from "motion/react";
import { useI18n } from "@/i18n/client";

export function TestimonialCarousel({ items }: { items: { quote: string; by: string }[] }) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const go = (d: number) => setI((i + d + items.length) % items.length);
  return (
    <section aria-roledescription={t("carousel")} aria-label={t("Client testimonials")} className="flex h-full flex-col">
      <div aria-live="polite" className="grid flex-1">
        {items.map((x, n) => (
          <m.figure key={x.by} aria-hidden={n !== i} initial={false} animate={{ opacity: n === i ? 1 : 0 }} transition={{ duration: 0.3 }} className={`col-start-1 row-start-1 ${n === i ? "" : "invisible"}`}>
            <blockquote className="font-display text-2xl font-medium leading-snug md:text-3xl md:leading-snug">{x.quote}</blockquote>
            <figcaption className="mt-6 text-muted">{x.by}</figcaption>
          </m.figure>
        ))}
      </div>
      <div className="mt-8 flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label={t("Previous testimonial")} className="grid size-11 place-items-center rounded-control border border-slate-300 bg-white hover:border-ink"><LuArrowLeft aria-hidden="true" className="flip size-5" /></button>
        <button type="button" onClick={() => go(1)} aria-label={t("Next testimonial")} className="grid size-11 place-items-center rounded-control border border-slate-300 bg-white hover:border-ink"><LuArrowRight aria-hidden="true" className="flip size-5" /></button>
        <span dir="ltr" className="num ms-2 text-sm text-muted">{i + 1} / {items.length}</span>
      </div>
    </section>
  );
}
