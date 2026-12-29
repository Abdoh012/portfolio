import { Content } from "@/shared/components/layout/Content";
import { Section } from "@/shared/components/layout/Section";
import { PRICING_SECTION } from "@/features/pricing/constants";
import { PricingProvider } from "@/features/pricing/providers/PricingProvider";
import { PricingCards } from "@/features/pricing/components/PricingCards";
import { PricingFooter } from "@/features/pricing/components/PricingFooter";
import { PricingModal } from "@/features/pricing/components/PricingModal";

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
