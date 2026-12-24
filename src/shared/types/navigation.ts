import type { Dispatch, SetStateAction } from "react";

export type NavLink = {
  title: string;
  link: string;
};

export type NavContextValue = {
  activePage: string | null;
  setActivePage: Dispatch<SetStateAction<string | null>>;
};
