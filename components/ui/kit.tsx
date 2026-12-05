import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/* The MitraTech mark, redrawn flat from public/logo.svg: two capsules and a node, in the logo's blue. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 44" className={cn("h-7 w-auto shrink-0", className)} aria-hidden="true">
      <g transform="translate(2 -2) scale(0.78)">
        <rect x="0" y="28" width="16" height="42" rx="8" transform="rotate(-45 0 28)" fill="var(--color-accent)" />
        <rect x="18" y="28" width="16" height="42" rx="8" transform="rotate(-45 18 28)" fill="var(--color-accent)" />
        <circle cx="46" cy="42" r="8" fill="var(--color-accent)" />
      </g>
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="MitraTech home" className={cn("inline-flex items-center gap-2 rounded-control", className)}>
      <LogoMark />
      <span className="font-display text-[1.1875rem] font-semibold tracking-[-0.02em] text-ink">mitratech</span>
    </Link>
  );
}

/* The opening of every inner page: a breadcrumb that is real navigation, the title, one line. */
export function PageHeader({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: { name: string; href?: string }[];
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="border-b border-rule">
      <div className="container-page pt-12 pb-16 md:pt-20 md:pb-20">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {c.href ? (
                  <Link href={c.href} className="link-quiet text-ink-2">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="display">{title}</h1>
          </div>
          {(lead || children) && (
            <div className="lg:col-span-5 space-y-6">
              {lead && <p className="lead">{lead}</p>}
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function Section({
  id,
  className,
  children,
  tone = "paper",
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  tone?: "paper" | "well";
}) {
  return (
    <section id={id} className={cn("py-20 md:py-28", tone === "well" && "bg-paper-2", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/* The signature: a dimension line that measures a real sequence (steps, years). */
export function Dim({
  segments,
  active,
  className,
}: {
  segments: { tag: string; body?: React.ReactNode }[];
  active?: number;
  className?: string;
}) {
  return (
    <ol className={cn("dim", className)}>
      {segments.map((s, i) => (
        <li key={s.tag} className="dim-seg" data-on={active === i ? "true" : undefined}>
          <span className="dim-tag">{s.tag}</span>
          {i === segments.length - 1 && <span className="dim-end" aria-hidden="true" />}
          {s.body && <div className="pr-4 pt-4">{s.body}</div>}
        </li>
      ))}
    </ol>
  );
}

/* A definition list in two columns between hairlines: for facts and features. */
export function FactList({ items, cols = 2 }: { items: { term: string; detail: string }[]; cols?: 2 | 3 }) {
  return (
    <dl className={cn("grid gap-x-10 border-t border-rule", cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {items.map((it) => (
        <div key={it.term} className="border-b border-rule py-6">
          <dt className="font-medium text-ink">{it.term}</dt>
          <dd className="mt-2 text-ink-2">{it.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
