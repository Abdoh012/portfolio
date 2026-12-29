import { MainBtn } from "@/shared/components/ui/MainBtn";
import { Icon } from "@/shared/components/ui/Icon";
import { PROJECT_ACTION_SHARED_CLASSES } from "@/features/projects/constants";
import type { ProjectAction } from "@/features/projects/types";

type ProjectLinkButtonProps = {
  action: ProjectAction;
  link: string;
};

export function ProjectLinkButton({ action, link }: ProjectLinkButtonProps) {
  return (
    <MainBtn
      link={link}
      classes={`${action.classes} ${PROJECT_ACTION_SHARED_CLASSES}`}
    >
      <Icon icon={action.icon} />
      <span>{action.title}</span>
    </MainBtn>
  );
}
