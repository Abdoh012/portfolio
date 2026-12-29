import type { ContactInfo, ContactInputField } from "@/features/contact/types";

export const CONTACT_SECTION = {
  headerTitle: "Get In Touch",
  id: "contact",
  classes: "bg-white",
  containerWd: "max-w-6xl",
  description:
    "Have a project in mind or want to collaborate? I'd love to hear from you. Let's create something amazing together.",
} as const;

export const CONTACT_TEMPLATE_ID = "template_k797e48";

export const CONTACT_INFO: ContactInfo[] = [
  {
    id: 1,
    title: "Email",
    value: "abdohmahmoud28@email.com",
    icon: "fa-regular fa-envelope",
    icoStyle: "text-blue-600",
  },
  {
    id: 2,
    title: "Phone",
    value: "+012 7590 5122",
    icon: "fa-solid fa-phone",
    icoStyle: "text-green-600",
  },
  {
    id: 3,
    title: "Location",
    value: "Egypt, Alexandria",
    icon: "fa-solid fa-location-dot",
    icoStyle: "text-red-600",
  },
];

export const CONTACT_INPUTS: ContactInputField[] = [
  {
    id: 1,
    type: "text",
    placeholder: "Your Name",
    name: "name",
  },
  {
    id: 2,
    type: "email",
    placeholder: "Your Email",
    name: "email",
  },
  {
    id: 3,
    type: "text",
    placeholder: "Subject",
    name: "subject",
  },
  {
    id: 4,
    type: "textarea",
    placeholder: "Your Message",
    name: "message",
  },
];
