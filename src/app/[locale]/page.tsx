import Image from "next/image";
import { CorridorMapSection } from "@/components/cultural/CorridorMapSection";
import { DualCorridorGateway } from "@/components/home/DualCorridorGateway";
import { EcosystemBento } from "@/components/home/EcosystemBento";
import { HeroPowerhouse } from "@/components/home/HeroPowerhouse";
import { TestimonialCarousel } from "@/components/shared/TestimonialCarousel";
import { ClientTrustRibbon } from "@/components/home/ClientTrustRibbon";
import { ProcessStepper } from "@/components/services/ProcessStepper";
import { VerticalShowcase } from "@/components/services/VerticalShowcase";
import { KpiStrip } from "@/components/shared/AnimatedMetric";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { CtaBand, SectionHead } from "@/components/shared/Section";
import { CEO, COMPANY, COMPANY_METRICS as M } from "@/data/company";
import { FAQ_CORPORATE, MILESTONES, PROJECTS, TESTIMONIALS } from "@/data/projects-and-news";
import { PROCESS, VERTICALS } from "@/data/services-and-isic";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { wa } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const generateMetadata = pageMeta("", COMPANY.tagline, COMPANY.positioning);

export default async function Home({ params }: PageProps) {
  const i18n = await getI18n(params);
  const { t, tr } = i18n;
  return (
    <>
      <HeroPowerhouse t={t} />
      <ClientTrustRibbon t={t} />
      <DualCorridorGateway i18n={i18n} />
      <section className="border-y border-line bg-white">
        <div className="wrap section">
          <SectionHead title={t("Our Core Service Pillars")} intro={t("Bridging the gap between high-level national policy and grassroots execution through integrated digital solutions.")} />
          <VerticalShowcase verticals={tr(VERTICALS)} />
          <h3 className="mb-9 mt-20 text-2xl">{t("A Proven Delivery Process")}</h3>
          <ProcessStepper steps={tr(PROCESS)} />
        </div>
      </section>
      <CorridorMapSection i18n={i18n} />
      <section className="border-b border-line">
        <div className="wrap section grid items-center gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-panel"><Image src={CEO.image} alt={`${t(CEO.name)}, ${t(CEO.title)}`} fill sizes="(min-width: 1024px) 22rem, 90vw" className="object-cover object-top" /></div>
          <figure>
            <h2 className="text-lg text-kgm-emerald">{t(CEO.messageTitle)}</h2>
            <blockquote className="mt-5 font-display text-2xl font-medium leading-snug md:text-[2rem] md:leading-snug">{t(CEO.quote)}</blockquote>
            <figcaption className="mt-9"><span className="block font-editorial text-3xl italic rtl:not-italic">{t(CEO.name)}</span><span className="mt-1 block text-muted">{t(CEO.title)}</span></figcaption>
            <p className="mt-5 max-w-2xl text-muted">{t(CEO.background)}</p>
            <LocaleLink href="/about#leadership" className="btn btn-line mt-8">{t("Meet the leadership")}</LocaleLink>
          </figure>
        </div>
      </section>
      <EcosystemBento i18n={i18n} />
      <section id="milestones" className="border-y border-line bg-white">
        <div className="wrap section">
          <SectionHead title={t("Major Project Milestones")} action={<LocaleLink href="/projects" className="btn btn-line">{t("View Full Project History")}</LocaleLink>} />
          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {tr(MILESTONES).map((x) => <li key={x.year}><span className="num font-display text-4xl font-semibold text-kgm-emerald">{x.year}</span><h3 className="mt-3 border-t border-line pt-4 text-lg">{x.title}</h3><p className="mt-2 text-muted">{x.text}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title={t("Satisfaction Is Our Business Metric")} intro={t("We measure success by the trust our clients renew every year — from government agencies to global brands.")} />
        <KpiStrip metrics={tr([M.satisfaction, M.support, M.response, M.retention])} />
        <div className="mt-14 max-w-4xl"><TestimonialCarousel items={tr(TESTIMONIALS)} /></div>
      </section>
      <section className="border-y border-line bg-white">
        <div className="wrap section">
          <SectionHead title={t("Latest From KGM")} intro={t("Company milestones and insights from our delivery verticals.")} />
          <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            {tr(PROJECTS.filter((p) => p.news)).map((p) => <li key={p.id} className="border-t border-line pt-6"><span className="num text-sm font-semibold text-kgm-gold-ink">{p.year}</span><h3 className="mt-2 text-xl"><LocaleLink href={`/projects#${p.id}`} className="hover:text-kgm-emerald hover:underline hover:underline-offset-4">{p.title}</LocaleLink></h3><p className="mt-2 text-muted">{p.summary}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div><h2 className="h-section">{t("Frequently Asked Questions")}</h2><p className="mt-4 text-lg text-muted">{t("Straight answers to the questions our clients ask most — because informed partners make better decisions.")}</p></div>
        <FaqAccordion items={tr(FAQ_CORPORATE)} />
      </section>
      <CtaBand title={t("Tell us what you need delivered")} text={t("Share the scope and we will come back within 24 hours with next steps.")}>
        <PartnerButton>{t("Partner With Us")}</PartnerButton>
        <a href={wa(t("Hello KGM, I would like to discuss a partnership."))} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{t("WhatsApp Us")}</a>
      </CtaBand>
    </>
  );
}
