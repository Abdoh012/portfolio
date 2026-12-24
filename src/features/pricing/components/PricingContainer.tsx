import { Content } from "@/shared/components/layout/Content";
import { Section } from "@/shared/components/layout/Section";
import { PRICING_SECTION } from "../constants";
import { PricingProvider } from "../providers/PricingProvider";
import { PricingCards } from "./PricingCards";
import { PricingFooter } from "./PricingFooter";
import { PricingModal } from "./PricingModal";

// PricingContainer: composes the pricing section, modal provider, cards and footer.
export function PricingContainer() {
  return (
    <Section
      headerTitle={PRICING_SECTION.headerTitle}
      id={PRICING_SECTION.id}
      classes={PRICING_SECTION.classes}
      containerWd={PRICING_SECTION.containerWd}
    >
      <Content description={PRICING_SECTION.description}>
        <PricingProvider>
          <PricingModal />
          <PricingCards />
        </PricingProvider>

        <PricingFooter />
      </Content>
    </Section>
  );
}
