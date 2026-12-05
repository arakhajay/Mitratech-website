import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Section } from "@/components/ui/kit";
import { FAQ_ITEMS } from "@/constants/faqData";
import { getFAQSchema } from "@/lib/jsonld";

export function FaqList({ items }: { items: { id: string; question: string; answer: string }[] }) {
  return (
    <div className="border-t border-rule-strong">
      {items.map((faq, i) => (
        <details key={faq.id} className="group border-b border-rule-strong" open={i === 0}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <Plus className="h-5 w-5 shrink-0 text-muted transition-transform duration-short group-open:rotate-45" strokeWidth={1.5} />
          </summary>
          <p className="max-w-[65ch] pb-6 text-ink-2">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqPreview() {
  const previewFaqs = FAQ_ITEMS.slice(0, 5);
  const faqSchema = getFAQSchema(previewFaqs);

  return (
    <Section id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h-section">Questions people ask first</h2>
          <Link href="/faq" className="link mt-6 inline-block">All questions</Link>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={previewFaqs} />
        </div>
      </div>
    </Section>
  );
}
