import { getTranslations } from "next-intl/server";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Certificate01Icon,
} from "@hugeicons/core-free-icons";
import { Container, Section } from "@/components/atoms/Container";
import { CertificationsButton } from "@/components/molecules/CertificationsButton";
import { getPublicCertifications } from "@/lib/content-db";
import { cn } from "@/lib/utils";

/**
 * Certificate wall. Component Gallery museum labels on BoardUI cards,
 * real DB/static certifications only, verify link only when a real
 * href exists. Sits after techstack, before FAQ.
 */
export async function Certificates() {
  const t = await getTranslations("certifications");
  const certifications = await getPublicCertifications();

  return (
    <Section id="certificates" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.1]" />
      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-mono text-micro tracking-[0.25em] text-muted uppercase">
              <HugeiconsIcon icon={Certificate01Icon} size={15} strokeWidth={1.8} aria-hidden="true" />
              {t("kicker")} · SCENE 05
            </p>
            <h2
              data-gsap="split"
              className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif]"
            >
              {t("heading")}
            </h2>
            <p className="mt-4 max-w-xl text-body leading-relaxed text-secondary italic [font-family:Georgia,'Times_New_Roman',serif]">
              {t("sub")}
            </p>
          </div>
          {certifications.length > 0 && (
            <CertificationsButton certifications={certifications} variant="compact" />
          )}
        </div>

        {certifications.length === 0 ? (
          <p className="mt-10 rounded-3xl border border-dashed border-line-strong bg-card p-8 text-center text-muted">
            {t("empty")}
          </p>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {certifications.map((cert, index) => {
              const body = (
                <>
                  <span className="flex items-start justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-full border-2 border-dashed border-primary bg-primary/15 text-ink">
                      <HugeiconsIcon icon={Certificate01Icon} size={22} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-micro tracking-widest text-muted">
                      CERT {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="mt-6 block text-[1.45rem] leading-tight font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif]">
                    {cert.title}
                  </span>
                  <span className="mt-2 block text-meta text-secondary italic [font-family:Georgia,'Times_New_Roman',serif]">
                    {cert.issuer}
                  </span>
                  <span className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="font-mono text-micro tracking-widest text-muted uppercase">
                      {t("issued")} · {cert.date}
                    </span>
                    {cert.href && (
                      <span className="inline-flex items-center gap-1 text-meta font-semibold">
                        {t("verify")}
                        <HugeiconsIcon icon={ArrowUpRight01Icon} size={15} strokeWidth={2} aria-hidden="true" />
                      </span>
                    )}
                  </span>
                </>
              );
              const className = cn(
                "holo-card block rounded-3xl border border-line bg-card p-6 text-ink shadow-subtle transition-all duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0 hover:shadow-lift",
                index % 2 === 0 ? "motion-safe:rotate-[-0.7deg]" : "motion-safe:rotate-[0.7deg] xl:mt-6",
              );
              return cert.href ? (
                <a
                  key={`${cert.title}-${cert.issuer}`}
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-gsap="reveal"
                  className={className}
                >
                  {body}
                </a>
              ) : (
                <article
                  key={`${cert.title}-${cert.issuer}`}
                  data-gsap="reveal"
                  className={className}
                >
                  {body}
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}
