"use client";
import { useState } from "react";
import { LuTarget } from "react-icons/lu";
import { Tabs } from "@/components/shared/Tabs";
import type { Project } from "@/data/projects-and-news";
import { useI18n } from "@/i18n/client";

export function ProjectExplorer({ projects, filters }: { projects: Project[]; filters: { id: string; label: string }[] }) {
  const { t } = useI18n();
  const [f, setF] = useState("all");
  const list = projects.filter((p) => f === "all" || (p.tags as string[]).includes(f));
  const label = Object.fromEntries(filters.map((x) => [x.id, x.label]));
  return (
    <Tabs items={filters.map((x) => ({ ...x, count: x.id === "all" ? projects.length : projects.filter((p) => (p.tags as string[]).includes(x.id)).length }))} value={f} onChange={setF} label={t("Filter projects by sector")} idBase="proj">
      <ol className="mt-2">
        {list.map((p, i) => (
          <li key={p.id} id={p.id} className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[9rem_1fr] lg:grid-cols-[11rem_1fr_15rem]">
            <span className="num font-display text-xl font-semibold text-kgm-emerald">{(i === 0 || list[i - 1].year !== p.year) ? p.year : <span className="sr-only">{p.year}</span>}</span>
            <div>
              <h2 className="text-xl md:text-2xl">{p.title}</h2>
              <p className="mt-1 font-medium text-kgm-gold-ink">{p.client}</p>
              <p className="mt-3 max-w-2xl text-muted">{p.summary}</p>
              {p.study && <p className="mt-3 max-w-2xl"><strong className="font-semibold">{t("Impact")}:</strong> {p.study.results[1] ?? p.study.results[0]}</p>}
              {p.study && (
                <details className="mt-4 max-w-2xl">
                  <summary className="link inline-block py-1">{t("Read the case study")}</summary>
                  <div className="panel mt-3 space-y-4 p-6">
                    <div><h3 className="text-base">{t("Challenge")}</h3><p className="mt-1 text-muted">{p.study.challenge}</p></div>
                    <div><h3 className="text-base">{t("Approach")}</h3><p className="mt-1 text-muted">{p.study.approach}</p></div>
                    <div><h3 className="text-base">{t("Results")}</h3><ul className="mt-2 space-y-2">{p.study.results.map((r) => <li key={r} className="flex gap-2.5"><LuTarget aria-hidden="true" className="mt-1 size-4 shrink-0 text-kgm-emerald" />{r}</li>)}</ul></div>
                  </div>
                </details>
              )}
            </div>
            <dl className="space-y-3 text-[0.9375rem] md:col-start-2 lg:col-start-3">
              <div><dt className="text-sm text-muted">{t("Location")}</dt><dd className="font-medium">{p.place}</dd></div>
              <div><dt className="text-sm text-muted">{t("Vertical")}</dt><dd className="font-medium">{p.tags.map((x) => label[x]).join(", ")}</dd></div>
              {p.news && <div><dt className="sr-only">{t("News")}</dt><dd className="tag bg-kgm-gold-tint text-kgm-gold-ink">{t("News feature")}</dd></div>}
            </dl>
          </li>
        ))}
      </ol>
    </Tabs>
  );
}
