"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Modal } from "@/components/shared/Modal";
import type { Insight } from "@/data/saudi-and-realestate";
import { useI18n } from "@/i18n/client";
import { date } from "@/lib/format";

export function InsightReader({ items }: { items: Insight[] }) {
  const { t, locale } = useI18n();
  const [id, setId] = useState<string | null>(null);
  useEffect(() => { const h = window.location.hash.slice(1); if (items.some((i) => i.id === h)) setId(h); }, [items]);
  const a = items.find((i) => i.id === id);
  const [lead, ...rest] = items;
  const meta = (i: Insight) => <p className="num text-sm text-muted"><span className="font-semibold text-kgm-gold-ink">{i.category}</span> · {date(i.date, locale)} · {t("{n} min read", { n: i.read })}</p>;
  const title = (i: Insight, cls: string) => <h2 className={`mt-2 font-editorial font-medium ${cls}`}><button type="button" onClick={() => setId(i.id)} className="text-start hover:text-kgm-emerald hover:underline hover:underline-offset-4">{i.title}</button></h2>;
  return (
    <>
      <article id={lead.id} className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div className="relative aspect-[16/10] overflow-hidden rounded-panel"><Image src={`/images/realestate/${lead.image}.jpg`} alt="" fill preload sizes="(min-width: 1024px) 55vw, 92vw" className="object-cover" /></div>
        <div>{meta(lead)}{title(lead, "text-3xl md:text-4xl")}<p className="mt-4 text-lg text-muted">{lead.excerpt}</p><button type="button" onClick={() => setId(lead.id)} className="btn btn-primary mt-6">{t("Read the brief")}</button></div>
      </article>
      <div className="mt-16 grid gap-x-8 gap-y-12 border-t border-line pt-12 md:grid-cols-3">
        {rest.map((i) => <article key={i.id} id={i.id}><div className="relative aspect-[16/10] overflow-hidden rounded-panel"><Image src={`/images/realestate/${i.image}.jpg`} alt="" fill sizes="(min-width: 768px) 30vw, 92vw" className="object-cover" /></div><div className="mt-5">{meta(i)}{title(i, "text-2xl")}<p className="mt-3 text-muted">{i.excerpt}</p></div></article>)}
      </div>
      <Modal open={!!a} onClose={() => setId(null)} title={t("KGM Insights")} side="end" width="46rem">
        {a && <article>{meta(a)}<h3 className="mt-3 font-editorial text-3xl font-medium md:text-4xl">{a.title}</h3><p className="mt-4 text-xl text-muted">{a.excerpt}</p><div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-control"><Image src={`/images/realestate/${a.image}.jpg`} alt="" fill sizes="46rem" className="object-cover" /></div>
          {a.body.map((b) => <section key={b.h} className="mt-8"><h4 className="text-xl">{b.h}</h4><p className="mt-2 text-[1.0625rem] leading-relaxed text-slate-700">{b.p}</p></section>)}
          {a.sources.length > 0 && <section className="mt-10 border-t border-line pt-5"><h4 className="text-base">{t("Sources")}</h4><ul className="mt-2 space-y-1.5 text-sm">{a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a></li>)}</ul></section>}
          <p className="mt-8 rounded-control bg-canvas p-4 text-sm text-muted">{t("KGM provides advisory services. Take independent legal and tax advice, and check current Saudi rules before you commit.")}</p>
        </article>}
      </Modal>
    </>
  );
}
