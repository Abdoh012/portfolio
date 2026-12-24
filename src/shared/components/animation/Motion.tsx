"use client";

import { motion } from "motion/react";
import type { Variants } from "motion/react";
import type { ReactNode } from "react";

type MotionTag =
  | "div"
  | "section"
  | "h1"
  | "h2"
  | "h3"
  | "p"
  | "span"
  | "ul"
  | "li";

type MotionProps = {
  as?: MotionTag;
  variants: Variants;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  // Inherit the parent StaggerGroup's variant state instead of driving its own reveal.
  inherit?: boolean;
  // Immediate enter/exit variants for AnimatePresence content.
  mode?: "reveal" | "presence";
};

export function Motion({
  as = "div",
  variants,
  className,
  children,
  onClick,
  inherit = false,
  mode = "reveal",
}: MotionProps) {
  const Component = motion[as] as typeof motion.div;

  if (inherit) {
    return (
      <Component variants={variants} className={className} onClick={onClick}>
        {children}
      </Component>
    );
  }

  if (mode === "presence") {
    return (
      <Component
        variants={variants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className={className}
        onClick={onClick}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
      onClick={onClick}
    >
      {children}
    </Component>
  );
}
