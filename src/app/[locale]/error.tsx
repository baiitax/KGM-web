"use client";
import { useI18n } from "@/i18n/client";
export default function PageError({ reset }: { error: Error; reset: () => void }) {
  const { t } = useI18n();
  return (
    <section className="wrap section text-center">
      <h1 className="h-page">{t("This page did not load")}</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">{t("Please try again. If it keeps happening, message us on WhatsApp.")}</p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">{t("Try again")}</button>
    </section>
  );
}
