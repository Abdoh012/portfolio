import { CONTACT_INFO } from "@/features/contact/constants";
import { ContactInfoCard } from "@/features/contact/components/ContactInfoCard";

export function ContactInfoCards() {
  return (
    <div className="space-y-6">
      {CONTACT_INFO.map((card) => (
        <ContactInfoCard key={card.id} {...card} />
      ))}
    </div>
  );
}
