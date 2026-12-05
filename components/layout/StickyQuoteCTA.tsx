"use client";

import React, { useEffect, useState } from "react";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";

/* Appears after the first screen: a quiet card with one action, bottom left, opposite WhatsApp. */
export function StickyQuoteCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {isVisible && !dismissed && (
        <aside
          aria-label="Project estimate"
          className="rise fixed bottom-5 left-5 z-[200] hidden items-center gap-4 rounded-card border border-rule-strong bg-paper py-2 pl-4 pr-2 shadow-[0_8px_24px_oklch(20%_0.02_265/0.10)] md:flex"
        >
          <p className="text-sm text-ink-2">
            <span className="font-medium text-ink">Have a project in mind?</span> Estimate within 24 hours
          </p>
          <button type="button" onClick={() => setIsModalOpen(true)} className="btn btn-sm">
            Get a quote
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide"
            className="inline-flex h-10 w-8 items-center justify-center rounded-control text-muted hover:text-ink"
          >
            <span aria-hidden="true" className="text-lg leading-none">×</span>
          </button>
        </aside>
      )}

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
