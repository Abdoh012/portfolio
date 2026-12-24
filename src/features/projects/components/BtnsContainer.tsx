import { PROJECT_ACTIONS } from "../constants";
import type { ProjectLinks as ProjectLinksType } from "../types";
import { ProjectLinkButton } from "./ProjectLinkButton";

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
