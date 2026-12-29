import type { ReactNode } from "react";
import { Header } from "@/shared/components/layout/Header";

type SectionProps = {
  id: string;
  headerTitle: string;
  classes?: string;
  containerWd: string;
  children: ReactNode;
};

export function Section({
  id,
  headerTitle,
  classes = "",
  containerWd,
  children,
}: SectionProps) {
  return (
    <section id={id} className={`${classes} py-20 px-4 center overflow-hidden`}>
      <div className={`container ${containerWd}`}>
        <Header title={headerTitle} />
        {children}
      </div>
    </section>
  );
}
