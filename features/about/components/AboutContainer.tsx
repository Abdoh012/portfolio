import { Section } from "@/shared/components/layout/Section";
import { ABOUT_SECTION } from "@/features/about/constants";
import { AboutContent } from "@/features/about/components/AboutContent";

export function AboutContainer() {
  return (
    <Section
      headerTitle={ABOUT_SECTION.headerTitle}
      id={ABOUT_SECTION.id}
      classes={ABOUT_SECTION.classes}
      containerWd={ABOUT_SECTION.containerWd}
    >
      <AboutContent />
    </Section>
  );
}
