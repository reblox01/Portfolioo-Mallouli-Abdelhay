import type { PublicSkillGroup } from "@/lib/content-db";
import { SkillRow } from "./Bento/CoreStackCard";

export function Skills({ groups }: { groups: PublicSkillGroup[] }) {
  return (
    <div className="divide-y divide-line-strong border-b border-line-strong">
      {groups.map((group) => <SkillRow key={group.id} group={group} />)}
    </div>
  );
}
