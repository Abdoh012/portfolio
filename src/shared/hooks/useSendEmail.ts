"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { sendEmail } from "@/services/email";
import { showError, showSuccess } from "@/shared/lib/notifications";

type UseSendEmailOptions = {
  templateId: string;
  onSuccess?: () => void;
};

function getEmailErrorMessage(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "text" in error &&
    typeof error.text === "string" &&
    error.text.length > 0
  ) {
    return error.text;
  }

  return "Failed to send email. Please try again later.";
}

export function useSendEmail({ templateId, onSuccess }: UseSendEmailOptions) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);

    try {
      await sendEmail(form, templateId);
      showSuccess("Your request has been sent successfully!");
      form.reset();
      onSuccess?.();
    } catch (error) {
      showError(getEmailErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return { handleSubmit, isSubmitting };
}
