import type { Variants } from "motion/react";
import type { ReactNode } from "react";
import { Motion } from "@/shared/components/animation/Motion";

// FooterSection: animates a single footer column with a reveal variant.
type FooterSectionProps = {
  title: string;
  children: ReactNode;
  variants: Variants;
};

export function FooterSection({ title, children, variants }: FooterSectionProps) {
  return (
    <Motion as="div" variants={variants}>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      {children}
    </Motion>
  );
}
