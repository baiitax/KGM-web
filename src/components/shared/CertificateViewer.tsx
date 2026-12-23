"use client";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "./Modal";
import { useI18n } from "@/i18n/client";

export function CertificateViewer() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const alt = t("MISA Investment Registration Certificate for Kurra Greenfield Merchants Ltd");
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group block w-full text-start">
        <Image src="/images/compliance/saudi-registration.jpg" alt={alt} width={1090} height={741} className="rounded-panel border border-white/15" />
        <span className="mt-3 inline-block font-semibold text-kgm-gold underline underline-offset-4">{t("View certificate full size")}</span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={t("Investment Registration Certificate")} width="70rem"><Image src="/images/compliance/saudi-registration.jpg" alt={alt} width={1090} height={741} className="w-full" /></Modal>
    </>
  );
}
