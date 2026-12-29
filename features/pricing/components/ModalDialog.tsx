"use client";

import { useEffect } from "react";
import { Motion } from "@/shared/components/animation/Motion";
import {
  modalBackdropVariants,
  modalPanelVariants,
} from "@/shared/components/animation/variants";
import { usePricing } from "@/features/pricing/providers/PricingProvider";
import { PricingForm } from "@/features/pricing/components/PricingForm";

export function ModalDialog() {
  const { handleShowModal, activeCard } = usePricing();

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <Motion
      as="div"
      mode="presence"
      variants={modalBackdropVariants}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 scroll-m-0"
    >
      <Motion
        as="div"
        mode="presence"
        variants={modalPanelVariants}
        className="rounded-xl p-6 bg-white"
      >
        <div
          onClick={handleShowModal}
          className="flex justify-end text-lg cursor-pointer"
        >
          x
        </div>
        <div className="flex flex-col gap-2 text-center sm:text-left mb-4">
          <h2 className="font-semibold text-2xl">
            Get Started with {activeCard}
          </h2>

          <p className="muted-text text-sm">
            Fill out the form below and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <PricingForm />
      </Motion>
    </Motion>
  );
}
