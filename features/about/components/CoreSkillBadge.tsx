import { Motion } from "@/shared/components/animation/Motion";
import { scaleIn } from "@/shared/components/animation/variants";

export function CoreSkillBadge({ title }: { title: string }) {
  return (
    <Motion
      as="li"
      variants={scaleIn}
      className="w-fit hover:scale-110 duration-300 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg cursor-default"
    >
      {title}
    </Motion>
  );
}
