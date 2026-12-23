import { LegalPage } from "@/components/shared/LegalPage";
import { PRIVACY } from "@/data/legal";
import type { PageProps } from "@/i18n/server";
import { pageMeta } from "@/lib/seo";
const INTRO = "How KGM collects, uses and protects personal data.";
export const generateMetadata = pageMeta("/legal/privacy", "Privacy Policy", INTRO);
export default function Privacy({ params }: PageProps) { return <LegalPage params={params} title="Privacy Policy" intro={INTRO} sections={PRIVACY} />; }
