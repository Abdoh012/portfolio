import {
  fadeInDown,
  fadeInLeft,
  fadeInRight,
} from "@/shared/components/animation/variants";
import { SocialLinks } from "@/shared/components/social-links/SocialLinks";
import { FOOTER_CONTENT } from "@/shared/constants/footer";
import { FooterSection } from "@/shared/components/layout/FooterSection";
import { Heart } from "@/shared/components/layout/Heart";
import { QuickLinks } from "@/shared/components/layout/QuickLinks";

export function Footer() {
  return (
    <div className="bg-gray-900 text-white py-12 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <FooterSection
            variants={fadeInLeft}
            title={FOOTER_CONTENT.brandTitle}
          >
            <p className="text-gray-400">{FOOTER_CONTENT.brandDescription}</p>
          </FooterSection>

          <FooterSection
            variants={fadeInDown}
            title={FOOTER_CONTENT.quickLinksTitle}
          >
            <QuickLinks />
          </FooterSection>

          <FooterSection
            variants={fadeInRight}
            title={FOOTER_CONTENT.connectTitle}
          >
            <SocialLinks iconStyle="text-gray-400 hover:text-white" />
          </FooterSection>
        </div>

        <div className="border-t border-gray-800 pt-8 text-sm md:text-base text-center text-gray-400">
          <p className="flex justify-center items-center gap-2">
            {FOOTER_CONTENT.madeWithPrefix} <Heart /> {FOOTER_CONTENT.madeWithSuffix}
          </p>
        </div>
      </div>
    </div>
  );
}
