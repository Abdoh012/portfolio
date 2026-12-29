"use client";

import { useSendEmail } from "@/shared/hooks/useSendEmail";
import { CONTACT_TEMPLATE_ID } from "@/features/contact/constants";
import { ContactInputs } from "@/features/contact/components/ContactInputs";

export function ContactForm() {
  const { handleSubmit, isSubmitting } = useSendEmail({
    templateId: CONTACT_TEMPLATE_ID,
  });

  return (
    <div>
      <form
        className=" flex flex-col gap-6 rounded-xl border border-[#0000001a] p-6"
        onSubmit={handleSubmit}
      >
        <h4 className="font-semibold">Send a Message</h4>

        <ContactInputs />

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-black text-white center capitalize py-2 rounded-lg cursor-pointer duration-300 md:h-auto hover:opacity-90 hover:scale-105"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}
