import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { PRICING_PLANS } from "../constants";
import { PricingCard } from "./PricingCard";

export function PricingCards() {
  return (
    <StaggerGroup as="div" className="grid md:grid-cols-3 gap-8">
      {PRICING_PLANS.map((plan) => (
        <PricingCard key={plan.title} {...plan} />
      ))}
    </StaggerGroup>
  );
}
