import emailJs from "@emailjs/browser";
import { env } from "@/config/env";

export async function sendEmail(form: HTMLFormElement, templateId: string) {
  const response = await emailJs.sendForm(
    env.EMAIL_SERVICE,
    templateId,
    form,
    env.EMAIL_KEY,
  );

  if (response.status !== 200) {
    throw new Error("Failed to send email. Please try again later.");
  }

  return response;
}
