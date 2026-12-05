import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/kit";
import { SERVICES_DATA } from "@/constants/servicesData";

export function ServicesPreview() {
  return (
    <Section id="services" tone="well">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="h-section lg:col-span-7">Six services, each priced before we start</h2>
        <p className="lead lg:col-span-5 lg:self-end">Starting prices in rupees. A fixed quote follows the first call.</p>
      </div>

      <ul className="mt-14 border-t border-rule-strong">
        {SERVICES_DATA.map((s) => (
          <li key={s.id} className="border-b border-rule-strong">
            <Link
              href={`/services/${s.slug}`}
              className="group grid gap-2 py-6 transition-colors duration-short md:grid-cols-12 md:items-baseline md:gap-6 md:py-7"
            >
              <span className="h-card md:col-span-4 group-hover:text-accent-deep">{s.title}</span>
              <span className="text-ink-2 md:col-span-5">{s.shortDescription}</span>
              <span className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                <span className="figure text-[0.9375rem] text-ink">from {s.pricingStarting}</span>
                <ArrowRight className="h-[18px] w-[18px] text-muted transition-transform duration-short group-hover:translate-x-1 group-hover:text-ink" strokeWidth={1.5} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-ink-2">
        Not sure which one fits? <Link href="/pricing" className="link">Compare the packages</Link>
      </p>
    </Section>
  );
}
