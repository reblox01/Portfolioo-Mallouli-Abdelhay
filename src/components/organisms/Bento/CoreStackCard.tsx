import { getTranslations } from "next-intl/server";
import { Sparkles } from "lucide-react";
import { Technology } from "@/components/atoms/Technology";
import { SKILLS } from "@/data/skills";
import type { PublicSkillGroup } from "@/lib/content-db";

export async function SkillRow({ group }: { group: PublicSkillGroup }) {
  const t = await getTranslations("skills");
  const known = ["security", "ai", "backend", "frontend", "practice"];
  const heading = known.includes(group.id) ? t(group.id as never) : group.id;
  return (
    <div className="grid items-center gap-3 py-5 md:grid-cols-[23%_1fr] md:gap-5">
      <h3 className="text-base font-semibold tracking-tight sm:text-lg">{heading}</h3>
      <ul className="grid grid-cols-2 items-center gap-x-3 gap-y-3 text-meta leading-6 min-[480px]:grid-cols-3 lg:flex lg:flex-wrap lg:gap-x-7">
        {group.items.map((item) => {
          const skill = SKILLS[item.key as keyof typeof SKILLS] ?? {
            label: item.label, Icon: Sparkles, brand: "#087f8c",
          };
          return (
            <li key={item.key} className="flex">
              <Technology label={item.label} tech={skill} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
