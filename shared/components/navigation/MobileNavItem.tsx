"use client";

import { Motion } from "@/shared/components/animation/Motion";
import { mobileMenuItemVariants } from "@/shared/components/animation/variants";
import { useNav } from "@/shared/providers/NavProvider";
import type { NavLink } from "@/shared/types/navigation";
import { getNavItemClassName } from "@/shared/utils/navigation";

export function MobileNavItem({ title, link }: NavLink) {
  const { activePage, setActivePage } = useNav();

  return (
    <Motion
      as="li"
      variants={mobileMenuItemVariants}
      inherit
      className={getNavItemClassName(activePage === link)}
    >
      <a href={`#${link}`} onClick={() => setActivePage(link)}>
        {title}
      </a>
    </Motion>
  );
}
