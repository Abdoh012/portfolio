import { Content } from "@/shared/components/layout/Content";
import { Section } from "@/shared/components/layout/Section";
import { PROJECTS_SECTION } from "@/features/projects/constants";
import { ProjectsList } from "@/features/projects/components/ProjectsList";

// ProjectsContainer: composes the Featured Projects section.
export function ProjectsContainer() {
  return (
    <Section
      headerTitle={PROJECTS_SECTION.headerTitle}
      id={PROJECTS_SECTION.id}
      containerWd={PROJECTS_SECTION.containerWd}
    >
      <Content description={PROJECTS_SECTION.description}>
        <ProjectsList />
      </Content>
    </Section>
  );
}
