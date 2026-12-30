import { getTranslations } from "next-intl/server";
import { Container, Section } from "@/components/atoms/Container";
import { CertificationsButton } from "@/components/molecules/CertificationsButton";
import { LANGUAGES } from "@/data/career";
import { getPublicCertifications, getPublicSkillGroups } from "@/lib/content-db";
import { Skills } from "../Skills";
import { LanguagesCard } from "./LanguagesCard";

/**
 * Evidence section. The Skills techstack rows are kept exactly as
 * Sohail approved them; only the frame around them and the
 * languages/certifications extras are redone.
 */
export async function Bento() {
  const t = await getTranslations("evidence");
  const certifications = await getPublicCertifications();
  const skillGroups = await getPublicSkillGroups();

  return (
    <Section id="skills" tone="subtle" className="relative overflow-hidden md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <Container className="relative">
        <p className="font-mono text-micro tracking-[0.25em] text-muted uppercase">
          {t("kicker")} · SCENE 04
        </p>
        <h2
          data-gsap="split"
          className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif]"
        >
          {t("title")}
        </h2>
        <div id="credentials" data-gsap="reveal" className="mt-8 rounded-3xl border border-line bg-white px-5 shadow-subtle sm:px-8">
          <Skills groups={skillGroups} />
          <LanguagesCard languages={LANGUAGES} />
          <CertificationsButton certifications={certifications} />
        </div>
      </Container>
    </Section>
  );
}
