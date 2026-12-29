import type { Skill } from "@/features/skills/types";

export const SKILLS_SECTION = {
  headerTitle: "Skills & Expertise",
  id: "skills",
  classes: "bg-secondary-color",
  containerWd: "max-w-6xl",
  description:
    "A comprehensive skill set covering the front end of modern web development, from design to deployment.",
} as const;

export const SKILLS: Skill[] = [
  {
    title: "Frontend Development",
    icon: "fa-solid fa-code",
    iconColor: "text-blue-600",
    description:
      "Expert in React, TypeScript, Next.js, and modern CSS frameworks like Tailwind CSS.",
  },
  {
    title: "UI/UX Design",
    icon: "fa-solid fa-palette",
    iconColor: "text-purple-600",
    description:
      "Creating intuitive and beautiful interfaces with Figma and Stitch.",
  },
  {
    title: "Mobile Development",
    icon: "fa-solid fa-mobile-screen-button",
    iconColor: "text-pink-600",
    description:
      "Building responsive web apps and native experiences with React Native.",
  },
  {
    title: "Maintainable Code",
    icon: "fa-solid fa-wrench",
    iconColor: "text-gray-600",
    description:
      "I write clean, well-structured code that is easy to read, update, and scale, ensuring long-term reliability and smooth collaboration.",
  },
];
