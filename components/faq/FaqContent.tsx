"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown, Search } from "lucide-react";
import { FAQ_ITEMS } from "@/constants/faqData";
import { getFAQSchema } from "@/lib/jsonld";
import { CtaBanner } from "@/components/home/CtaBanner";

export function FaqContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = ["All", "General", "Process & Delivery", "Pricing & Contracts", "Technical"];

  const filteredFaqs = FAQ_ITEMS.filter((faq) => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const faqSchema = getFAQSchema(FAQ_ITEMS);

  return (
    <div className="space-y-16 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero & Search */}
      <section className="text-center max-w-4xl mx-auto px-4 space-y-6">
        <div className="inline-flex items-center space-x-2 text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-4 py-2 rounded-full border border-accent/25">
          <HelpCircle className="w-4 h-4" />
          <span>Knowledge Center</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold font-heading text-ink tracking-tight">
          Frequently Asked <span className="gradient-text-cyan-blue">Questions.</span>
        </h1>

        <div className="max-w-xl mx-auto space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-ink/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or keywords..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-ink/10 text-ink placeholder:text-ink/40 text-sm focus:outline-none focus:border-accent/50"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-[color,background-color,border-color,transform,opacity,box-shadow] ${
                  activeCategory === cat
                    ? "bg-ink text-white shadow-lg "
                    : "bg-white text-ink/60 hover:text-ink hover:bg-paper-2"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Accordions - Answers in DOM for crawlers */}
      <section className="max-w-4xl mx-auto px-4 space-y-4">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.id}
              className="rounded-2xl glass-panel border border-ink/10 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
              >
                <span className="text-base sm:text-lg font-bold font-heading text-ink hover:text-accent transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-accent shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`px-6 pb-6 text-xs sm:text-sm text-ink/75 leading-relaxed border-t border-ink/10 pt-4 ${
                  isOpen ? "block" : "hidden"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </section>

      <CtaBanner />
    </div>
  );
}
