"use client";

import { getNavItemClassName } from "@/shared/utils/navigation";
import { useNav } from "@/shared/providers/NavProvider";
import type { NavLink } from "@/shared/types/navigation";

export function NavBtn({ title, link }: NavLink) {
  const { activePage, setActivePage } = useNav();

  return (
    <li className={getNavItemClassName(activePage === link)}>
      <a href={`#${link}`} onClick={() => setActivePage(link)}>
        {title}
      </a>
    </li>
  );
}
