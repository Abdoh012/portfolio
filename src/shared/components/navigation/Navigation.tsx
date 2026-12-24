"use client";

import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { Icon } from "@/shared/components/ui/Icon";
import { DesktopNavBar } from "./DesktopNavBar";
import { MobileNavBar } from "./MobileNavBar";

export function Navigation() {
  const [showNav, setShowNav] = useState(false);

  function handleShowNav() {
    setShowNav((prev) => !prev);
  }

  return (
    <>
      <div className="md:hidden cursor-pointer">
        <Icon
          onClick={handleShowNav}
          icon="fa-solid fa-bars"
          className="text-2xl"
        />
      </div>

      {/* Medium and above screens nav btns */}
      <DesktopNavBar />

      {/* Small screens */}
      <AnimatePresence>{showNav && <MobileNavBar />}</AnimatePresence>
    </>
  );
}
