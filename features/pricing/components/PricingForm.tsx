"use client";

import { PRICING_INPUTS } from "@/features/pricing/constants";
import { usePricing } from "@/features/pricing/providers/PricingProvider";
import { ModalBtn } from "@/features/pricing/components/ModalBtn";
import { PricingInput } from "@/features/pricing/components/PricingInput";

export function PricingForm() {
  const { handleShowModal, handleSendReq, isSubmitting } = usePricing();

  return (
    <form onSubmit={handleSendReq}>
      {PRICING_INPUTS.map((input) => (
        <PricingInput key={input.id} {...input} />
      ))}

      <div className="flex  gap-3">
        <ModalBtn
          classes="bg-white text-black primary-border hover:bg-[#e9ebef]"
          handleClick={handleShowModal}
          title="Cancel"
        />

        <ModalBtn
          type="submit"
          classes="from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-0 hover:bg-primary/90 hover:bg-primary/90 bg-gradient-to-r text-white"
          title={isSubmitting ? "Sending..." : "Submit Request"}
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
}
