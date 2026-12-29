import { fadeInLeft } from "@/shared/components/animation/variants";
import { SectionTitle } from "@/shared/components/layout/SectionTitle";
import { ABOUT_PARAGRAPHS } from "@/features/about/constants";
import { CoreSkills } from "@/features/about/components/CoreSkills";
import { Paragraph } from "@/features/about/components/Paragraph";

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
