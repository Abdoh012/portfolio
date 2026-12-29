"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import "@/shared/lib/font-awesome";

type IconProps = {
  icon: string;
  className?: string;
  onClick?: () => void;
};

export function Icon({ icon, className, onClick }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={icon as IconProp}
      className={className}
      onClick={onClick}
    />
  );
}
