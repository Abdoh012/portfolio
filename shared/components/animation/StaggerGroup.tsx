"use client";

import { motion } from "motion/react";
import type { Variants } from "motion/react";
import type { ReactNode } from "react";
import { containerVariants } from "@/shared/components/animation/variants";

type StaggerGroupTag = "div" | "ul" | "section";

type StaggerGroupProps = {
  as?: StaggerGroupTag;
  variants?: Variants;
  className?: string;
  children: ReactNode;
};

export function StaggerGroup({
  as = "div",
  variants = containerVariants,
  className,
  children,
}: StaggerGroupProps) {
  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </Component>
  );
}
