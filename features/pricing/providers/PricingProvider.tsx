"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { useSendEmail } from "@/shared/hooks/useSendEmail";
import { PRICING_TEMPLATE_ID } from "@/features/pricing/constants";
import type { PricingContextValue } from "@/features/pricing/types";

const PricingContext = createContext<PricingContextValue | null>(null);

// PricingProvider: owns the pricing modal state and the shared email-request hook.
export function PricingProvider({ children }: { children: ReactNode }) {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const { handleSubmit, isSubmitting } = useSendEmail({
    templateId: PRICING_TEMPLATE_ID,
    onSuccess: () => setIsOpen(false),
  });

  function handleSetActiveCard(card: string) {
    setActiveCard(card);
  }

  function handleShowModal() {
    setIsOpen((prev) => !prev);
  }

  const value: PricingContextValue = {
    isOpen,
    handleShowModal,
    activeCard,
    handleSetActiveCard,
    handleSendReq: handleSubmit,
    isSubmitting,
  };

  return (
    <PricingContext.Provider value={value}>
      {children}
    </PricingContext.Provider>
  );
}

export function usePricing() {
  const context = useContext(PricingContext);

  if (!context) {
    throw new Error("usePricing must be used within PricingProvider");
  }

  return context;
}
