const emailService = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const emailPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

if (!emailService || !emailPublicKey) {
  throw new Error("Missing environment variables");
}

export const env = {
  EMAIL_SERVICE: emailService,
  EMAIL_KEY: emailPublicKey,
} as const;
