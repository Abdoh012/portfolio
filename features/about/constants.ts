import type { AboutCoreSkill } from "@/features/about/types";

export const ABOUT_SECTION = {
  headerTitle: "About Me",
  id: "about",
  classes: "bg-secondary-color",
  containerWd: "max-w-4xl",
} as const;

export const ABOUT_PARAGRAPHS = [
  "I'm a junior React front-end developer with about 1 year of experience building modern web applications (You can take a look at my projects). I specialize in React, JavaScript, and creating exceptional user experiences.",
  "My goal is always to focus on writing clean, maintainable code while delivering performant and responsive interfaces that users love to interact with.",
  "While my experience may be limited, my pricing reflects that. I'm confident that the quality of my work matches that of large companies and professional projects—just give it a try and you'll see..",
] as const;

export const ABOUT_CORE_SKILLS_TITLE = "Core Skills";

export const ABOUT_CORE_SKILLS: AboutCoreSkill[] = [
  { title: "React" },
  { title: "Javascript" },
  { title: "Tailwind" },
  { title: "Bootstrap" },
  { title: "CSS" },
  { title: "HTML" },
  { title: "Redux" },
  { title: "Github" },
  { title: "React Query" },
  { title: "Responsive Design" },
];
