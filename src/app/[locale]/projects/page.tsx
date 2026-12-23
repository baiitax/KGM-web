import { ProjectExplorer } from "@/components/services/ProjectExplorer";
import { KpiStrip } from "@/components/shared/AnimatedKpiCounter";
import { CtaBand, PageHero } from "@/components/shared/Section";
import { COMPANY_METRICS as M } from "@/data/company";
import { PROJECT_FILTERS, PROJECTS } from "@/data/projects-and-news";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { pageMeta } from "@/lib/seo";

const INTRO = "Since our founding in 2018, KGM has executed over 31 high-impact projects across Nigeria, driving digital literacy and inclusive economic growth.";
export const generateMetadata = pageMeta("/projects", "Projects", INTRO);

export default async function Projects({ params }: PageProps) {
  const { t, tr } = await getI18n(params);
  return (
    <>
      <PageHero title={t("Our Track Record")} intro={t(INTRO)} image="/images/services/construction.jpg" />
      <section className="wrap py-14 md:py-20">
        <KpiStrip metrics={tr([M.projects, M.awards, M.years, M.transactions])} />
        <p className="mb-8 mt-10 max-w-2xl text-muted">{t("The engagements below are the published highlights from 2019 to 2026.")}</p>
        <ProjectExplorer projects={tr(PROJECTS)} filters={tr([...PROJECT_FILTERS])} />
        <p className="mt-8 text-sm text-muted">{t("Outcome summaries are representative statements based on the project scope published by KGM.")}</p>
      </section>
      <CtaBand title={t("Have a programme to deliver?")} text={t("Share the scope and we will come back within 24 hours with next steps.")}><LocaleLink href="/contact" className="btn btn-gold">{t("Request a Proposal")}</LocaleLink></CtaBand>
    </>
  );
}
