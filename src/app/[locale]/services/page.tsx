import Image from "next/image";
import { LuCheck } from "react-icons/lu";
import { ProcessStepper } from "@/components/services/ProcessStepper";
import { EngagementMatrix } from "@/components/services/EngagementMatrix";
import { KpiStrip } from "@/components/shared/AnimatedMetric";
import { Icon } from "@/components/shared/Icon";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { CtaBand, PageHero, SectionHead } from "@/components/shared/Section";
import { COMPANY_METRICS as M } from "@/data/company";
import { FAQ_SERVICES } from "@/data/projects-and-news";
import { INDUSTRIES, ISIC_SECTORS, PROCESS, SPECIALIST_SERVICES, VERTICALS } from "@/data/services-and-isic";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { pageMeta } from "@/lib/seo";

const INTRO = "Bridging the gap between high-level national policy and grassroots execution through integrated digital solutions.";
export const generateMetadata = pageMeta("/services", "Services", INTRO);

export default async function Services({ params }: PageProps) {
  const i18n = await getI18n(params);
  const { t, tr } = i18n;
  return (
    <>
      <PageHero title={t("Our Service Verticals")} intro={t(INTRO)} image="/images/services/fintech.jpg">
        <PartnerButton>{t("Request a Proposal")}</PartnerButton>
        <LocaleLink href="/services/business-activities" className="btn btn-ghost">{t("Browse the ISIC registry")}</LocaleLink>
      </PageHero>
      <div className="wrap -mt-6 md:-mt-8"><KpiStrip className="relative" metrics={tr([M.verticals, M.activities, M.projects, M.support])} /></div>
      <div className="wrap section space-y-20 md:space-y-28">
        {tr(VERTICALS).map((v, i) => (
          <section key={v.id} id={v.id} className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-panel lg:sticky lg:top-24 ${i % 2 ? "lg:order-2" : ""}`}><Image src={v.image} alt="" fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover" /></div>
            <div>
              <h2 className="text-2xl md:text-3xl">{v.title}</h2><p className="mt-4 text-lg text-muted">{v.summary}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">{v.capabilities.map((c) => <li key={c} className="flex gap-2.5 font-medium"><LuCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-kgm-emerald" />{c}</li>)}</ul>
              <dl className="mt-8 border-t border-line">{v.highlights.map((h) => <div key={h.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">{h.label}</dt><dd className="text-muted">{h.text}</dd></div>)}</dl>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2"><LocaleLink href="/projects" className="link py-1">{t("See related projects")}</LocaleLink><PartnerButton path="fintech" className="link py-1">{t("Discuss this vertical")}</PartnerButton></div>
            </div>
          </section>
        ))}
      </div>
      <section id="specialist" className="border-y border-line bg-white">
        <div className="wrap section"><SectionHead title={t("Specialist services")} />
          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">{tr(SPECIALIST_SERVICES).map((s, i) => <li key={s.title} id={["revenue-systems", "data-centers"][i]}><Icon name={s.icon} className="size-7 text-kgm-emerald" /><h3 className="mt-4 text-lg">{s.title}</h3><p className="mt-2 text-muted">{s.text}</p></li>)}</ul>
        </div>
      </section>
      <section className="on-dark bg-kgm-obsidian text-white"><div className="wrap section"><SectionHead dark title={t("A Proven Delivery Process")} intro={t("Four disciplined stages move every engagement from insight to impact — with your team informed at every step.")} /><ProcessStepper dark steps={tr(PROCESS)} /></div></section>
      <section id="engagement" className="wrap section"><SectionHead title={t("Flexible Engagement Models")} intro={t("Choose the engagement model that fits your objectives — or let us design a blend that evolves with your needs.")} /><EngagementMatrix i18n={i18n} /></section>
      <section id="industries" className="border-y border-line bg-white"><div className="wrap section"><SectionHead title={t("Industries We Serve")} intro={t("Cross-sector expertise, applied wherever digital economy solutions create measurable value.")} />
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-line bg-line lg:grid-cols-5">{tr(INDUSTRIES).map((x) => <li key={x.name} className="bg-white p-5 md:p-6"><Icon name={x.icon} className="size-6 text-kgm-emerald" /><span className="mt-3 block font-semibold leading-snug">{x.name}</span></li>)}</ul></div></section>
      <section className="wrap section">
        <SectionHead title={t("Registered Business Activities")} intro={t("Beyond our core verticals, KGM's registration covers 300+ business activities across the ISIC classification.")} action={<LocaleLink href="/services/business-activities" className="btn btn-primary">{t("Open the full registry")}</LocaleLink>} />
        <ul className="grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">{tr(ISIC_SECTORS).map((s) => <li key={s.id} className="flex items-start gap-4 bg-white p-5"><Icon name={s.icon} className="mt-0.5 size-6 shrink-0 text-kgm-emerald" /><div><h3 className="text-base">{s.title}</h3><p className="text-sm text-muted">{s.description}</p></div></li>)}</ul>
      </section>
      <section className="border-t border-line bg-white"><div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><div><h2 className="h-section">{t("Service Questions, Answered")}</h2><p className="mt-4 text-lg text-muted">{t("Quick answers on how to engage our service verticals.")}</p></div><FaqAccordion items={tr(FAQ_SERVICES)} /></div></section>
      <CtaBand title={t("Request a Proposal")} text={t("Tell us the scope. We respond within 24 hours.")}><PartnerButton>{t("Start your proposal")}</PartnerButton></CtaBand>
    </>
  );
}
