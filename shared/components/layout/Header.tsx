import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  return (
    <Motion
      as="h2"
      variants={fadeInUp}
      className="text-4xl font-bold mb-8 text-center"
    >
      {title}
    </Motion>
  );
}
