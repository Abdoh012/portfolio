import type { Testimonial } from "@/features/testimonials/types";

export const TESTIMONIALS_SECTION = {
  headerTitle: "What People Say",
  id: "testimonials",
  classes: "bg-secondary-color",
  containerWd: "max-w-6xl",
  description:
    "A few words from the people I've built with — teammates who were there for the code, the deadlines, and everything in between.",
} as const;

export const ARABIC_TEXT_PATTERN = /[\u0600-\u06FF]/;

/* Add a new testimonial by appending one more object to this array.
   Every field is optional except `name` and `testimonial`,
   the card simply skips whatever isn't provided. */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Abdelrahman Saad",
    title: "MERN Stack Developer",
    university: "جامعة برج العرب التكنولوجية",
    relationship: "Worked together on medical systems and the game.",
    testimonial:
      "Collaborating with Abdulrahman was a fantastic experience. He brings UI to life with brilliant animations and creates brilliant user experiences. Beyond his technical skills, he’s extremely reliable and follows best practices to the letter on every task.",
    linkedin: "https://www.linkedin.com/in/abdulrahman-saad-hassan/",
    image: {
      url: "/testimonial/abdoh%20saad.png",
      alt: "Abdelrahman Saad",
    },
  },
  {
    id: 2,
    name: "Abdelrahman Ramzy",
    title:
      "Network student learning Cyber Security and working on hardware projects as a hobby",
    university: "جامعة برج العرب التكنولوجية",
    relationship:
      "Worked together on Masar, the game, and the Greenhouse hardware project where I worked on the software side.",
    testimonial:
      "I had the pleasure of working with Abdulrahman on several hardware and software projects, most notably the Manus event and our IoT Smart Greenhouse. He is a highly dedicated and thoughtful professional. His ability to collaborate seamlessly and consistently deliver high-quality results makes him an outstanding team player. I highly recommend him as a strong asset to any organization.",
    linkedin: "https://www.linkedin.com/in/abdulrahmanhelal",
    image: {
      url: "/testimonial/abdoh%20ramzy.png",
      alt: "Abdelrahman Ramzy",
    },
  },
  {
    id: 3,
    name: "Ramez Khaled",
    title: "Frontend",
    university: "جامعة برج العرب التكنولوجية",
    relationship: "Worked together on the game and the 3D printer.",
    testimonial:
      "An exceptional developer who truly knows his craft. Always punctual, writes clean code, and translates designs into functional, highly professional interfaces with ease. A tremendous asset to any software development team.",
    linkedin: "https://www.linkedin.com/in/ramez-khaled/",
    image: {
      url: "/testimonial/ramez.png",
      alt: "Ramez Khaled",
    },
  },
  {
    id: 4,
    name: "Ahmed Abdelazeem",
    title: "Cyber Security",
    university: "جامعة برج العرب التكنولوجية",
    relationship: "Worked together on the 3D printer and the game.",
    testimonial:
      "التعامل مع أبو زيد مريح جداً وسلس. كـ Developer، فاهم هو بيعمل إيه كويس، وشغله نظيف ومضبوط بالمللي. بيحول أي تصميم لصفحات ويب سريعة وتفاعلية من غير أي مشاكل، والأهم إنه بيسلم في معاده بالظبط. من ألطف الناس اللي ممكن تشتغل معاهم في بروجيكت!",
    linkedin: "https://www.linkedin.com/in/ahmed-abdulazim-5a25672a6",
    image: {
      url: "/testimonial/azeema.png",
      alt: "Ahmed Abdelazeem",
    },
  },
  {
    id: 5,
    name: "Mahmoud Tarek",
    title: "Frontend",
    university: "جامعة برج العرب التكنولوجية",
    relationship: "Worked together on the Greenhouse and the 3D printer.",
    testimonial:
      "A highly skilled and creative Front-End Developer. He excels at understanding project vision, translating ideas into flawless user interfaces, and consistently delivering top-tier code on schedule. Truly an invaluable asset to any development team.",
    linkedin: "https://www.linkedin.com/in/mahmoud-tarek-18171b388/",
    image: {
      url: "/testimonial/houda%20tarek.png",
      alt: "Mahmoud Tarek",
    },
  },
  {
    id: 6,
    name: "Mohammed Musalam",
    title: "Backend",
    university: "جامعة برج العرب التكنولوجية",
    relationship: "Worked together on Masar and the Greenhouse project.",
    testimonial:
      "Working on Masar with my teammate Abdelrahman Mohamed Mahmoud was an amazing experience. We worked closely together as Backend and Frontend Developers, turning our ideas into a smooth and complete product.",
  },
];
