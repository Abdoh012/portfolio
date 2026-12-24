import { fadeInLeft } from "@/shared/components/animation/variants";
import { SectionTitle } from "@/shared/components/layout/SectionTitle";
import { ABOUT_PARAGRAPHS } from "../constants";
import { CoreSkills } from "./CoreSkills";
import { Paragraph } from "./Paragraph";

export function AboutContent() {
  return (
    <div className="flex flex-col gap-3 md:flex md:justify-between md:flex-row md:gap-10">
      <SectionTitle variants={fadeInLeft}>
        {ABOUT_PARAGRAPHS.map((paragraph) => (
          <Paragraph key={paragraph}>{paragraph}</Paragraph>
        ))}
      </SectionTitle>

      <CoreSkills />
    </div>
  );
}
