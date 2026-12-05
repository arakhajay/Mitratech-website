import React from "react";
import { Section, FactList } from "@/components/ui/kit";

const standards = [
  { term: "You own everything", detail: "Source code, Figma files and accounts are handed over in your name. No lock-in." },
  { term: "Fast pages as a target", detail: "We build for a 95+ Core Web Vitals score: server rendering, compressed images, no layout shift." },
  { term: "Next.js 15 and React 19", detail: "Strict TypeScript and Server Components, the stack we also run our own products on." },
  { term: "Talk to the founder", detail: "Ajay Arakh is on every project, with no account managers in between." },
  { term: "Two-week sprints", detail: "A staging link you can click through at the end of every sprint." },
  { term: "Fixed milestones", detail: "A written scope and price per milestone, so there are no surprise change orders." },
];

export function WhyChooseUs() {
  return (
    <Section id="standards" tone="well">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h-section">What every project includes</h2>
          <p className="mt-5 text-ink-2">The same six terms, whatever the size of the job.</p>
        </div>
        <div className="lg:col-span-8">
          <FactList items={standards} />
        </div>
      </div>
    </Section>
  );
}
