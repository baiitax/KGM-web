import { LegalPage } from "@/components/shared/LegalPage";
import { TERMS } from "@/data/legal";
import type { PageProps } from "@/i18n/server";
import { pageMeta } from "@/lib/seo";
const INTRO = "The terms that apply when you use this website.";
export const generateMetadata = pageMeta("/legal/terms", "Terms of Service", INTRO);
export default function Terms({ params }: PageProps) { return <LegalPage params={params} title="Terms of Service" intro={INTRO} sections={TERMS} />; }
