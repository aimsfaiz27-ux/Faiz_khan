"use client";

import * as React from "react";
import { LivingFurFooter } from "@/components/ui/living-fur-footer";

export function openPortfolioChat() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("faiz:open-chat"));
  }
}

export function CvBlock() {
  return (
    <section
      id="cv"
      aria-label="Fayro Interactive Character"
      className="relative w-full scroll-mt-[76px] overflow-hidden border-b border-[#DAD6CF] bg-[#F3F0EB] pt-[74px]"
    >
      <LivingFurFooter
        brandTitle="FAYRO"
        brandHref="#fayro"
        brandDownload={false}
        showNavGroups={false}
        showHint={false}
        showBottomOverlay={false}
        sound={true}
        onCreatureClick={openPortfolioChat}
      />
    </section>
  );
}
