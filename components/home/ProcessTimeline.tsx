"use client";

import React from "react";
import { Sparkles, Search, Compass, Palette, Code2, ShieldCheck, Rocket, LifeBuoy } from "lucide-react";
import { Band, SectionHead } from "@/components/ui/section";

const STEPS = [
  { step: "01", title: "Discovery", desc: "Understanding goals, audience, and technical specs.", icon: Search },
  { step: "02", title: "Planning", desc: "Mapping user flows, sitemaps, and architecture.", icon: Compass },
  { step: "03", title: "Design", desc: "Crafting Figma wireframes, UI kits, and prototypes.", icon: Palette },
  { step: "04", title: "Development", desc: "Coding Next.js 15 frontend & serverless APIs.", icon: Code2 },
  { step: "05", title: "Testing", desc: "Auditing Core Web Vitals, security, and responsive UI.", icon: ShieldCheck },
  { step: "06", title: "Launch", desc: "Deploying to Vercel/AWS with zero downtime.", icon: Rocket },
  { step: "07", title: "Support", desc: "Providing SLA maintenance and performance updates.", icon: LifeBuoy },
];

export function ProcessTimeline() {
  return (
    <Band tone="paper">
      <SectionHead
        label="Proven Agency Methodology"
        icon={<Sparkles className="h-3.5 w-3.5 text-accent" />}
        title="Our 7-Step Seamless"
        accent="Execution Process."
        lead="From initial concept discovery to post-launch SLA support, our structured workflow ensures predictable quality and rapid delivery."
      />

      <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((item, idx) => {
          const IconComp = item.icon;
          const first = idx === 0;
          return (
            <li
              key={item.step}
              className={`card card-hover reveal group relative overflow-hidden p-6 ${first ? "border-t-2 !border-t-accent" : ""}`}
              style={{ ["--i" as string]: idx % 4 }}
            >
              <div className="flex items-start justify-between">
                <span className={`text-5xl font-bold tracking-tight transition-colors duration-300 ${first ? "text-accent" : "text-ink/15 group-hover:text-accent"}`}>
                  {item.step}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-paper-2 text-ink/50 transition-colors duration-300 group-hover:bg-accent/10 group-hover:text-accent">
                  <IconComp className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.desc}</p>
            </li>
          );
        })}
      </ol>
    </Band>
  );
}
