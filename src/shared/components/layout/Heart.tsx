"use client";

import { motion } from "motion/react";
import { Icon } from "@/shared/components/ui/Icon";

export function Heart() {
  // Raw motion.span is intentional: a repeating heartbeat loop cannot be expressed
  // through the shared hidden/visible reveal variants.
  return (
    <motion.span
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="text-red-500"
    >
      <Icon icon="fa-solid fa-heart" />
    </motion.span>
  );
}
