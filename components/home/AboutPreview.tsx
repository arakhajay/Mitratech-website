import React from "react";
import Link from "next/link";
import { Section, Dim } from "@/components/ui/kit";
import { COMPANY_INFO } from "@/constants/companyData";

export function AboutPreview() {
  const years = COMPANY_INFO.timeline;
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h-section">Started in Hadapsar in 2022</h2>
        </div>
        <div className="space-y-5 lg:col-span-6 lg:col-start-7">
          <p className="lead">
            {COMPANY_INFO.founder} set up {COMPANY_INFO.brandName} to build websites and web apps for businesses that want to talk to
            the person writing the code.
          </p>
          <p className="text-ink-2">
            Since then the studio has added full-stack web applications, Google Ads and social campaigns, and two products of its
            own. It is still founder-led, and still in Pune.
          </p>
          <Link href="/about" className="link inline-block">The full story</Link>
        </div>
      </div>

      <Dim
        className="mt-16 hidden md:grid"
        active={years.length - 1}
        segments={years.map((y) => ({
          tag: y.year,
          body: (
            <>
              <p className="font-medium text-ink">{y.title}</p>
              <p className="mt-1 text-sm text-ink-2">{y.description}</p>
            </>
          ),
        }))}
      />
      <ol className="mt-12 border-t border-rule md:hidden">
        {years.map((y) => (
          <li key={y.year} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-rule py-4">
            <span className="figure text-sm text-ink-2">{y.year}</span>
            <span>
              <span className="block font-medium text-ink">{y.title}</span>
              <span className="mt-1 block text-sm text-ink-2">{y.description}</span>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
