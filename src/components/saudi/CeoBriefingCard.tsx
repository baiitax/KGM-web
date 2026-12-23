"use client";
import Image from "next/image";
import { useState } from "react";
import { LuBookOpen, LuCheck, LuDownload, LuPlay, LuPrinter } from "react-icons/lu";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { Modal } from "@/components/shared/Modal";
import type { CEO_BRIEFING } from "@/data/saudi-and-realestate";
import { useI18n } from "@/i18n/client";

/** Shows a player when briefing.media is set; otherwise opens the written briefing. */
export function CeoBriefingCard({ briefing, ceo }: { briefing: typeof CEO_BRIEFING; ceo: { name: string; title: string; image: string } }) {
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const { media } = briefing;
  return (
    <div className="on-dark relative isolate grid overflow-hidden rounded-panel bg-kgm-obsidian text-white lg:grid-cols-[22rem_1fr]">
      <HijaziRawashinLattice />
      <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[30rem]"><Image src={ceo.image} alt={ceo.name} fill sizes="(min-width: 1024px) 22rem, 92vw" className="object-cover object-top" /><span className="absolute inset-0 bg-linear-to-t from-kgm-obsidian to-transparent to-45%" /><span className="absolute inset-x-6 bottom-5"><strong className="block font-editorial text-2xl font-medium">{ceo.name}</strong><span className="text-sm text-slate-200">{ceo.title}</span></span></div>
      <div className="flex flex-col justify-center p-7 md:p-12">
        <h2 className="h-section font-editorial font-medium">{t("What KGM offers, from our CEO")}</h2>
        <p className="mt-4 max-w-xl text-lg text-slate-300">{t("A short briefing on entering the Kingdom, staying compliant and working the Saudi way.")}</p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2">{briefing.takeaways.map((x) => <li key={x} className="flex gap-2.5"><LuCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-kgm-gold" />{x}</li>)}</ul>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" className="btn btn-gold" onClick={() => setOpen(true)}>{media ? <LuPlay aria-hidden="true" className="size-5" /> : <LuBookOpen aria-hidden="true" className="size-5" />}{media ? t("Play the briefing") : t("Read the briefing")}</button>
          <a href={`/downloads/saudi-entry-checklist-${locale}.pdf`} download className="btn btn-ghost"><LuDownload aria-hidden="true" className="size-5" />{t("Saudi Entry Checklist")}</a>
          <PartnerButton path="saudi" className="btn btn-ghost">{t("Book a Makkah session")}</PartnerButton>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={t("CEO Briefing")} side="end" width="40rem" footer={<button type="button" className="btn btn-line btn-sm" onClick={() => window.print()}><LuPrinter aria-hidden="true" className="size-4" />{t("Print or save as PDF")}</button>}>
        {media?.kind === "video" && <video controls playsInline poster={media.poster} src={media.src} className="mb-7 aspect-video w-full rounded-control bg-black" />}
        {media?.kind === "audio" && <audio controls src={media.src} className="mb-7 w-full" />}
        <div className="space-y-8 text-ink">{briefing.chapters.map((c) => <section key={c.title}><h3 className="font-editorial text-2xl font-medium">{c.title}</h3><p className="mt-2 text-lg text-muted">{c.text}</p></section>)}</div>
      </Modal>
    </div>
  );
}
