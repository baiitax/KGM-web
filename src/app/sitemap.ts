import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { LOCALES } from "@/i18n/config";
import { ROUTES } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((r) => LOCALES.map((l) => ({
    url: `${COMPANY.url}/${l}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : r.startsWith("/legal") ? 0.3 : 0.8,
    alternates: { languages: Object.fromEntries(LOCALES.map((x) => [x, `${COMPANY.url}/${x}${r}`])) },
  })));
}
