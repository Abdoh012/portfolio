import { Fragment } from "react";
import { Motion } from "@/shared/components/animation/Motion";
import { fadeInUp } from "@/shared/components/animation/variants";

export function HeroDescription({ lines }: { lines: readonly string[] }) {
  return (
    <Motion
      as="div"
      variants={fadeInUp}
      inherit
      className="text-center muted-text text-lg my-5"
    >
      {lines.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </Motion>
  );
}
