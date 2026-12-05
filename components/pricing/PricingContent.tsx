"use client";

import React, { useState } from "react";
import { Check, Minus } from "lucide-react";
import { PRICING_PLANS, PRICING_FEATURE_MATRIX } from "@/constants/pricingData";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHeader } from "@/components/ui/kit";
import { cn } from "@/lib/utils";

function Cell({ v, lead }: { v: string | boolean; lead?: boolean }) {
  if (typeof v === "boolean") {
    return v ? (
      <Check className={cn("h-[18px] w-[18px]", lead ? "text-accent-deep" : "text-ink")} strokeWidth={1.5} aria-label="Included" />
    ) : (
      <Minus className="h-[18px] w-[18px] text-rule-strong" strokeWidth={1.5} aria-label="Not included" />
    );
  }
  return <span className="text-ink">{v}</span>;
}

export function PricingContent() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("Professional Growth");

  const openQuoteForPlan = (planName: string) => {
    setSelectedPlan(planName);
    setIsModalOpen(true);
  };

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Pricing" }]}
        title="Three packages, priced per project"
        lead="Prices in rupees, before GST. Every package becomes a written scope with fixed milestones before work starts."
      >
        <fieldset className="inline-flex rounded-control border border-rule-strong p-1">
          <legend className="sr-only">Billing</legend>
          {[
            { label: "Annual billing, save 20%", value: true },
            { label: "Monthly billing", value: false },
          ].map((o) => (
            <label key={o.label} className="relative">
              <input
                type="radio"
                name="billing"
                className="peer absolute h-px w-px opacity-0"
                checked={isAnnual === o.value}
                onChange={() => setIsAnnual(o.value)}
              />
              <span className="inline-flex min-h-10 cursor-pointer items-center rounded-[6px] px-4 text-sm text-ink-2 transition-colors duration-short peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--color-focus)]">
                {o.label}
              </span>
            </label>
          ))}
        </fieldset>
      </PageHeader>

      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid gap-px overflow-hidden rounded-panel border border-rule bg-rule md:grid-cols-3">
            {PRICING_PLANS.map((plan) => {
              const price = isAnnual ? plan.priceAnnually : plan.priceMonthly;
              const isEnterprise = plan.id === "plan-enterprise";
              return (
                <div key={plan.id} className="flex flex-col bg-paper p-6 md:p-8">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="h-card">{plan.name}</h2>
                    {plan.popular && <span className="shrink-0 whitespace-nowrap text-sm text-accent-deep">most chosen</span>}
                  </div>
                  <p className="mt-2 min-h-[3.2em] text-[0.9375rem] text-ink-2">{plan.description}</p>
                  <p className="mt-8 flex items-baseline gap-2">
                    {isEnterprise ? (
                      <>
                        <span className="text-3xl font-medium text-ink">Custom quote</span>
                      </>
                    ) : (
                      <>
                        <span className="text-4xl font-medium tabular-nums tracking-tight text-ink">₹{price.toLocaleString("en-IN")}</span>
                        <span className="text-sm text-muted">a project</span>
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">{isEnterprise ? `Usually from ₹${price.toLocaleString("en-IN")}` : plan.badge}</p>
                  <button
                    type="button"
                    onClick={() => openQuoteForPlan(plan.name)}
                    className={cn("btn mt-8 w-full", plan.popular ? "btn-accent" : "btn-quiet")}
                  >
                    {plan.ctaText}
                  </button>
                  <ul className="mt-8 space-y-3 border-t border-rule pt-6 text-[0.9375rem]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3 text-ink">
                        <Check className="mt-[3px] h-[18px] w-[18px] shrink-0 text-ink-2" strokeWidth={1.5} />
                        <span>{f}</span>
                      </li>
                    ))}
                    {plan.notIncluded.map((f) => (
                      <li key={f} className="flex gap-3 text-muted">
                        <Minus className="mt-[3px] h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-16 md:py-24">
        <div className="container-page">
          <h2 className="h-section">Compare the packages line by line</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b border-rule-strong text-sm text-muted">
                  <th className="py-4 pr-4 font-normal">Feature</th>
                  <th className="w-[18%] py-4 pr-4 font-normal">Starter</th>
                  <th className="w-[18%] py-4 pr-4 font-normal text-accent-deep">Professional</th>
                  <th className="w-[18%] py-4 font-normal">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_FEATURE_MATRIX.map((cat) => (
                  <React.Fragment key={cat.category}>
                    <tr>
                      <th colSpan={4} scope="colgroup" className="pb-2 pt-8 text-left font-medium text-ink">{cat.category}</th>
                    </tr>
                    {cat.features.map((feat) => (
                      <tr key={feat.name} className="border-t border-rule">
                        <td className="py-3 pr-4 text-ink-2">{feat.name}</td>
                        <td className="py-3 pr-4"><Cell v={feat.starter} /></td>
                        <td className="py-3 pr-4"><Cell v={feat.pro} lead /></td>
                        <td className="py-3"><Cell v={feat.enterprise} /></td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner />
      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} defaultService={selectedPlan} />
    </>
  );
}
