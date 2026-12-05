import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS_DATA } from "@/constants/productsData";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/kit";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore MitraTech's proprietary SaaS platforms and AI automation tools including Zivox Agent (AI Customer Support) and LeadSpark AI.",
  alternates: {
    canonical: "https://www.mitratechservices.in/products",
  },
  openGraph: {
    title: "Products | MitraTech",
    description: "Explore MitraTech's proprietary SaaS platforms and AI automation tools.",
    url: "https://www.mitratechservices.in/products",
    siteName: "Mitratech Services (OPC) Pvt Ltd",
    images: [
      {
        url: "https://www.mitratechservices.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "MitraTech Proprietary SaaS Products",
      },
    ],
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Products" }]}
        title="Two products we built and run"
        lead="Alongside client work, we build and operate our own software. Both run on the same Next.js stack we use for clients."
      />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <ul className="grid gap-px overflow-hidden rounded-panel border border-rule bg-rule md:grid-cols-2">
            {PRODUCTS_DATA.map((p) => (
              <li key={p.id} className="flex flex-col bg-paper p-8 md:p-10">
                <p className="text-sm text-muted">{p.badge}</p>
                <h2 className="h-section mt-2 text-[clamp(1.75rem,1.6vw+1rem,2.25rem)]">{p.name}</h2>
                <p className="mt-4 text-lg text-ink">{p.tagline}</p>
                <p className="mt-3 text-ink-2">{p.shortDescription}</p>
                <dl className="mt-8 border-t border-rule">
                  {p.stats.map((st) => (
                    <div key={st.label} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-rule py-3 text-[0.9375rem]">
                      <dt className="text-muted">{st.label}</dt>
                      <dd className="text-ink">{st.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <Link href={`/products/${p.slug}`} className="btn btn-sm">How {p.name} works</Link>
                  <a href={p.externalUrl} target="_blank" rel="noreferrer" className="btn btn-quiet btn-sm">
                    Open the app <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
