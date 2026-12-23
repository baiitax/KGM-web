import { CLIENTS } from "@/data/company";
import type { T } from "@/i18n/config";
import { ClientMarquee } from "./ClientMarquee";

export function TrustComplianceRibbon({ t }: { t: T }) {
  return (
    <section className="border-b border-line bg-white py-14 md:py-16">
      <ClientMarquee title={t("Our Distinguished Clients & Partners")} clients={CLIENTS.map((c) => ({ name: t(c.name), logo: c.logo }))} />
    </section>
  );
}
