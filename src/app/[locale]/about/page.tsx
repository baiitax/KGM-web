import Image from "next/image";
import { CorridorMapSection } from "@/components/cultural/CorridorMapSection";
import { CorporateDossier } from "@/components/shared/CorporateDossier";
import { KpiStrip } from "@/components/shared/AnimatedMetric";
import { Icon } from "@/components/shared/Icon";
import { PrintButton } from "@/components/shared/PrintButton";
import { CtaBand, PageHero, SectionHead } from "@/components/shared/Section";
import { AdvisorGrid } from "@/components/real-estate/AdvisorGrid";
import { EcosystemBento } from "@/components/home/EcosystemBento";
import { CEO, COMPANY_METRICS as M, CTO, HERITAGE, IDENTITY, MISSION, VISION, WHY_KGM } from "@/data/company";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { pageMeta } from "@/lib/seo";

export const generateMetadata = pageMeta("/about", "About Us", IDENTITY[0]);

export default async function About({ params }: PageProps) {
  const i18n = await getI18n(params);
  const { t, tr } = i18n;
  const ceo = tr(CEO), cto = tr(CTO);
  return (
    <>
      <PageHero title={t("About KGM")} intro={t("Bridging the gap between national policy and effective grassroots execution.")} image="/images/services/management.jpg">
        <PrintButton label={t("Export Executive Company Profile")} className="btn btn-gold" />
        <LocaleLink href="/compliance" className="btn btn-ghost">{t("Verify our registrations")}</LocaleLink>
      </PageHero>
      <section className="wrap section">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div><h2 className="h-section">{t("Our Identity")}</h2>{tr(IDENTITY).map((p) => <p key={p} className="mt-5 text-lg text-muted">{p}</p>)}</div>
          <ol className="border-s-2 border-line ps-7">{tr(HERITAGE).map((h) => <li key={h.year} className="relative pb-8 last:pb-0"><span className="absolute -start-[2.15rem] top-2 size-3 rounded-full border-2 border-white bg-kgm-emerald" /><h3 className="text-xl"><span className="num text-kgm-emerald">{h.year}</span> {h.place}</h3><p className="mt-1 text-muted">{h.text}</p></li>)}</ol>
        </div>
        <KpiStrip className="mt-16" metrics={tr([M.years, M.projects, M.awards, M.transactions])} />
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-panel bg-kgm-emerald p-8 text-white md:p-10"><h2 className="text-2xl">{t("Our Vision")}</h2><p className="mt-4 text-lg text-emerald-50">{t(VISION)}</p></div>
          <div className="rounded-panel bg-kgm-obsidian p-8 text-white md:p-10"><h2 className="text-2xl">{t("Our Mission")}</h2><p className="mt-4 text-lg text-slate-200">{t(MISSION)}</p></div>
        </div>
      </section>
      <CorridorMapSection i18n={i18n} />
      <section id="leadership" className="border-y border-line bg-white">
        <div className="wrap section">
          <SectionHead title={t("Our Leadership")} intro={t("Guided by seasoned experts in telecommunications, finance, and digital transformation.")} />
          <div className="grid gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-panel"><Image src={CEO.image} alt={CEO.name} fill sizes="(min-width: 1024px) 22rem, 90vw" className="object-cover object-top" /></div>
              <h3 className="mt-5 text-2xl">{ceo.name}</h3><p className="font-medium text-kgm-emerald">{ceo.title}</p><p className="mt-1 text-muted">{t("20+ Years Experience")}</p>
            </div>
            <div className="space-y-12">
              <div><h4 className="text-xl">{ceo.messageTitle}</h4><blockquote className="mt-4 border-s-2 border-kgm-gold ps-6 font-display text-xl font-medium leading-relaxed">{ceo.quote}</blockquote></div>
              <div className="space-y-4 text-muted">{ceo.bio.map((p) => <p key={p}>{p}</p>)}</div>
              <div><h4 className="text-xl">{t("Career & Leadership")}</h4><dl className="mt-4 border-t border-line">{ceo.career.map((c) => <div key={c.org} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">{c.org}</dt><dd className="text-muted">{c.role}</dd></div>)}</dl></div>
              <div><h4 className="text-xl">{t("International Business & Saudi Arabia")}</h4><div className="mt-4 space-y-4 text-muted">{ceo.saudi.map((p) => <p key={p}>{p}</p>)}</div></div>
              <div className="grid gap-10 md:grid-cols-2">
                {[[t("Awards & Recognition"), ceo.awards], [t("Education"), ceo.education]].map(([h, xs]) => <div key={h as string}><h4 className="text-xl">{h}</h4><ul className="mt-4 space-y-3 text-muted">{(xs as string[]).map((x) => <li key={x} className="border-s-2 border-kgm-gold/60 ps-4">{x}</li>)}</ul></div>)}
              </div>
              <div><h4 className="text-xl">{t("Areas of Expertise")}</h4><ul className="mt-4 flex flex-wrap gap-2">{ceo.expertise.map((x) => <li key={x} className="tag bg-slate-100 px-3 py-1.5 text-slate-700">{x}</li>)}</ul></div>
            </div>
          </div>
          <div className="mt-20 grid gap-10 border-t border-line pt-16 lg:grid-cols-[22rem_1fr] lg:gap-16">
            <div><div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-panel"><Image src={CTO.image} alt={CTO.name} fill sizes="(min-width: 1024px) 22rem, 90vw" className="object-cover object-top" /></div><h3 className="mt-5 text-2xl">{cto.name}</h3><p className="font-medium text-kgm-emerald">{cto.title}</p><p className="mt-1 text-muted">{cto.experience}</p></div>
            <div><p className="text-lg text-muted">{cto.bio}</p><dl className="mt-8 border-t border-line">{cto.specialties.map((s) => <div key={s.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold">{s.title}</dt><dd className="text-muted">{s.text}</dd></div>)}</dl></div>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title={t("Saudi desk and property advisory")} intro={t("The team behind our Makkah office and Al-Aqar property practice.")} action={<LocaleLink href="/real-estate/advisors" className="btn btn-line">{t("Meet the advisors")}</LocaleLink>} />
        <AdvisorGrid i18n={i18n} compact />
      </section>
      <section className="border-y border-line bg-white">
        <div className="wrap section">
          <SectionHead title={t("The Business Case for KGM")} intro={t("We combine policy insight, engineering excellence and operational discipline to deliver measurable business outcomes for our clients.")} />
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">{tr(WHY_KGM).map((w) => <li key={w.title}><Icon name={w.icon} className="size-7 text-kgm-emerald" /><h3 className="mt-4 text-xl">{w.title}</h3><p className="mt-2 text-muted">{w.text}</p></li>)}</ul>
        </div>
      </section>
      <EcosystemBento i18n={i18n} />
      <CtaBand title={t("Take the full picture with you")} text={t("Print a summary of our credentials, leadership, figures and project history.")}><PrintButton label={t("Export Executive Company Profile")} className="btn btn-gold" /></CtaBand>
      <CorporateDossier i18n={i18n} />
    </>
  );
}
