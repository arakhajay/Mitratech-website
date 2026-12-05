import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES_DATA } from "@/constants/servicesData";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHeader } from "@/components/ui/kit";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore MitraTech's 6 core services: Custom Website Design, Next.js Website Development, Web Application Development, Social Media Marketing, Graphic Design, and Google Ads PPC.",
  alternates: {
    canonical: "https://www.mitratechservices.in/services",
  },
  openGraph: {
    title: "Services | MitraTech",
    description: "Explore MitraTech's 6 core services: Custom Website Design, Next.js Website Development, Web Application Development, and Google Ads.",
    url: "https://www.mitratechservices.in/services",
    siteName: "Mitratech Services (OPC) Pvt Ltd",
    images: [
      {
        url: "https://www.mitratechservices.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "MitraTech Digital Services",
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
        title="Six services, one studio"
        lead="Design, build and grow: every service starts with a written scope and a fixed price."
      />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <ol className="border-t border-rule-strong">
            {SERVICES_DATA.map((s, i) => (
              <li key={s.id} className="grid gap-6 border-b border-rule-strong py-10 md:grid-cols-12 md:gap-8">
                <span className="figure text-sm text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:col-span-5">
                  <h2 className="h-section text-[clamp(1.5rem,1.4vw+1rem,2rem)]">
                    <Link href={`/services/${s.slug}`} className="hover:text-accent-deep">{s.title}</Link>
                  </h2>
                  <p className="figure mt-3 text-[0.9375rem] text-ink">from {s.pricingStarting}</p>
                </div>
                <div className="md:col-span-6">
                  <p className="text-ink-2">{s.shortDescription}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.subCategories.slice(0, 5).map((sub) => (
                      <li key={sub} className="rounded-[6px] border border-rule px-2 py-1 text-sm text-ink-2">{sub}</li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="link mt-6 inline-block">
                    Scope, process and FAQs for {s.title.toLowerCase()}
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
