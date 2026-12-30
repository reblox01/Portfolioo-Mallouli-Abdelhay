import { getTranslations } from "next-intl/server";
import { HugeiconsIcon } from "@hugeicons/react";
import { Globe02Icon } from "@hugeicons/core-free-icons";
import type { SpokenLanguage } from "@/data/career";

/** Languages as BoardUI tiles instead of a collapsed details row. */
export async function LanguagesCard({ languages }: { languages: SpokenLanguage[] }) {
  const t = await getTranslations("evidence");
  const career = await getTranslations("career");

  return (
    <div className="border-t border-line-strong py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="flex items-center gap-2 text-base font-semibold tracking-tight sm:text-lg">
          <HugeiconsIcon icon={Globe02Icon} size={19} strokeWidth={1.7} aria-hidden="true" />
          {t("languages")}
        </h3>
        <p className="text-meta text-muted">{t("languagesSub")}</p>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {languages.map(({ id }) => (
          <li
            key={id}
            data-gsap="reveal"
            className="rounded-2xl border border-line bg-[#f7f5f0] p-4 transition-transform duration-300 motion-safe:hover:-translate-y-1"
          >
            <p className="text-xl font-medium tracking-tight [font-family:Georgia,'Times_New_Roman',serif]">
              {career(`languages.${id}.name`)}
            </p>
            <p className="mt-1 font-mono text-micro tracking-widest text-muted uppercase">
              {career(`languages.${id}.level`)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
