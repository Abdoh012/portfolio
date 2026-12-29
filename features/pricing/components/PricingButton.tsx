"use client";

import { usePricing } from "@/features/pricing/providers/PricingProvider";
import { CUSTOM_PLAN_CONTACT_URL } from "@/features/pricing/constants";
import type { PricingPlan } from "@/features/pricing/types";

type PricingButtonProps = {
  card: PricingPlan;
  isActive: boolean;
  isCustom: boolean;
};

export function PricingButton({ card, isActive, isCustom }: PricingButtonProps) {
  const styling = `${isActive ? card.buttonStyle + "border-0 text-white" : "border border-[#0000001a]"} w-full inline-block bg-gradient-to-r  outline-none rounded-md text-sm font-medium w-full py-2 cursor-pointer  hover:bg-[#e9ebef] hover:scale-105 duration-300`;

  const { handleShowModal } = usePricing();

  if (isCustom) {
    return (
      <a
        href={CUSTOM_PLAN_CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styling}
      >
        {card.button}
      </a>
    );
  }

  return (
    <button className={styling} onClick={handleShowModal}>
      {card.button}
    </button>
  );
}
