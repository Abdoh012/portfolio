import { Motion } from "@/shared/components/animation/Motion";
import { scaleIn } from "@/shared/components/animation/variants";
import { Icon } from "@/shared/components/ui/Icon";
import type { Skill } from "@/features/skills/types";

export function SkillCard({ title, icon, iconColor, description }: Skill) {
  return (
    <Motion
      as="li"
      variants={scaleIn}
      inherit
      className="flex flex-col bg-white justify-center gap-6 border-[#0000001a] rounded-xl border hover:shadow-xl h-60 p-6 hover:rotate-[2deg] sm:hover:scale-[103%] hover:scale-105 duration-300 "
    >
      <div>
        <Icon className={`${iconColor} text-3xl`} icon={icon} />
      </div>
      <h4 className="font-medium">{title}</h4>
      <div className="muted-text">{description}</div>
    </Motion>
  );
}
