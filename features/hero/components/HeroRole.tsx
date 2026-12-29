import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";

export function HeroRole({ text }: { text: string }) {
  return (
    <Motion
      as="div"
      variants={fadeInUp}
      inherit
      className="text-xl text-gray-600 text-center my-5"
    >
      {text}
    </Motion>
  );
}
