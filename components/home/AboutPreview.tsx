"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Target, Compass } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal relative">
          <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-ink/10 sm:h-[500px]">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
              alt="Mitratech Services Pune Software Engineers and UI UX Designers Collaborating"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
          </div>

          <div className="glass absolute -bottom-6 right-4 max-w-xs rounded-2xl p-5 sm:right-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-accent">
              <span className="ping-dot" />
              <span>Pune Senior Studio</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">Direct senior engineer collaboration from day one. Zero outsourcing layers.</p>
          </div>
        </div>

        <div className="reveal" style={{ ["--i" as string]: 1 }}>
          <span className="pill-label">About MitraTech</span>
          <h2 className="h-section mt-5">
            A Technical Engineering Studio <span className="text-accent">Built for Real Business Outcomes.</span>
          </h2>
          <p className="lead mt-5">
            Founded by Ajay Arakh in Pune, Mitratech Services (OPC) Pvt Ltd builds high-performance Next.js web applications, custom SaaS platforms, and conversion-optimized digital marketing engines that help businesses scale globally.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-paper-2 p-5">
              <div className="flex items-center gap-2.5 font-bold text-ink">
                <span className="icon-tile !h-8 !w-8 !rounded-lg">
                  <Target className="h-4 w-4" />
                </span>
                <span>Our Mission</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                To eliminate fragile code and slow interfaces by delivering battle-tested Next.js platforms and measurable client growth.
              </p>
            </div>
            <div className="rounded-2xl bg-paper-2 p-5">
              <div className="flex items-center gap-2.5 font-bold text-ink">
                <span className="icon-tile !h-8 !w-8 !rounded-lg">
                  <Compass className="h-4 w-4" />
                </span>
                <span>Our Approach</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                Strict type-safety, 100% intellectual property ownership, and agile 2-week sprint releases with zero hidden fees.
              </p>
            </div>
          </div>

          <Link href="/about" className="btn btn-dark mt-8">
            <span>Read Full Company Story</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
