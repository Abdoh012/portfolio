import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { PROJECTS } from "@/features/projects/constants";
import { ProjectCard } from "@/features/projects/components/ProjectCard";

export function ProjectsList() {
  return (
    <StaggerGroup as="div" className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {PROJECTS.map((project) => (
        <ProjectCard key={`${project.id}-${project.title}`} {...project} />
      ))}
    </StaggerGroup>
  );
}
