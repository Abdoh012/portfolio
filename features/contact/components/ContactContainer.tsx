import { Content } from "@/shared/components/layout/Content";
import { Section } from "@/shared/components/layout/Section";
import { CONTACT_SECTION } from "@/features/contact/constants";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { ContactInfoCards } from "@/features/contact/components/ContactInfoCards";

// ContactContainer: composes the contact section with info cards and email form.
export function ContactContainer() {
  return (
    <Section
      headerTitle={CONTACT_SECTION.headerTitle}
      id={CONTACT_SECTION.id}
      classes={CONTACT_SECTION.classes}
      containerWd={CONTACT_SECTION.containerWd}
    >
      <Content description={CONTACT_SECTION.description}>
        <div className="grid md:grid-cols-2 gap-8">
          <ContactInfoCards />
          <ContactForm />
        </div>
      </Content>
    </Section>
  );
}
