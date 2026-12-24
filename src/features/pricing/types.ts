import type { FormEvent } from "react";

export type PricingPlan = {
  title: string;
  titleColor: string;
  border: string;
  price: number | string;
  description: string;
  button: string;
  buttonStyle: string;
  benefits: string[];
};

export type PricingInputField = {
  id: string;
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  name: "name" | "email" | "details" | "plan";
};

export type PricingContextValue = {
  isOpen: boolean;
  handleShowModal: () => void;
  activeCard: string | null;
  handleSetActiveCard: (card: string) => void;
  handleSendReq: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  isSubmitting: boolean;
};
