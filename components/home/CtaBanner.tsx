"use client";

import React, { useState } from "react";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { COMPANY_INFO } from "@/constants/companyData";

export function CtaBanner() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.contact.whatsapp}`;

  return (
    <>
      <section className="border-t border-rule bg-ink text-paper">
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h-section text-paper">Tell us what you need built</h2>
            <p className="mt-5 max-w-xl text-lg text-[oklch(85%_0.01_265)]">
              A first call is free. You get a written scope and a fixed price within 24 hours of it.
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="btn mt-10 border-paper bg-paper text-ink hover:border-paper-3 hover:bg-paper-3"
            >
              Book a consultation
            </button>
          </div>
          <dl className="space-y-6 lg:col-span-4 lg:col-start-9 lg:self-end">
            <div className="border-t border-[oklch(40%_0.02_265)] pt-4">
              <dt className="text-sm text-[oklch(75%_0.012_265)]">Call</dt>
              <dd className="mt-1"><a href={COMPANY_INFO.contact.telLink} className="figure text-lg text-paper hover:underline">{COMPANY_INFO.contact.phone}</a></dd>
            </div>
            <div className="border-t border-[oklch(40%_0.02_265)] pt-4">
              <dt className="text-sm text-[oklch(75%_0.012_265)]">Email</dt>
              <dd className="mt-1"><a href={`mailto:${COMPANY_INFO.contact.email}`} className="text-lg text-paper hover:underline">{COMPANY_INFO.contact.email}</a></dd>
            </div>
            <div className="border-t border-[oklch(40%_0.02_265)] pt-4">
              <dt className="text-sm text-[oklch(75%_0.012_265)]">WhatsApp</dt>
              <dd className="mt-1"><a href={whatsappUrl} target="_blank" rel="noreferrer" className="text-lg text-paper hover:underline">Message us</a></dd>
            </div>
          </dl>
        </div>
      </section>
      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
