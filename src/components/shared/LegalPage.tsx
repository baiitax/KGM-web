import { LEGAL_UPDATED } from "@/data/legal";
import { getI18n, type PageProps } from "@/i18n/server";
import { date } from "@/lib/format";
export async function LegalPage({ params, title, intro, sections }: PageProps & { title: string; intro: string; sections: { h: string; p: string }[] }) {
  const { locale, t, tr } = await getI18n(params);
  return (
    <article className="wrap py-14 md:py-20"><h1 className="h-page">{t(title)}</h1><p className="mt-4 text-lg text-muted">{t(intro)}</p><p className="mt-2 text-sm text-muted">{t("Last Updated")}: {date(LEGAL_UPDATED, locale)}</p>
      <div className="mt-12 max-w-2xl space-y-10">{tr(sections).map((s) => <section key={s.h}><h2 className="text-2xl">{s.h}</h2><p className="mt-3 text-lg text-slate-700">{s.p}</p></section>)}</div></article>
  );
}
