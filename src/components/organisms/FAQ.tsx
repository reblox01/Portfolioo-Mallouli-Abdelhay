import { getTranslations } from "next-intl/server";
import { HugeiconsIcon } from "@hugeicons/react";
import { HelpCircleIcon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { Container, Section } from "@/components/atoms/Container";
import { ScrambleText } from "@/components/atoms/ScrambleText";

/**
 * FAQ as numbered museum rows: Component Gallery editorial labels,
 * Hover.dev scramble on the question, Hugeicons plus that rotates
 * open. Native details keeps it working without JS.
 */
export async function FAQ() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as Array<{ question: string; answer: string }>;

  return (
    <Section id="faq" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <Container className="relative grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <p className="flex items-center gap-2 font-mono text-micro tracking-[0.25em] text-muted uppercase">
            <HugeiconsIcon icon={HelpCircleIcon} size={15} strokeWidth={1.8} aria-hidden="true" />
            {t("kicker")} · SCENE 05
          </p>
          <h2
            data-gsap="split"
            className="mt-3 max-w-[14ch] text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif]"
          >
            {t("title")}
          </h2>
          <p className="mt-4 max-w-sm text-body leading-relaxed text-secondary italic [font-family:Georgia,'Times_New_Roman',serif]">
            {t("sub")}
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-subtle">
          {items.map(({ question, answer }, index) => (
            <details
              key={question}
              data-gsap="reveal"
              className="group border-b border-line last:border-b-0"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 text-body font-semibold tracking-tight transition-colors hover:bg-[#f7f5f0] sm:px-7 sm:text-base [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-micro tracking-widest text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <ScrambleText text={question} />
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-300 group-open:rotate-45 group-open:bg-primary">
                  <HugeiconsIcon icon={PlusSignIcon} size={17} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-prose px-5 pb-6 pl-[3.75rem] text-pretty text-body text-ink/80 sm:px-7 sm:pl-[4.25rem]">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
