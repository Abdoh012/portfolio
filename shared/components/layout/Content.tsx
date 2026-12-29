import type { ReactNode } from "react";
import { SectionTitle } from "@/shared/components/layout/SectionTitle";

type ContentProps = {
  description: string;
  children: ReactNode;
};

export function Content({ description, children }: ContentProps) {
  return (
    <>
      <SectionTitle className="text-center mb-12 max-w-2xl mx-auto">
        {description}
      </SectionTitle>
      {children}
    </>
  );
}
