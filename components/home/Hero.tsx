"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Code2, CheckCircle2 } from "lucide-react";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { TubesBackground } from "@/components/ui/TubesBackground";

/* Brand-blue tube palettes; a click on the hero cycles them. */
/* The canvas is inverted then hue-rotated on the light theme: hue is kept, lightness flips.
   Pale blues here render as deep brand blues on screen. */
const PALETTES = [
  { colors: ["#BCC8FF", "#8FA3FF", "#E3E8FF"], lights: ["#AFC0FF", "#DCE3FF", "#8C9EFF", "#F0F3FF"] },
  { colors: ["#A9B8FF", "#D6DEFF", "#7E95FF"], lights: ["#C3CEFF", "#9DB0FF", "#E8ECFF", "#B6C3FF"] },
  { colors: ["#C9C3FF", "#9FB0FF", "#DEE6FF"], lights: ["#B9B4FF", "#E2E8FF", "#97A8FF", "#CFD8FF"] },
];

const HEAD = "Software Engineering & Digital Products".split(" ");
const ACCENT = "Built for Scale.".split(" ");
const chips = ["100% Code Ownership", "Next.js 15 & React 19", "Sub-Second Latency", "Pune Founder Direct SLA"];

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="silk relative -mt-28 flex min-h-[100svh] items-center overflow-hidden pt-28">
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
              "radial-gradient(ellipse 60% 48% at 50% 50%, rgb(var(--paper) / 0.78) 0%, rgb(var(--paper) / 0.35) 55%, transparent 100%)",
          }}
        />

        <div className="pointer-events-none relative z-[2] mx-auto flex w-full max-w-page flex-col items-center px-6 py-20 text-center">
          <div className="pill-label rise pointer-events-auto" style={{ ["--i" as string]: 0 }}>
            <span className="ping-dot" />
            <span>Mitratech Services (OPC) Pvt Ltd • Pune Engineering Studio</span>
          </div>

          <h1 className="h-hero mt-8 max-w-5xl select-none">
            {HEAD.map((w, i) => (
              <React.Fragment key={i}>
                <span className="word" style={{ ["--w" as string]: i }}>{w}</span>{" "}
              </React.Fragment>
            ))}
            <span className="block text-accent">
              {ACCENT.map((w, i) => (
                <React.Fragment key={i}>
                  <span className="word" style={{ ["--w" as string]: HEAD.length + i }}>{w}</span>
                  {i < ACCENT.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </span>
          </h1>

          <p className="lead rise mt-7 max-w-2xl select-none" style={{ ["--i" as string]: 7 }}>
            We engineer enterprise Next.js 15 platforms, custom SaaS architectures, and high-ROI conversion engines with 95+ Core Web Vitals and zero vendor lock-in.
          </p>

          <div className="rise pointer-events-auto mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" style={{ ["--i" as string]: 8 }}>
            <button onClick={() => setIsModalOpen(true)} className="btn btn-sweep w-full sm:w-auto">
              <span>Book Engineering Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link href="/services" className="btn btn-ghost w-full sm:w-auto">
              <Code2 className="h-4 w-4 text-accent" />
              <span>Explore Core Services</span>
            </Link>
          </div>

          <ul className="rise mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink/70" style={{ ["--i" as string]: 9 }}>
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
