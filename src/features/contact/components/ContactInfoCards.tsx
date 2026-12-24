import { CONTACT_INFO } from "../constants";
import { ContactInfoCard } from "./ContactInfoCard";

export function ContactInfoCards() {
  return (
    <div className="space-y-6">
      {CONTACT_INFO.map((card) => (
        <ContactInfoCard key={card.id} {...card} />
      ))}
    </div>
  );
}
