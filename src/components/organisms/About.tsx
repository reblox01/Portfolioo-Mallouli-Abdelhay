import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/atoms/Container";
import { GlowBackdrop } from "@/components/atoms/GlowBackdrop";
import { SocialLinks, type SocialKey } from "@/components/atoms/SocialLinks";
import { Reveal } from "@/components/motion/Reveal";
import { getPublicProfile } from "@/lib/content-db";

export async function About() {
  const locale = await getLocale();
  const t = await getTranslations("about");
  const profile = await getPublicProfile(locale);

  const socialLabels: Record<SocialKey, string> = {
    github: t("github"),
    linkedin: t("linkedin"),
    email: t("email"),
  };

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-surface-dark"
    >
      <GlowBackdrop />

      <Container className="relative z-10 grid max-w-6xl items-start gap-7 py-section-sm md:grid-cols-[1fr_2fr] md:gap-12 md:py-section lg:gap-20">
        <Reveal className="flex flex-wrap items-center justify-between gap-5 md:flex-col md:items-start md:gap-7">
          <h2 data-gsap="split" className="section-title text-white">
            {t("heading")}
          </h2>
          <div className="flex items-center gap-5 md:flex-col md:items-start md:gap-7">
            <Image
              src={profile.avatarUrl}
              alt={profile.name}
              width={460}
              height={460}
              className="h-24 w-24 rounded-3xl border border-white/15 object-cover shadow-2xl sm:h-32 sm:w-32 md:h-44 md:w-44"
            />
            <SocialLinks
              labels={socialLabels}
              hrefs={{
                github: profile.contact.github,
                linkedin: profile.contact.linkedin,
                email: `mailto:${profile.contact.email}`,
              }}
            />
          </div>
        </Reveal>

        <div className="max-w-[66ch] space-y-4">
          <Reveal delay={0.05}>
            <p className="text-balance text-xl font-medium leading-snug tracking-tight text-white sm:text-[1.375rem]">
              {profile.bio}
            </p>
          </Reveal>
          {profile.aboutParagraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={0.1 + index * 0.05}>
              <p className="text-pretty text-body leading-relaxed text-white/75 sm:text-base">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
