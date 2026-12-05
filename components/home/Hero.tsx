"use client";

import React, { useState } from "react";
import Link from "next/link";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { HairlineStack } from "@/components/ui/HairlineStack";

const facts = [
  { term: "Registered in 2022", detail: "Hadapsar, Pune" },
  { term: "Built on", detail: "Next.js 15 and React 19" },
  { term: "Handover", detail: "You own the code and the Figma files" },
  { term: "Founder on every project", detail: "Ajay Arakh, no account managers" },
];

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="border-b border-rule">
        <div className="container-page grid items-center gap-10 pb-12 pt-10 lg:min-h-[calc(100dvh-4rem-7rem)] lg:grid-cols-12 lg:gap-8 lg:pb-8 lg:pt-6">
          <div className="lg:col-span-6">
            <h1 className="display rise" style={{ ["--i" as string]: 0 }}>
              Websites and web apps, built in Pune
            </h1>
            <p className="lead rise mt-6" style={{ ["--i" as string]: 1 }}>
              A founder-led studio that also runs two SaaS products of its own.
            </p>
            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ ["--i" as string]: 2 }}>
              <button type="button" onClick={() => setIsModalOpen(true)} className="btn btn-accent">
                Book a consultation
              </button>
              <Link href="/services" className="btn btn-quiet">
                See services and prices
              </Link>
            </div>
          </div>

          <div className="rise lg:col-span-6" style={{ ["--i" as string]: 3 }}>
            <div className="mx-auto max-w-[560px]">
              <HairlineStack label="Three plates stacked: a server at the bottom, components in the middle, a page wireframe on top. Pointing at a layer opens the stack above it." />
            </div>
          </div>
        </div>

        <div className="container-page">
          <dl className="grid grid-cols-2 border-t border-rule lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.term}
                className={`py-6 ${i % 2 === 1 ? "pl-6 border-l border-rule" : "pr-6"} lg:px-6 lg:first:pl-0 ${i > 0 ? "lg:border-l lg:border-rule" : ""}`}
              >
                <dt className="text-sm text-muted">{f.term}</dt>
                <dd className="mt-1 font-medium text-ink">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
