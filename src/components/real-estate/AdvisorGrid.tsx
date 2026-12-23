import { FaWhatsapp } from "react-icons/fa6";
import { ADVISORS } from "@/data/saudi-and-realestate";
import type { i18nFor } from "@/i18n/server";
import { wa } from "@/lib/format";

export function AdvisorGrid({ i18n: { t, tr }, compact }: { i18n: ReturnType<typeof i18nFor>; compact?: boolean }) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${compact ? "lg:grid-cols-4" : ""}`}>
      {tr(ADVISORS).map((a) => (
        <li key={a.initials} className={`panel flex flex-col p-6 ${compact ? "" : "md:p-8"}`}>
          <span aria-hidden="true" className="girih grid size-16 place-items-center rounded-full bg-kgm-obsidian font-editorial text-xl text-kgm-gold">{a.initials}</span>
          <h3 className="mt-5 text-xl">{a.name}</h3><p className="font-medium text-kgm-gold-ink">{a.role}</p>
          {!compact && (
            <>
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-line pt-5">
                {[[t("Specialism"), a.focus], [t("Languages"), a.languages], [t("Coverage"), a.areas], [t("Experience"), t("{n} years", { n: a.years })]].map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{k}</dt><dd className="num font-medium">{v}</dd></div>)}
              </dl>
              <a href={wa(t("Hello KGM Saudi Desk, I would like a consultation with {name}.", { name: a.name }))} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-6 self-start"><FaWhatsapp aria-hidden="true" className="size-5 text-[#0b7a4b]" />{t("Request Consultation")}</a>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
