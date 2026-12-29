import { PROJECT_ACTIONS } from "@/features/projects/constants";
import type { ProjectLinks as ProjectLinksType } from "@/features/projects/types";
import { ProjectLinkButton } from "@/features/projects/components/ProjectLinkButton";

export function BtnsContainer(links: ProjectLinksType) {
  return (
    <div className="flex gap-2">
      {PROJECT_ACTIONS.map((action) => (
        <ProjectLinkButton
          key={action.title}
          action={action}
          link={links[action.type]}
        />
      ))}
    </div>
  );
}
