"use client";

import React from "react";
import Link from "next/link";
import { Bot, Database, ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import { Band, SectionHead, Check } from "@/components/ui/section";

const PRODUCTS = [
  {
    name: "Zivox Agent",
    sub: "Autonomous AI Support Bot",
    tag: "Truth-First RAG",
    icon: Bot,
    body: "Automates up to 85% of customer support volume with zero hallucinations. Dynamically embeds verified source citations and seamlessly escalates complex requests to human teams.",
    points: [
      "Verified clickable source citations for every answer",
      "Instant 1-line script embed on any web stack",
      "WhatsApp, Slack & Zendesk multi-channel sync",
    ],
    launch: { href: "https://www.zivoxagent.com/", label: "Launch Zivox App" },
    more: "/products/zivox-agent",
  },
  {
    name: "LeadSpark AI",
    sub: "B2B Lead Generation & Scraper",
    tag: "Zero-Markup BYOK",
    icon: Database,
    body: "Extract thousands of verified phone numbers, business emails, and location data directly from Google Maps and web directories with 100% transparent direct Apify cost pricing.",
    points: [
      "Bring Your Own Key (BYOK) — Pay $0 subscription markup",
      "Deep Google Maps & business registry scraping",
      "1-Click CSV export & direct WhatsApp outreach list",
    ],
    launch: { href: "https://leadspark-apify.vercel.app/", label: "Launch LeadSpark App" },
    more: "/products/leadspark",
  },
];

export function ProductsShowcase() {
  return (
    <Band tone="paper-2">
      <SectionHead
        label="Proprietary In-House Software"
        icon={<Sparkles className="h-3.5 w-3.5 text-accent" />}
        title="Production SaaS Products"
        accent="Engineered by MitraTech."
        lead="Beyond our bespoke engineering studio, we build and operate proprietary AI & B2B automation platforms that power businesses worldwide."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {PRODUCTS.map((p, i) => {
          const Icon = p.icon;
          return (
            <article key={p.name} className="card card-hover reveal flex flex-col justify-between p-8 sm:p-10" style={{ ["--i" as string]: i }}>
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="icon-tile !h-12 !w-12 !rounded-2xl">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">{p.name}</h3>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent">{p.sub}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-paper-2 px-3 py-1 text-[11px] font-semibold text-ink/65">{p.tag}</span>
                </div>

                <p className="mt-6 leading-relaxed text-ink/70">{p.body}</p>

                <ul className="mt-6 space-y-3 text-sm font-medium text-ink/80">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-6 sm:flex-row">
                <a href={p.launch.href} target="_blank" rel="noreferrer" className="btn btn-dark w-full sm:w-auto">
                  <span>{p.launch.label}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link href={p.more} className="group flex items-center gap-1.5 text-sm font-semibold text-ink/60 transition-colors duration-200 hover:text-ink">
                  <span>Read Full Technical Architecture</span>
                  <ArrowRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="reveal mt-10 text-center">
        <Link href="/products" className="btn btn-ghost">
          <span>View All SaaS Products</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Band>
  );
}
