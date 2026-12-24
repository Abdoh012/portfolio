"use client";

import { useNav } from "@/shared/providers/NavProvider";
import type { NavLink } from "@/shared/types/navigation";

export function QuickLinkItem({ title, link }: NavLink) {
  const { setActivePage } = useNav();

  return (
    <li>
      <a
        onClick={() => setActivePage(link)}
        href={`#${link}`}
        className="inline-block origin-center hover:scale-110 transition hover:text-white mb-2 text-gray-400 capitalize cursor-pointer duration-300"
      >
        {title}
      </a>
    </li>
  );
}
