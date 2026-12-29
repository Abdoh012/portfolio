"use client";

import { NAV_LINKS } from "@/config/navigation";
import { Motion } from "@/shared/components/animation/Motion";
import { mobileMenuVariants } from "@/shared/components/animation/variants";
import { WHATSAPP_URL } from "@/shared/constants/contact";
import { MainBtn } from "@/shared/components/ui/MainBtn";
import { MobileNavItem } from "@/shared/components/navigation/MobileNavItem";

export function MobileNavBar() {
  return (
    <Motion
      as="ul"
      mode="presence"
      variants={mobileMenuVariants}
      className="absolute p-5 overflow-hidden md:hidden top-full left-0 w-full backdrop-blur-md muted-text shadow"
    >
      {NAV_LINKS.map((btn) => (
        <MobileNavItem key={btn.title} {...btn} />
      ))}

      <MainBtn link={WHATSAPP_URL} classes="w-full bg-black text-white md:w-auto">
        hire me
      </MainBtn>
    </Motion>
  );
}
