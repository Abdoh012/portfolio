import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { SKILLS } from "../constants";
import { SkillCard } from "./SkillCard";

export function SkillsList() {
  return (
    <StaggerGroup as="ul" className="flex flex-col gap-6 md:grid-cols-2 md:grid">
      {SKILLS.map((skill) => (
        <SkillCard key={skill.title} {...skill} />
      ))}
    </StaggerGroup>
  );
}
