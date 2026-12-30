import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { getPublicProfile } from "@/lib/content-db";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";
import { VisitTracker } from "@/components/molecules/VisitTracker";
import { GsapMotion } from "@/components/motion/GsapMotion";
import { PullCord } from "@/components/atoms/PullCord";

const ScrollProgress = dynamic(
  () =>
    import("@/components/motion/ScrollProgress").then(
      (mod) => mod.ScrollProgress,
    ),
);

/**
 * Shared chrome for every route: progress bar, nav, main landmark, footer.
 * Keeps the page files focused on their own content.
 */
export async function PageShell({
  children,
  /** Only the home page has in-page sections to highlight. */
  trackSections = false,
  /**
   * Whether the page opens on a dark hero the nav can sit transparently over.
   * Only the home page does. Sub-pages start on light canvas, where a
   * transparent bar left the white wordmark and links effectively invisible
   * until the first scroll — so they get the solid pill from the outset.
   */
  darkHero = false,
}: {
  children: ReactNode;
  trackSections?: boolean;
  darkHero?: boolean;
}) {
  const locale = await getLocale();
  const profile = await getPublicProfile(locale);
  return (
    <>
      <ScrollProgress />
      <GsapMotion />
      <PullCord />
      <VisitTracker />
      <Navbar
        trackSections={trackSections}
        darkHero={darkHero}
        name={profile.name}
        email={profile.contact.email}
        resumeHref={profile.contact.resumeHref}
      />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer profile={profile} />
    </>
  );
}
