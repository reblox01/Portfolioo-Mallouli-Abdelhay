import { getTranslations } from "next-intl/server";
import { Container, Section } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { CertificationsButton } from "@/components/molecules/CertificationsButton";
import { LANGUAGES } from "@/data/career";
import { getPublicCertifications, getPublicSkillGroups } from "@/lib/content-db";
import { Skills } from "../Skills";
import { LanguagesCard } from "./LanguagesCard";

export async function Bento() {
  const t = await getTranslations("evidence");
  const certifications = await getPublicCertifications();
  const skillGroups = await getPublicSkillGroups();

  return (
    <Section id="skills" tone="subtle" className="md:py-16">
      <Container>
        <SectionHeading title={t("title")} />
        <div id="credentials" data-gsap="reveal" className="mt-6 border-y border-line-strong sm:mt-8">
          <Skills groups={skillGroups} />
          <LanguagesCard languages={LANGUAGES} />
          <CertificationsButton certifications={certifications} />
        </div>
      </Container>
    </Section>
  );
}
