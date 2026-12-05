import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY_INFO } from "@/constants/companyData";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHeader, Section, Dim, FactList } from "@/components/ui/kit";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Mitratech Services (OPC) Pvt Ltd, our founder Ajay Arakh, mission, core principles, and digital engineering capabilities based in Pune, India.",
  alternates: {
    canonical: "https://www.mitratechservices.in/about",
  },
  openGraph: {
    title: "About Us | MitraTech",
    description: "Learn about Mitratech Services (OPC) Pvt Ltd, our founder Ajay Arakh, mission, and digital engineering capabilities based in Pune, India.",
    url: "https://www.mitratechservices.in/about",
    siteName: "Mitratech Services (OPC) Pvt Ltd",
    images: [
      {
        url: "https://www.mitratechservices.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "About Mitratech Services (OPC) Pvt Ltd",
      },
    ],
  },
};

export default function AboutPage() {
  const years = COMPANY_INFO.timeline;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "About" }]}
        title="A small studio in Hadapsar, run by its founder"
        lead={COMPANY_INFO.aboutLong}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm text-muted">{COMPANY_INFO.founderRole}</p>
            <h2 className="h-section mt-2">{COMPANY_INFO.founder}</h2>
            <p className="mt-2 text-ink-2">Pune, Maharashtra</p>
          </div>
          <div className="space-y-5 lg:col-span-7 lg:col-start-6">
            <p className="lead">
              Ajay runs every project himself, from the first call to the handover, with the designers and developers who build it.
            </p>
            <p className="text-ink-2">
              There are no account managers in between. You talk to the people writing the code, and you get the code, the Figma files
              and the accounts in your name at the end.
            </p>
            <dl className="grid grid-cols-2 border-t border-rule pt-2">
              <div className="py-4 pr-4">
                <dt className="text-sm text-muted">Registered as</dt>
                <dd className="mt-1 text-ink">One Person Company, Govt. of India</dd>
              </div>
              <div className="border-l border-rule py-4 pl-4">
                <dt className="text-sm text-muted">Support hours</dt>
                <dd className="mt-1 text-ink">{COMPANY_INFO.contact.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="well">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="h-section lg:col-span-4">How we work</h2>
          <div className="lg:col-span-8">
            <FactList items={COMPANY_INFO.values.map((v) => ({ term: v.title, detail: v.description }))} />
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="h-section">Five years, year by year</h2>
        <Dim
          className="mt-14 hidden md:grid"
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
        <ol className="mt-10 border-t border-rule md:hidden">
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
        <p className="mt-12 text-ink-2">
          See what we offer on the <Link href="/services" className="link">services page</Link>, or try one of{" "}
          <Link href="/products" className="link">our products</Link>.
        </p>
      </Section>

      <CtaBanner />
    </>
  );
}
