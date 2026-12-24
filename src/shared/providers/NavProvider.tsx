"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { NavContextValue } from "@/shared/types/navigation";

const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [activePage, setActivePage] = useState<string | null>(null);

  return (
    <NavContext value={{ activePage, setActivePage }}>
      {children}
    </NavContext>
  );
}

export function useNav() {
  const context = useContext(NavContext);

  if (!context) {
    throw new Error("useNav must be used within NavProvider");
  }

  return context;
}
