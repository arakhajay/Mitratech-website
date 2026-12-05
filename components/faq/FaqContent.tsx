"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/constants/faqData";
import { getFAQSchema } from "@/lib/jsonld";
import { CtaBanner } from "@/components/home/CtaBanner";
import { FaqList } from "@/components/home/FaqPreview";
import { PageHeader } from "@/components/ui/kit";
import { cn } from "@/lib/utils";

export function FaqContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "General", "Process & Delivery", "Pricing & Contracts", "Technical"];

  const filteredFaqs = FAQ_ITEMS.filter((faq) => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const q = searchQuery.toLowerCase();
    return matchesCategory && (faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q));
  });

  const faqSchema = getFAQSchema(FAQ_ITEMS);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "FAQ" }]}
        title="Questions and straight answers"
        lead="Pricing, process, contracts and the technical side. If yours is missing, call or WhatsApp us."
      />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div>
                <label htmlFor="faq-search" className="field-label">Search</label>
                <input
                  id="faq-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="field"
                />
              </div>
              <fieldset>
                <legend className="field-label">Topic</legend>
                <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      aria-pressed={activeCategory === cat}
                      className={cn(
                        "inline-flex min-h-10 items-center rounded-control px-3 text-[0.9375rem] transition-colors duration-short",
                        activeCategory === cat ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
                      )}
                    >
                      {cat === "All" ? "All topics" : cat}
                    </button>
                  ))}
                </div>
              </fieldset>
              <p className="text-sm text-muted" aria-live="polite">{filteredFaqs.length} of {FAQ_ITEMS.length} questions</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            {filteredFaqs.length ? (
              <FaqList key={activeCategory + searchQuery} items={filteredFaqs} />
            ) : (
              <div className="border-t border-rule-strong pt-8">
                <p className="text-lg text-ink">No question matches “{searchQuery}”.</p>
                <button type="button" onClick={() => { setSearchQuery(""); setActiveCategory("All"); }} className="btn btn-quiet btn-sm mt-4">
                  Show all questions
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
