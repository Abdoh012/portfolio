import { Motion } from "@/shared/components/animation/Motion";
import { fadeInLeft } from "@/shared/components/animation/variants";
import { Icon } from "@/shared/components/ui/Icon";

export function BenefitItem({ benefit }: { benefit: string }) {
  return (
    <Motion
      as="li"
      variants={fadeInLeft}
      inherit
      className="flex items-center gap-3"
    >
      <Icon className="text-green-600" icon="fa-solid fa-check" />
      <span>{benefit}</span>
    </Motion>
  );
}
