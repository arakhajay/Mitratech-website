"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Palette, Code2, Cpu, Share2, PenTool, Target, ArrowRight, Sparkles, ChevronRight } from "lucide-react";
import { SERVICES_DATA } from "@/constants/servicesData";
import { Band, SectionHead, Check } from "@/components/ui/section";

const iconMap: Record<string, React.ElementType> = { Palette, Code2, Cpu, Share2, PenTool, Target };

export function ServicesPreview() {
  const [activeServiceId, setActiveServiceId] = useState(SERVICES_DATA[1].id);
  const activeService = SERVICES_DATA.find((s) => s.id === activeServiceId) || SERVICES_DATA[0];

  return (
    <Band tone="paper">
      <SectionHead
        label="Full-Spectrum Digital Studio"
        icon={<Sparkles className="h-3.5 w-3.5 text-accent" />}
        title="Engineering Services"
        accent="Built for Precision."
        lead="We eliminate technical debt and fragmented vendor management by delivering end-to-end design, full-stack engineering, and performance growth under one roof."
      />

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-12">
        <div className="reveal space-y-2 lg:col-span-5" role="tablist" aria-label="Services">
          {SERVICES_DATA.map((service) => {
            const isActive = service.id === activeServiceId;
            const Icon = iconMap[service.iconName] ?? Code2;
            return (
              <button
                key={service.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveServiceId(service.id)}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isActive ? "border-ink/10 bg-white shadow-lift" : "border-transparent bg-transparent hover:bg-white/60"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className={`icon-tile shrink-0 ${isActive ? "" : "!bg-white !text-ink/50"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[15px] font-bold text-ink">{service.title}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-ink/50">From {service.pricingStarting}</div>
                  </div>
                </div>
                <ChevronRight className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isActive ? "translate-x-1 text-accent" : "text-ink/30"}`} />
              </button>
            );
          })}
        </div>

        <div key={activeService.id} className="card rise flex min-h-[480px] flex-col justify-between p-8 sm:p-10 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
              <div>
                <span className="kicker !text-accent">SELECTED CAPABILITY</span>
                <h3 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{activeService.title}</h3>
              </div>
              <span className="rounded-full bg-accent/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-accent-deep">
                Starting at {activeService.pricingStarting}
              </span>
            </div>

            <p className="mt-6 leading-relaxed text-ink/70">{activeService.fullDescription}</p>

            <div className="mt-6">
              <span className="kicker">Key Deliverables:</span>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {activeService.subCategories.map((sub, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-xl bg-paper-2 p-3 text-sm text-ink/80">
                    <Check tone="success" />
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <span className="kicker">Production Stack:</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeService.techStack.map((tech, idx) => (
                  <span key={idx} className="rounded-full border border-ink/10 bg-white px-3 py-1 font-mono text-xs text-ink/70">
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-6 sm:flex-row">
            <Link href={"/services/" + activeService.slug} className="btn btn-dark w-full sm:w-auto">
              <span>View Full Service Architecture & Pricing</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="group flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors duration-200 hover:text-ink">
              <span>Request Discovery Call</span>
              <ArrowRight className="h-4 w-4 text-accent" />
            </Link>
          </div>
        </div>
      </div>

      <div className="reveal mt-10 text-center">
        <Link href="/services" className="btn btn-ghost">
          <span>Explore All 6 Services</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Band>
  );
}
