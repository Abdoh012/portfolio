"use client";

import { AnimatePresence } from "motion/react";
import { usePricing } from "../providers/PricingProvider";
import { ModalDialog } from "./ModalDialog";

export function PricingModal() {
  const { isOpen } = usePricing();

  return <AnimatePresence>{isOpen && <ModalDialog />}</AnimatePresence>;
}
