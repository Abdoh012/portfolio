import { Motion } from "@/shared/components/animation/Motion";
import { scaleIn } from "@/shared/components/animation/variants";
import { HERO_BUTTONS, HERO_SHARED_CTA_CLASSES } from "@/features/hero/constants";
import { CTAButton } from "@/features/hero/components/CTAButton";

export function CTAButtons() {
  return (
    <Motion
      as="div"
      variants={scaleIn}
      inherit
      className="center gap-5 my-5"
    >
      {HERO_BUTTONS.map((btn) => (
        <CTAButton
          key={btn.title}
          title={btn.title}
          link={btn.link}
          icon={btn.icon}
          className={`${btn.classes} ${HERO_SHARED_CTA_CLASSES}`}
        />
      ))}
    </Motion>
  );
}
