import type { Variants } from "motion/react";
import type { ReactNode } from "react";
import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";

type SectionTitleProps = {
  children: ReactNode;
  className?: string;
  variants?: Variants;
};

export function SectionTitle({
  children,
  className = "",
  variants = fadeInUp,
}: SectionTitleProps) {
  return (
    <Motion as="div" variants={variants} className={`${className} muted-text`}>
      {children}
    </Motion>
  );
}
