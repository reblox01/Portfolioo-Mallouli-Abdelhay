import { setRequestLocale } from "next-intl/server";
import nextDynamic from "next/dynamic";
import { routing } from "@/i18n/routing";
import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/organisms/Hero";
import { ProjectShowcase } from "@/components/organisms/ProjectShowcase";
import { About } from "@/components/organisms/About";
import { FAQ } from "@/components/organisms/FAQ";
import { Certificates } from "@/components/organisms/Certificates";
import { getPublicMilestones } from "@/lib/content-db";
import { getTranslations } from "next-intl/server";
import type { Milestone } from "@/utils/career";

const Journey = nextDynamic(() =>
  import("@/components/organisms/Journey").then((mod) => mod.Journey),
);
const Bento = nextDynamic(() =>
  import("@/components/organisms/Bento").then((mod) => mod.Bento),
);

// Public content can come from the admin DB, so render per request.
// Without a DB this still renders the built-in Sohail content.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const dbSeeds = await getPublicMilestones(locale);
  const tCareer = await getTranslations({ locale, namespace: "career" });
  const dbMilestones: Milestone[] | null = dbSeeds
    ? [
        ...dbSeeds.map((seed) => ({ ...seed })),
        {
          year: tCareer("outlook.year"),
          sortKey: Number.MAX_SAFE_INTEGER,
          period: tCareer("outlook.year"),
          kind: "Outlook" as const,
          title: tCareer("outlook.title"),
          detail: tCareer("outlook.detail"),
          meta: "",
        },
      ]
    : null;

  return (
    <PageShell trackSections darkHero>
      <Hero />
      <ProjectShowcase />
      <About />
      <Journey dbMilestones={dbMilestones} />
      <Bento />
      <Certificates />
      <FAQ />
    </PageShell>
  );
}
