import { Icon } from "@/shared/components/ui/Icon";
import type { SocialLink } from "@/shared/types/social";

type SocialLinkItemProps = SocialLink & {
  iconStyle?: string;
};

export function SocialLinkItem({ icon, link, iconStyle }: SocialLinkItemProps) {
  const isExternalLink = link.startsWith("http") || link.startsWith("mailto");

  return (
    <li
      className={`hover:rotate-9 hover:scale-120 cursor-pointer duration-300 ${iconStyle || ""}`}
    >
      <a
        href={link}
        target={isExternalLink ? "_blank" : "_self"}
        rel={isExternalLink ? "noopener noreferrer" : undefined}
      >
        <Icon icon={icon} />
      </a>
    </li>
  );
}
