import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { TESTIMONIALS } from "@/features/testimonials/constants";
import { TestimonialCard } from "@/features/testimonials/components/TestimonialCard";

export function TestimonialsList() {
  return (
    <StaggerGroup as="ul" className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {TESTIMONIALS.map((testimonial) => (
        <TestimonialCard
          key={testimonial.id ?? testimonial.name}
          {...testimonial}
        />
      ))}
    </StaggerGroup>
  );
}
