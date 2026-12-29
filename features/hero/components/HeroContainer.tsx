import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { SocialLinks } from "@/shared/components/social-links/SocialLinks";
import { HERO_CONTENT } from "@/features/hero/constants";
import { CTAButtons } from "@/features/hero/components/CTAButtons";
import { HeroDescription } from "@/features/hero/components/HeroDescription";
import { HeroHeading } from "@/features/hero/components/HeroHeading";
import { HeroRole } from "@/features/hero/components/HeroRole";

// HeroContainer: composes the hero section and staggers its content blocks.
export function HeroContainer() {
  return (
    <section id="hero" className="min-h-screen center bg-white">
      <StaggerGroup className="container px-5">
        <HeroHeading text={HERO_CONTENT.heading} />

        <HeroRole text={HERO_CONTENT.role} />

        <HeroDescription lines={HERO_CONTENT.descriptionLines} />

        <CTAButtons />

        <SocialLinks
          classes="center"
          iconStyle="text-gray-600 hover:text-gray-900"
          inherit
        />
      </StaggerGroup>
    </section>
  );
}
