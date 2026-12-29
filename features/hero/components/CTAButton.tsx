import { MainBtn } from "@/shared/components/ui/MainBtn";
import { Icon } from "@/shared/components/ui/Icon";

type CTAButtonProps = {
  title: string;
  link: string;
  icon?: string;
  className: string;
};

export function CTAButton({ title, link, icon, className }: CTAButtonProps) {
  return (
    <MainBtn link={link} classes={className}>
      {icon && <Icon icon={icon} />}
      <span>{title}</span>
    </MainBtn>
  );
}
