import type { HeroButton } from "@/features/hero/types";

export const HERO_CONTENT = {
  heading: "Hi, I'm Abdelrahman Mohammed",
  role: "A Frontend React Developer",
  descriptionLines: [
    "I create beautiful, functional, user-centered web pages experiences.",
    "And don't forget about the maintenance service",
  ],
} as const;

const WHITE_BUTTON_CLASSES = "bg-white text-black primary-border hover:bg-[#e9ebef]";
const BLACK_BUTTON_CLASSES = "bg-black text-white";

export const HERO_SHARED_CTA_CLASSES =
  "hover:scale-110 font-medium text-sm px-3 w-34 gap-1";

export const HERO_BUTTONS: HeroButton[] = [
  {
    title: "get in touch",
    classes: BLACK_BUTTON_CLASSES,
    icon: "fa-regular fa-envelope",
    link: "#contact",
  },
  {
    title: "view my work",
    classes: WHITE_BUTTON_CLASSES,
    link: "#projects",
  },
];
