import type { PricingInputField, PricingPlan } from "@/features/pricing/types";

export const PRICING_SECTION = {
  headerTitle: "Payment Plans",
  id: "pricing",
  classes: "bg-secondary-color",
  containerWd: "max-w-7xl",
  description:
    "Choose the perfect plan for your project. All plans include ongoing support and maintenance for 30 days after delivery. Additional maintenance and updates are available at an hourly rate.",
} as const;

export const PRICING_TEMPLATE_ID = "template_nxsq17i";

export const CUSTOM_PLAN_CONTACT_URL = "https://wa.me/201275905122";

export const PRICING_FOOTER_CONTENT = {
  prompt: "Need something different? Let's discuss a custom solution.",
  consultationLabel: "Schedule a Consultation",
  consultationUrl: "https://calendly.com/abdohmahmoud/",
} as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    title: "Starter",
    titleColor: "bg-gradient-to-r from-blue-500 to-cyan-500",
    border: "border-blue-500 border-2",
    price: 50,
    description: "Perfect for small projects and MVPs",
    button: "Get Started",
    buttonStyle:
      "from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600",
    benefits: [
      "Single-page application",
      "Responsive design",
      "Basic SEO optimization",
      "Contact form integration",
      "1 round of revision",
      "Clean & maintainable code",
      "Basic animations & transitions",
    ],
  },
  {
    title: "Professional",
    titleColor: "bg-gradient-to-r from-purple-500 to-pink-500",
    border: "border-purple-500 border-2",
    price: 100,
    description: "Ideal for growing businesses",
    button: "Get Started",
    buttonStyle:
      "from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600",
    benefits: [
      "Multi-page application",
      "Responsive design",
      "Advanced SEO optimization",
      "Custom forms with validation",
      "API integration",
      "Reusable & scalable component structure",
      "Smooth animations",
      "2 rounds of revisions",
    ],
  },
  {
    title: "Enterprise",
    titleColor: "bg-gradient-to-r from-orange-500 to-red-500",
    border: "border-orange-500 border-2",
    price: "Custom",
    description: "For large-scale applications",
    button: "Contact Us",
    buttonStyle:
      "from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600",
    benefits: [
      "Complex front-end architecture",
      "Full design system",
      "Advanced state management",
      "Multiple API integrations",
      "Performance optimization",
      "Custom animations & interactions",
      "Priority support",
      "Deployment & hosting setup",
      "Revisions based on what you want",
    ],
  },
];

export const PRICING_INPUTS: PricingInputField[] = [
  {
    id: "name",
    label: "Name",
    type: "text",
    placeholder: "Your full name",
    name: "name",
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "your.email@example.com",
    name: "email",
  },
  {
    id: "project-details",
    label: "Project Details",
    type: "textarea",
    placeholder: "Tell us about your project and requirements...",
    name: "details",
  },
  {
    id: "selected-plan",
    label: "Selected Plan",
    type: "text",
    placeholder: "",
    name: "plan",
  },
];
