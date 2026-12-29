import { Content } from "@/shared/components/layout/Content";
import { Section } from "@/shared/components/layout/Section";
import { TESTIMONIALS_SECTION } from "@/features/testimonials/constants";
import { TestimonialsList } from "@/features/testimonials/components/TestimonialsList";

// TestimonialsContainer: composes the What People Say section.
export function TestimonialsContainer() {
  return (
    <Section
      headerTitle={TESTIMONIALS_SECTION.headerTitle}
      id={TESTIMONIALS_SECTION.id}
      classes={TESTIMONIALS_SECTION.classes}
      containerWd={TESTIMONIALS_SECTION.containerWd}
    >
      <Content description={TESTIMONIALS_SECTION.description}>
        <TestimonialsList />
      </Content>
    </Section>
  );
}
