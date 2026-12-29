"use client";

import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";
import { usePricing } from "@/features/pricing/providers/PricingProvider";
import type { PricingPlan } from "@/features/pricing/types";
import { PlanBenefits } from "@/features/pricing/components/PlanBenefits";
import { PopularBadge } from "@/features/pricing/components/PopularBadge";
import { Price } from "@/features/pricing/components/Price";
import { PricingButton } from "@/features/pricing/components/PricingButton";

export function PricingCard(plan: PricingPlan) {
  const { title, border, titleColor, price, description, benefits } = plan;
  const { activeCard, handleSetActiveCard } = usePricing();

  const isActive = title === activeCard;
  const isPro = title === "Professional";
  const isCustom = price === "Custom";

  return (
    <Motion
      as="div"
      variants={fadeInUp}
      inherit
      className={`${isActive ? border : "border-[#0000001a]"} relative flex flex-col p-6 bg-white rounded-xl border-2  hover:translate-y-[-10px]  hover:shadow-2xl duration-300`}
      onClick={() => handleSetActiveCard(title)}
    >
      {isPro && <PopularBadge />}

      <div
        className={`${titleColor} inline-block bg-clip-text text-transparent mb-2 font-semibold`}
      >
        <h2 className="text-2xl">{title}</h2>
      </div>

      <Price price={price} isCustom={isCustom} />

      <div className="muted-text">{description}</div>

      <div className="flex flex-col flex-1">
        <PlanBenefits benefits={benefits} />

        <div className="text-center">
          <PricingButton card={plan} isActive={isActive} isCustom={isCustom} />
        </div>
      </div>
    </Motion>
  );
}
