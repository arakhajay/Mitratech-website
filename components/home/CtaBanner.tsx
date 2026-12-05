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
      <section className="silk py-20 md:py-28">
        <div className="container-x">
          <div className="glass reveal mx-auto max-w-4xl rounded-[2rem] px-6 py-14 text-center sm:px-14 sm:py-20">
            <span className="pill-label">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>Let&apos;s Discuss Your Next Digital Project</span>
            </span>

            <h2 className="h-section mx-auto mt-6 max-w-3xl">
              Ready to Build Something <span className="text-accent">Amazing?</span>
            </h2>

            <p className="lead mx-auto mt-5 max-w-xl">
              Schedule a strategic discovery consultation with our technical engineering team in Pune to turn your vision into a production-ready web application.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-sweep w-full sm:w-auto">
                <span>Get Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={COMPANY_INFO.contact.telLink} className="btn btn-ghost w-full sm:w-auto">
                <PhoneCall className="h-4 w-4 text-success" />
                <span>Call {COMPANY_INFO.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
