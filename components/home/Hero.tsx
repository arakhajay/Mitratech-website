"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Code2, CheckCircle2, Bot, Database, Palette, Cpu, Share2, PenTool, Target } from "lucide-react";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { TubesBackground } from "@/components/ui/TubesBackground";
import { SERVICES_DATA } from "@/constants/servicesData";
import { PRODUCTS_DATA } from "@/constants/productsData";

/* Brand-blue tube palettes; a click on the hero cycles them. */
/* The canvas is inverted then hue-rotated on the light theme: hue is kept, lightness flips.
   Pale blues here render as deep brand blues on screen. */
const PALETTES = [
  { colors: ["#BCC8FF", "#8FA3FF", "#E3E8FF"], lights: ["#AFC0FF", "#DCE3FF", "#8C9EFF", "#F0F3FF"] },
  { colors: ["#A9B8FF", "#D6DEFF", "#7E95FF"], lights: ["#C3CEFF", "#9DB0FF", "#E8ECFF", "#B6C3FF"] },
  { colors: ["#C9C3FF", "#9FB0FF", "#DEE6FF"], lights: ["#B9B4FF", "#E2E8FF", "#97A8FF", "#CFD8FF"] },
];

const svcIcon: Record<string, React.ElementType> = { Palette, Code2, Cpu, Share2, PenTool, Target };
const chips = ["100% Code Ownership", "Next.js 15 & React 19", "Sub-Second Latency", "Pune Founder Direct SLA"];

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 2600);
    return () => clearInterval(t);
  }, []);

  const activeSvc = tick % SERVICES_DATA.length;

  return (
    <>
      <section className="silk relative -mt-28 min-h-[100svh] overflow-hidden pt-28">
        {/* Original MitraTech 3D tubes animation, recolored for the light theme */}
        <TubesBackground
          className="tubes-light !absolute inset-0 !z-0 !min-h-0 bg-transparent"
          colors={PALETTES[0].colors}
          lightColors={PALETTES[0].lights}
          palettes={PALETTES}
        />
        {/* Soft wash that keeps the copy readable over the tubes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 60% 48% at 50% 34%, rgb(var(--paper) / 0.78) 0%, rgb(var(--paper) / 0.35) 55%, transparent 100%)",
          }}
        />

        <div className="pointer-events-none relative z-[2] mx-auto flex max-w-page flex-col items-center px-6 pb-16 pt-16 text-center sm:pt-24">
          <div className="pill-label rise pointer-events-auto" style={{ ["--i" as string]: 0 }}>
            <span className="ping-dot" />
            <span>Mitratech Services (OPC) Pvt Ltd • Pune Engineering Studio</span>
          </div>

          <h1 className="h-hero rise mt-8 max-w-5xl select-none" style={{ ["--i" as string]: 1 }}>
            Software Engineering & Digital Products <span className="block text-accent">Built for Scale.</span>
          </h1>

          <p className="lead rise mt-7 max-w-2xl select-none" style={{ ["--i" as string]: 2 }}>
            We engineer enterprise Next.js 15 platforms, custom SaaS architectures, and high-ROI conversion engines with 95+ Core Web Vitals and zero vendor lock-in.
          </p>

          <div className="rise pointer-events-auto mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" style={{ ["--i" as string]: 3 }}>
            <button onClick={() => setIsModalOpen(true)} className="btn btn-sweep w-full sm:w-auto">
              <span>Book Engineering Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link href="/services" className="btn btn-ghost w-full sm:w-auto">
              <Code2 className="h-4 w-4 text-accent" />
              <span>Explore Core Services</span>
            </Link>
          </div>

          <ul className="rise mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink/70" style={{ ["--i" as string]: 4 }}>
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{c}</span>
              </li>
            ))}
          </ul>

          {/* Product panel: the studio's services and its own SaaS products */}
          <div className="rise pointer-events-auto mt-16 w-full max-w-5xl text-left" style={{ ["--i" as string]: 6 }}>
            <div className="glass overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-ink/5 px-5 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                </div>
                <span className="font-mono text-xs text-ink/50">mitratechservices.in</span>
                <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  Pune Engineering Studio
                </span>
              </div>

              <div className="grid md:grid-cols-[220px_1fr]">
                <aside className="hidden border-r border-ink/5 p-3 md:block">
                  <div className="kicker px-3 pb-2 pt-1">Services</div>
                  <ul className="space-y-0.5">
                    {SERVICES_DATA.map((s, i) => {
                      const Icon = svcIcon[s.iconName] ?? Code2;
                      const on = i === activeSvc;
                      return (
                        <li
                          key={s.id}
                          className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors duration-500 ${
                            on ? "bg-accent/10 text-accent" : "text-ink/60"
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="truncate">{s.title}</span>
                        </li>
                      );
                    })}
                  </ul>
                </aside>

                <div className="space-y-4 p-4 sm:p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {PRODUCTS_DATA.map((p, i) => {
                      const Icon = i === 0 ? Bot : Database;
                      return (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          className="card card-hover block bg-white/80 p-4"
                        >
                          <div className="flex items-center gap-3">
                            <span className="icon-tile">
                              <Icon className="h-5 w-5" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-ink">{p.name}</div>
                              <div className="truncate text-xs text-ink/50">{p.badge}</div>
                            </div>
                          </div>
                          <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-ink/65">{p.tagline}</p>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="card bg-white/80">
                    <div className="flex items-center justify-between border-b border-ink/5 px-4 py-2.5">
                      <span className="kicker">Engineering Services Built for Precision.</span>
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold text-success">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                        Live
                      </span>
                    </div>
                    <ul className="divide-y divide-ink/5">
                      {[0, 1, 2].map((k) => {
                        const s = SERVICES_DATA[(activeSvc + k) % SERVICES_DATA.length];
                        const Icon = svcIcon[s.iconName] ?? Code2;
                        return (
                          <li key={`${s.id}-${tick}-${k}`} className="flex items-center gap-3 px-4 py-2.5" style={{ animation: `toast-in .6s var(--ease-out) ${k * 0.08}s both` }}>
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-ink/60">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[13px] font-semibold text-ink">{s.title}</div>
                              <div className="truncate text-[11px] text-ink/50">{s.shortDescription}</div>
                            </div>
                            <span className="hidden shrink-0 font-mono text-[11px] text-ink/50 sm:block">From {s.pricingStarting}</span>
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
