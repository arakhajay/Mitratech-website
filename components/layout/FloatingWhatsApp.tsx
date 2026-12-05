"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/constants/companyData";

export function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello MitraTech Team, I would like to inquire about your website and web application development services."
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[200] inline-flex h-12 items-center gap-2 rounded-full border border-rule-strong bg-paper px-4 text-sm font-medium text-ink shadow-[0_8px_24px_oklch(20%_0.02_265/0.10)] transition-colors duration-short hover:bg-paper-2 active:scale-[0.98]"
    >
      <MessageCircle className="h-[18px] w-[18px] text-success" strokeWidth={1.5} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
