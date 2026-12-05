"use client";

import React from "react";
import { Shield, TrendingUp, Layers, Sparkles, Lock, GitBranch, Gauge } from "lucide-react";
import { COMPANY_INFO } from "@/constants/companyData";
import { Band, SectionHead, Check } from "@/components/ui/section";

const STANDARDS = [
  {
    title: "Zero Vendor Lock-In",
    desc: "100% full intellectual property and source code ownership transferred on day one. Clean, modular git repositories.",
    icon: Lock,
  },
  {
    title: "95+ Core Web Vitals Guaranteed",
    desc: "Sub-second First Contentful Paint (FCP) with server-side pre-rendering, automatic WebP/AVIF compression, and zero layout shift.",
    icon: Gauge,
  },
  {
    title: "Production Next.js 15 & React 19",
    desc: "Strict TypeScript type-safety, Server Components, and scalable edge routing built to support millions of monthly visits.",
    icon: Layers,
  },
  {
    title: "Pune Founder-Direct SLA",
    desc: "Direct communication with senior engineers and founder Ajay Arakh without layers of non-technical account managers.",
    icon: Shield,
  },
  {
    title: "Agile 2-Week Sprints",
    desc: "Predictable milestone deliveries with continuous staging previews and immediate feature feedback loops.",
    icon: GitBranch,
  },
  {
    title: "Transparent Fixed Milestones",
    desc: "Detailed technical scope documents with zero hidden fees, ambiguous surcharges, or surprise change orders.",
    icon: TrendingUp,
  },
];

export function WhyChooseUs() {
  return (
    <Band tone="paper-2">
      {/* Stats strip */}
      <div className="reveal grid grid-cols-2 overflow-hidden rounded-3xl border border-ink/10 bg-white lg:grid-cols-4">
        {COMPANY_INFO.stats.map((stat, idx) => (
          <div key={idx} className={`p-8 text-center ${idx % 2 ? "border-l" : ""} ${idx > 1 ? "border-t lg:border-t-0" : ""} ${idx === 2 ? "lg:border-l" : ""} border-ink/10`}>
            <div className="text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">{stat.value}</div>
            <p className="mt-2 text-sm font-medium text-ink/55">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <SectionHead
            align="left"
            label="Engineering Standards"
            icon={<Sparkles className="h-3.5 w-3.5 text-accent" />}
            title="Why Fast-Growing Companies"
            accent="Choose MitraTech."
            lead="We bridge the gap between world-class product design and robust full-stack architecture. No cut corners, no bloated WordPress templates, and no opaque outsourcing."
          />

          <div className="card reveal mt-8 p-6">
            <div className="font-bold text-ink">The MitraTech Guarantee</div>
            <ul className="mt-4 space-y-3 text-sm text-ink/75">
              {["Full source code & Figma asset handover", "Sub-second page speeds & SEO-ready structure", "Direct WhatsApp & Slack engineering support"].map((g) => (
                <li key={g} className="flex items-start gap-2.5">
                  <Check tone="success" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {STANDARDS.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="card card-hover reveal p-6" style={{ ["--i" as string]: idx % 2 }}>
                <span className="icon-tile">
                  <IconComp className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Band>
  );
}
