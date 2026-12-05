"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, ArrowRight, MessageCircleQuestion } from "lucide-react";
import { FAQ_ITEMS } from "@/constants/faqData";
import { getFAQSchema } from "@/lib/jsonld";
import { Band, SectionHead } from "@/components/ui/section";

export function FaqPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const previewFaqs = FAQ_ITEMS.slice(0, 5);
  const faqSchema = getFAQSchema(previewFaqs);

  return (
    <Band tone="paper-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SectionHead
        label="Got Questions?"
        icon={<HelpCircle className="h-3.5 w-3.5 text-accent" />}
        title="Frequently Asked"
        accent="Questions."
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {previewFaqs.map((faq, idx) => (
          <FaqCard
            key={faq.id}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === idx}
            onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            index={idx}
          />
        ))}
      </div>

      <div className="reveal mt-10 text-center">
        <Link href="/faq" className="btn btn-ghost">
          <span>View All Frequently Asked Questions</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Band>
  );
}

/* Shared FAQ card: answer always in the DOM for crawlers, shown when open. */
export function FaqCard({
  question,
  answer,
  isOpen,
  onToggle,
  index = 0,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index?: number;
}) {
  return (
    <div className={`card reveal overflow-hidden ${isOpen ? "shadow-lift" : ""}`} style={{ ["--i" as string]: index % 3 }}>
      <button onClick={onToggle} aria-expanded={isOpen} className="flex w-full items-center gap-4 p-5 text-left sm:p-6">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${isOpen ? "bg-accent/10 text-accent" : "bg-paper-2 text-ink/50"}`}>
          <MessageCircleQuestion className="h-4 w-4" />
        </span>
        <span className="flex-1 text-[15px] font-bold text-ink sm:text-base">{question}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-ink/40 transition-transform duration-300 ${isOpen ? "rotate-180 text-accent" : ""}`} />
      </button>
      <div className={`px-5 pb-6 pl-[4.25rem] text-sm leading-relaxed text-ink/70 sm:px-6 sm:pl-[4.75rem] ${isOpen ? "block" : "hidden"}`}>{answer}</div>
    </div>
  );
}
