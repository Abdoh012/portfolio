"use client";

import { Input } from "@/shared/components/forms/Input";
import { usePricing } from "@/features/pricing/providers/PricingProvider";
import type { PricingInputField } from "@/features/pricing/types";

export function PricingInput(input: PricingInputField) {
  const { activeCard } = usePricing();

  return (
    <div className="mb-5">
      <label
        htmlFor={input.id}
        className="flex items-center gap-2 text-sm leading-none font-medium mb-1.5"
      >
        {input.label} <span>*</span>
      </label>

      {input.name === "details" ? (
        <textarea
          name={input.name}
          id={input.id}
          placeholder={input.placeholder}
          className="placeholder:muted-text resize-none font-semibold focus:outline-none focus:ring-2 focus:ring-[#a1a1a1] bg-[#f3f3f5] rounded-md duration-300 border-0 border-input flex h-20 w-full min-w-0 px-3 py-1 outline-none disabled:pointer-events-none disabled:opacity-50 md:text-sm"
        />
      ) : (
        <Input
          value={input.name === "plan" ? activeCard ?? "" : ""}
          type={input.type}
          id={input.id}
          name={input.name}
          placeholder={input.placeholder}
        />
      )}
    </div>
  );
}
