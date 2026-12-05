import React from "react";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { Section } from "@/components/ui/kit";

/* The two products, each shown doing its one job. Sample data only: example names and example.com addresses. */

function ZivoxPreview() {
  return (
    <div className="rounded-panel border border-rule bg-[oklch(99.4%_0.002_85)] p-5 sm:p-6" aria-label="Zivox Agent answering a customer, sample conversation">
      <div className="flex items-center justify-between border-b border-rule pb-4">
        <p className="text-sm font-medium text-ink">Example Store assistant</p>
        <p className="text-sm text-muted">Trained on 3 documents</p>
      </div>
      <div className="space-y-4 pt-5">
        <div className="ml-auto max-w-[80%] rounded-card rounded-br-[4px] bg-paper-3 px-4 py-3 text-[0.9375rem] text-ink">
          Do you deliver to Nashik, and how long does it take?
        </div>
        <div className="max-w-[88%] rounded-card rounded-bl-[4px] border border-rule bg-paper px-4 py-3">
          <p className="text-[0.9375rem] text-ink">
            Yes. Orders to Nashik ship the next working day and arrive in 3 to 5 days.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-[6px] border border-accent bg-accent-wash px-2 py-1 text-sm text-accent-deep">
            <FileText className="h-4 w-4" strokeWidth={1.5} />
            shipping-policy.pdf, page 2
          </p>
        </div>
        <div className="ml-auto max-w-[80%] rounded-card rounded-br-[4px] bg-paper-3 px-4 py-3 text-[0.9375rem] text-ink">
          Can I change the address after ordering?
        </div>
        <p className="text-sm text-muted">Writing an answer from returns-and-changes.pdf…</p>
      </div>
    </div>
  );
}

const leads = [
  { name: "Example Dental Care", area: "Baner", email: "hello@example.com", rating: "4.8" },
  { name: "Example Smile Clinic", area: "Kothrud", email: "desk@example.com", rating: "4.6" },
  { name: "Example Family Dentist", area: "Hadapsar", email: "info@example.com", rating: "4.7" },
  { name: "Example Ortho Studio", area: "Viman Nagar", email: "care@example.com", rating: "4.5" },
];

function LeadSparkPreview() {
  return (
    <div className="rounded-panel border border-rule bg-[oklch(99.4%_0.002_85)] p-5 sm:p-6" aria-label="LeadSpark search results, sample data">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <p className="text-sm text-ink">
          <span className="text-muted">Search</span> dentists in Pune
        </p>
        <p className="text-sm text-muted">Google Maps, via your Apify key</p>
      </div>
      <table className="mt-2 w-full text-left text-[0.9375rem]">
        <thead>
          <tr className="text-sm text-muted">
            <th className="py-3 pr-3 font-normal">Business</th>
            <th className="hidden py-3 pr-3 font-normal sm:table-cell">Area</th>
            <th className="py-3 pr-3 font-normal">Email</th>
            <th className="py-3 text-right font-normal">Rating</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l, i) => (
            <tr key={l.name} className={`border-t border-rule ${i === 0 ? "bg-accent-wash" : ""}`}>
              <td className="py-3 pr-3 text-ink">{l.name}</td>
              <td className="hidden py-3 pr-3 text-ink-2 sm:table-cell">{l.area}</td>
              <td className="py-3 pr-3 text-ink-2">{l.email}</td>
              <td className="figure py-3 text-right text-ink-2">{l.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex items-center justify-between border-t border-rule pt-4 text-sm">
        <span className="text-muted">4 of 4 shown</span>
        <span className="text-ink">Export CSV</span>
      </div>
    </div>
  );
}

export function ProductsShowcase() {
  return (
    <Section id="products">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="h-section lg:col-span-7">Two products we built and still run</h2>
        <p className="lead lg:col-span-5 lg:self-end">
          The same stack we use for client work, tested every day by our own customers.
        </p>
      </div>

      <div className="mt-16 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ZivoxPreview />
        </div>
        <div className="lg:col-span-5 lg:pl-6">
          <h3 className="h-card">Zivox Agent</h3>
          <p className="mt-3 text-ink-2">
            A support chatbot trained on your website, PDFs and Notion pages. Every answer links the page it came from, and it hands
            hard questions to a person.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://www.zivoxagent.com/" target="_blank" rel="noreferrer" className="btn btn-quiet btn-sm">
              Open zivoxagent.com <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <Link href="/products/zivox-agent" className="btn btn-quiet btn-sm border-transparent">
              How it works
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-20 grid items-center gap-10 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5 lg:pr-6">
          <h3 className="h-card">LeadSpark AI</h3>
          <p className="mt-3 text-ink-2">
            Finds businesses on Google Maps and directories, cleans the emails and phone numbers, and exports a list. It runs on your
            own Apify key, so you pay Apify's rate with no markup.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://leadspark-apify.vercel.app/" target="_blank" rel="noreferrer" className="btn btn-quiet btn-sm">
              Open LeadSpark <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <Link href="/products/leadspark" className="btn btn-quiet btn-sm border-transparent">
              How it works
            </Link>
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-7">
          <LeadSparkPreview />
        </div>
      </div>
    </Section>
  );
}
