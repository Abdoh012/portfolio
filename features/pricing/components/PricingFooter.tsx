import { PRICING_FOOTER_CONTENT } from "@/features/pricing/constants";

export function PricingFooter() {
  return (
    <div className="mt-12 text-center">
      <p className="text-gray-600 mb-4 text-center">
        {PRICING_FOOTER_CONTENT.prompt}
      </p>

      <button className="border border-[#0000001a] outline-none rounded-md text-sm font-medium  px-5 py-2 cursor-pointer hover:bg-[#e9ebef] hover:scale-105 duration-300">
        <a
          href={PRICING_FOOTER_CONTENT.consultationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {PRICING_FOOTER_CONTENT.consultationLabel}
        </a>
      </button>
    </div>
  );
}
