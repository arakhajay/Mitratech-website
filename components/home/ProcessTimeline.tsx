import React from "react";
import { Section, Dim } from "@/components/ui/kit";

const steps = [
  { title: "Discovery", desc: "Goals, audience and technical needs." },
  { title: "Planning", desc: "User flows, sitemap and architecture." },
  { title: "Design", desc: "Wireframes, UI kit and a clickable prototype in Figma." },
  { title: "Development", desc: "Next.js front end and serverless APIs." },
  { title: "Testing", desc: "Core Web Vitals, security and every screen size." },
  { title: "Launch", desc: "Deployed to Vercel or AWS without downtime." },
  { title: "Support", desc: "Maintenance and performance updates under a plan." },
];

export function ProcessTimeline() {
  return (
    <Section id="process">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="h-section lg:col-span-7">Seven steps from brief to support</h2>
        <p className="lead lg:col-span-5 lg:self-end">You see a staging link from step four onward.</p>
      </div>

      <Dim
        className="mt-16 hidden lg:grid"
        active={3}
        segments={steps.map((s, i) => ({
          tag: String(i + 1).padStart(2, "0"),
          body: (
            <>
              <p className="font-medium text-ink">{s.title}</p>
              <p className="mt-1 text-sm text-ink-2">{s.desc}</p>
            </>
          ),
        }))}
      />

      <ol className="mt-12 border-t border-rule lg:hidden">
        {steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-rule py-4">
            <span className="figure text-sm text-ink-2">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="block font-medium text-ink">{s.title}</span>
              <span className="mt-1 block text-sm text-ink-2">{s.desc}</span>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
