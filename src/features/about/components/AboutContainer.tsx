import { Section } from "@/shared/components/layout/Section";
import { ABOUT_SECTION } from "../constants";
import { AboutContent } from "./AboutContent";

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
