import { Content } from "@/shared/components/layout/Content";
import { Section } from "@/shared/components/layout/Section";
import { SKILLS_SECTION } from "@/features/skills/constants";
import { SkillsList } from "@/features/skills/components/SkillsList";

// SkillsContainer: composes the Skills & Expertise section.
export function SkillsContainer() {
  return (
    <Section
      headerTitle={SKILLS_SECTION.headerTitle}
      id={SKILLS_SECTION.id}
      containerWd={SKILLS_SECTION.containerWd}
      classes={SKILLS_SECTION.classes}
    >
      <Content description={SKILLS_SECTION.description}>
        <SkillsList />
      </Content>
    </Section>
  );
}
