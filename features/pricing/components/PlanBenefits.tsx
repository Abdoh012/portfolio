import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { BenefitItem } from "@/features/pricing/components/BenefitItem";

type PlanBenefitsProps = {
  benefits: string[];
};

export function PlanBenefits({ benefits }: PlanBenefitsProps) {
  return (
    <StaggerGroup as="ul" className="space-y-3 mb-6 flex-1 mt-3">
      {benefits.map((benefit) => (
        <BenefitItem key={benefit} benefit={benefit} />
      ))}
    </StaggerGroup>
  );
}
