"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/constants/portfolioData";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHeader } from "@/components/ui/kit";
import { cn } from "@/lib/utils";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Web Apps", "E-Commerce", "Website Design", "Branding", "Google Ads"];

  const filteredProjects =
    activeCategory === "All" ? PORTFOLIO_DATA : PORTFOLIO_DATA.filter((p) => p.category === activeCategory);

  const hasProjects = PORTFOLIO_DATA.length > 0;

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Portfolio" }]}
        title="Client work"
        lead="Case studies with the client's permission, the brief, what we built and what changed."
      />

      <section className="py-16 md:py-24">
        <div className="container-page">
          {hasProjects && (
            <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-control px-3 text-[0.9375rem] transition-colors duration-short",
                    activeCategory === cat ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
                  )}
                >
                  {cat === "All" ? "All work" : cat}
                </button>
              ))}
            </div>
          )}

          {filteredProjects.length > 0 ? (
            <ul className="border-t border-rule-strong">
              {filteredProjects.map((project) => (
                <li key={project.id} className="grid gap-4 border-b border-rule-strong py-10 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-5">
                    <p className="text-sm text-muted">{project.category}, for {project.client}</p>
                    <h2 className="h-card mt-2">
                      <Link href={`/portfolio/${project.slug}`} className="hover:text-accent-deep">{project.title}</Link>
                    </h2>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-ink-2">{project.summary}</p>
                    {project.results.length > 0 && (
                      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                        {project.results.map((r) => (
                          <div key={r.label}>
                            <dt className="text-sm text-muted">{r.label}</dt>
                            <dd className="figure mt-1 text-xl text-ink">{r.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <div className="mt-6 flex flex-wrap gap-6">
                      <Link href={`/portfolio/${project.slug}`} className="link">Read the case study</Link>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
                          Live site <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-8 border-t border-rule-strong pt-10 md:grid-cols-12">
              <h2 className="h-section md:col-span-5">Case studies are being written up</h2>
              <div className="md:col-span-6 md:col-start-7">
                <p className="text-lg text-ink-2">
                  We publish a project only with the client's permission. Until then, ask us for live links and references on a call,
                  or try the two products we built and run ourselves.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn">Ask for references</Link>
                  <Link href="/products" className="btn btn-quiet">See our products</Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
