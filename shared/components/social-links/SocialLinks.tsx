import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";
import { SOCIAL_LINKS } from "@/shared/constants/social-links";
import { SocialLinkItem } from "@/shared/components/social-links/SocialLinkItem";

type SocialLinksProps = {
  iconStyle?: string;
  classes?: string;
  inherit?: boolean;
};

export function SocialLinks({ iconStyle, classes, inherit = false }: SocialLinksProps) {
  return (
    <Motion
      as="ul"
      variants={fadeInUp}
      inherit={inherit}
      className={`${classes ? classes : ""} flex gap-3 text-2xl`}
    >
      {SOCIAL_LINKS.map((link) => (
        <SocialLinkItem key={link.id} {...link} iconStyle={iconStyle} />
      ))}
    </Motion>
  );
}
