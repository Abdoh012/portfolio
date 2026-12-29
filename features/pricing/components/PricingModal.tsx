"use client";

import { AnimatePresence } from "motion/react";
import { usePricing } from "@/features/pricing/providers/PricingProvider";
import { ModalDialog } from "@/features/pricing/components/ModalDialog";

export function PricingModal() {
  const { isOpen } = usePricing();

  return <AnimatePresence>{isOpen && <ModalDialog />}</AnimatePresence>;
}
