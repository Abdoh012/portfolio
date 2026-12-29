import { AboutContainer } from "@/features/about";
import { ContactContainer } from "@/features/contact";
import { HeroContainer } from "@/features/hero";
import { PricingContainer } from "@/features/pricing";
import { ProjectsContainer } from "@/features/projects";
import { SkillsContainer } from "@/features/skills";
import { TestimonialsContainer } from "@/features/testimonials";

export default function HomePage() {
  return (
    <>
      <HeroContainer />
      <AboutContainer />
      <SkillsContainer />
      <ProjectsContainer />
      <TestimonialsContainer />
      <PricingContainer />
      <ContactContainer />
    </>
  );
}
