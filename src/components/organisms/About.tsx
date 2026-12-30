import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiBrain01Icon,
  Award01Icon,
  BotIcon,
  Briefcase01Icon,
  Certificate01Icon,
  Shield01Icon,
  TrophyIcon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/atoms/Container";
import { SocialLinks, type SocialKey } from "@/components/atoms/SocialLinks";
import { ScrambleText } from "@/components/atoms/ScrambleText";
import { Link } from "@/i18n/navigation";
import {
  getPublicCertifications,
  getPublicProfile,
  getPublicProjects,
} from "@/lib/content-db";

/**
 * About, redone with the libraries Sohail named: Component Gallery
 * editorial grid paper and museum labels on a light ground, BoardUI
 * stat cards with real numbers only, and an OrbUI/Bencho agent card
 * presenting his agent systems honestly (no fake chat transcript).
 */
export async function About() {
  const locale = await getLocale();
  const t = await getTranslations("about");
  const profile = await getPublicProfile(locale);
  const projects = await getPublicProjects(locale);
  const certifications = await getPublicCertifications();

  const socialLabels: Record<SocialKey, string> = {
    github: t("github"),
    linkedin: t("linkedin"),
    email: t("email"),
  };

  const stats = [
    {
      icon: Briefcase01Icon,
      value: String(projects.length),
      count: projects.length,
      label: t("statProjects"),
      note: profile.location,
    },
    {
      icon: TrophyIcon,
      value: "1st",
      count: null,
      label: t("statWins"),
      note: t("statWinsNote"),
    },
    {
      icon: Certificate01Icon,
      value: String(certifications.length),
      count: certifications.length,
      label: t("statCerts"),
      note: certifications.map((c) => c.issuer.split(",")[0]).slice(0, 2).join(" · "),
    },
    {
      icon: Award01Icon,
      value: "VP",
      count: null,
      label: t("statRole"),
      note: "Hult Prize Ambassador",
    },
  ];

  const agents = [
    { slug: "learnmuse", name: "LearnMuse", desc: t("learnmuse"), status: t("statusLive"), icon: AiBrain01Icon },
    { slug: "redmuse", name: "RedMuse", desc: t("redmuse"), status: t("statusLive"), icon: Shield01Icon },
    { slug: "heymuse", name: "HeyMuse", desc: t("heymuse"), status: t("statusDev"), icon: BotIcon },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-[#f4f2ec]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(#0000000a_1px,transparent_1px),linear-gradient(90deg,#0000000a_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <Container className="relative z-10 py-section-sm md:py-section">
        <p className="font-mono text-micro tracking-[0.25em] text-muted uppercase">
          {t("kicker")} · SCENE 02
        </p>
        <div className="mt-4 grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h2
              data-gsap="split"
              className="max-w-[16ch] text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif]"
            >
              {t("heading")}
            </h2>
            <p className="mt-5 max-w-[62ch] text-xl leading-snug font-medium tracking-tight text-balance">
              {profile.bio}
            </p>
            {profile.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                data-gsap="reveal"
                className="mt-4 max-w-[66ch] text-body leading-relaxed text-pretty text-ink/80"
              >
                {paragraph}
              </p>
            ))}

            {/* BoardUI stat cards, real numbers only */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  data-gsap="reveal"
                  className="rounded-3xl border border-line bg-white p-5 shadow-subtle transition-transform duration-300 motion-safe:hover:-translate-y-1"
                >
                  <HugeiconsIcon icon={stat.icon} size={20} strokeWidth={1.7} aria-hidden="true" className="text-ink/70" />
                  <p
                    className="tabular mt-3 text-3xl font-extrabold tracking-tight"
                    {...(stat.count !== null
                      ? { "data-gsap-count": stat.count }
                      : {})}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-meta font-semibold">{stat.label}</p>
                  <p className="mt-0.5 text-caption text-muted">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {/* Museum label photo card */}
            <div data-gsap="reveal" className="overflow-hidden rounded-3xl border border-line bg-white shadow-subtle">
              <div className="flex items-center gap-5 p-5 sm:p-6">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.name}
                  width={460}
                  height={460}
                  loading="eager"
                  className="size-24 shrink-0 rotate-[-2deg] rounded-2xl border border-line object-cover shadow-lift sm:size-32"
                />
                <div className="min-w-0">
                  <p className="text-2xl leading-tight font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif]">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-meta text-secondary italic [font-family:Georgia,'Times_New_Roman',serif]">
                    {profile.role}
                  </p>
                  <p className="mt-2 font-mono text-micro tracking-widest text-muted uppercase">
                    {profile.location}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-4 sm:px-6">
                <span className="rounded-2xl bg-surface-dark px-2 py-1.5">
                <SocialLinks
                  labels={socialLabels}
                  hrefs={{
                    github: profile.contact.github,
                    linkedin: profile.contact.linkedin,
                    email: `mailto:${profile.contact.email}`,
                  }}
                />
                </span>
                <span className="rounded-full bg-primary px-3 py-1.5 font-mono text-micro font-semibold text-ink">
                  {profile.availability}
                </span>
              </div>
            </div>

            {/* OrbUI / Bencho agent card */}
            <div
              data-gsap="reveal"
              className="relative overflow-hidden rounded-3xl bg-surface-dark p-5 text-white shadow-2xl sm:p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-primary/25 blur-3xl"
              />
              <div className="relative flex items-center gap-5">
                {/* Agent orb */}
                <div aria-hidden="true" data-gsap="orb" className="relative grid size-24 shrink-0 place-items-center">
                  <span className="absolute inset-0 rounded-full border border-primary/40 motion-safe:animate-ping [animation-duration:2.8s]" />
                  <span className="absolute inset-2 rounded-full border border-white/20" />
                  <span className="size-14 rounded-full bg-[radial-gradient(circle_at_32%_30%,#bff3ff,#00d4ff_45%,#0b3b4a_100%)] shadow-[0_0_36px_#00d4ff66]" />
                  <span className="absolute size-2 rounded-full bg-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{t("agentTitle")}</h3>
                  <p className="mt-1 max-w-[34ch] text-meta leading-relaxed text-white/70">
                    {t("agentSub")}
                  </p>
                </div>
              </div>
              <ul className="relative mt-5 divide-y divide-white/10 border-t border-white/10">
                {agents.map((agent) => (
                  <li key={agent.slug}>
                    <Link
                      prefetch={false}
                      href={`/projects/${agent.slug}`}
                      className="group flex items-center gap-4 py-3.5"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 transition-colors group-hover:bg-primary group-hover:text-ink">
                        <HugeiconsIcon icon={agent.icon} size={19} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">
                          <ScrambleText text={agent.name} />
                        </span>
                        <span className="block truncate text-meta text-white/60">{agent.desc}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 font-mono text-micro text-white/60">
                        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {agent.status}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
