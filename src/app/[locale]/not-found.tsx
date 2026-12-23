"use client";
import { LocaleLink, useI18n } from "@/i18n/client";
export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="wrap section text-center">
      <h1 className="h-page">{t("Page Not Found")}</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">{t("Sorry, the page you are looking for does not exist or has been moved.")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><LocaleLink href="/" className="btn btn-primary">{t("Back to Homepage")}</LocaleLink><LocaleLink href="/services" className="btn btn-line">{t("Explore our services")}</LocaleLink></div>
    </section>
  );
}
