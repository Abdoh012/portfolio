import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";

export function HeroHeading({ text }: { text: string }) {
  return (
    <Motion
      as="h1"
      variants={fadeInUp}
      inherit
      className="text-primary-gradient text-3xl md:text-5xl font-bold text-center"
    >
      {text}
    </Motion>
  );
}
