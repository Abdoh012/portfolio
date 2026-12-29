import { Motion } from "@/shared/components/animation/Motion";
import { fadeInRight } from "@/shared/components/animation/variants";
import { ABOUT_CORE_SKILLS, ABOUT_CORE_SKILLS_TITLE } from "@/features/about/constants";
import { CoreSkillBadge } from "@/features/about/components/CoreSkillBadge";

export function CoreSkills() {
  return (
    <Motion as="div" variants={fadeInRight}>
      <h3 className="text-xl font-semibold mb-4">{ABOUT_CORE_SKILLS_TITLE}</h3>
      <ul className="flex flex-wrap gap-3">
        {ABOUT_CORE_SKILLS.map((skill) => (
          <CoreSkillBadge key={skill.title} title={skill.title} />
        ))}
      </ul>
    </Motion>
  );
}
