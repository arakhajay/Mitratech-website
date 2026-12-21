"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, PhoneCall } from "lucide-react";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { COMPANY_INFO } from "@/constants/companyData";

export function CtaBanner() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="py-20 md:py-28">
        <div className="container-x">
          {/* The one saturated block on the page: the brand blue carries the closing ask */}
          <div className="reveal relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-accent px-6 py-14 text-center shadow-float sm:px-14 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 50% 0%, rgb(var(--white) / 0.22), transparent 70%), radial-gradient(ellipse 50% 60% at 100% 100%, rgb(var(--accent-deep) / 0.9), transparent 70%)",
              }}
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Let&apos;s Discuss Your Next Digital Project</span>
              </span>

              <h2 className="h-section mx-auto mt-6 max-w-3xl !text-white">
                Ready to Build Something <span className="text-accent-soft">Amazing?</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                Schedule a strategic discovery consultation with our technical engineering team in Pune to turn your vision into a production-ready web application.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/contact" className="btn w-full bg-white text-ink shadow-lift hover:bg-ink hover:text-white sm:w-auto">
                  <span>Get Free Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={COMPANY_INFO.contact.telLink} className="btn w-full border border-white/35 text-white hover:bg-white/10 sm:w-auto">
                  <PhoneCall className="h-4 w-4" />
                  <span>Call {COMPANY_INFO.contact.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
