import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { SocialLinks } from "@/shared/components/social-links/SocialLinks";
import { HERO_CONTENT } from "../constants";
import { CTAButtons } from "./CTAButtons";
import { HeroDescription } from "./HeroDescription";
import { HeroHeading } from "./HeroHeading";
import { HeroRole } from "./HeroRole";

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
