import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { PRICING_PLANS } from "@/features/pricing/constants";
import { PricingCard } from "@/features/pricing/components/PricingCard";

export function PricingCards() {
  return (
    <StaggerGroup as="div" className="grid md:grid-cols-3 gap-8">
      {PRICING_PLANS.map((plan) => (
        <PricingCard key={plan.title} {...plan} />
      ))}
    </StaggerGroup>
  );
}
