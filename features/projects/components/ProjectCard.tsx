import Image from "next/image";
import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";
import type { Project } from "@/features/projects/types";
import { BtnsContainer } from "@/features/projects/components/BtnsContainer";
import { ToolTag } from "@/features/projects/components/ToolTag";

export function ProjectCard({
  title,
  description,
  tools,
  image,
  live,
  code,
}: Project) {
  const links = { live, code };

  return (
    <Motion
      as="div"
      variants={fadeInUp}
      inherit
      className="flex flex-col gap-6 rounded-xl border overflow-hidden hover:shadow-2xl border-[#0000001a] duration-300 h-full hover:translate-y-[-10px]"
    >
      <div
        id="top"
        className="relative h-80 overflow-hidden bg-[#f5f5ff] flex items-center justify-center"
      >
        <Image
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="hover:scale-105 duration-300"
          src={image.url}
          alt={image.alt}
        />
      </div>

      <div id="bottom" className="p-6 gap-1.5 flex flex-col">
        <h4 className="font-semibold">{title}</h4>

        <p className="muted-text mb-5 min-h-[120px] md:min-h-[100px]">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4 min-h-[50px] md:min-h-[60px]">
          {tools.map((tool) => (
            <ToolTag key={tool} label={tool} />
          ))}
        </div>

        <BtnsContainer {...links} />
      </div>
    </Motion>
  );
}
