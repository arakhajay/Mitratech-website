import React from "react";

type Tone = "paper" | "paper-2" | "white" | "silk";

const toneCls: Record<Tone, string> = {
  paper: "bg-paper",
  "paper-2": "bg-paper-2",
  white: "bg-white",
  silk: "silk",
};

export function Band({
  tone = "paper",
  id,
  className = "",
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`${toneCls[tone]} scroll-mt-28 py-20 md:py-28 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

/* Centered section head: optional pill label, a title whose `accent` tail is brand blue, and a lead. */
export function SectionHead({
  label,
  icon,
  title,
  accent,
  lead,
  align = "center",
  as: Tag = "h2",
  className = "",
}: {
  label?: React.ReactNode;
  icon?: React.ReactNode;
  title: React.ReactNode;
  accent?: React.ReactNode;
  lead?: React.ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`reveal ${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {label && (
        <span className="pill-label mb-5">
          {icon}
          {label}
        </span>
      )}
      <Tag className={Tag === "h1" ? "h-hero !text-[clamp(2.4rem,5vw,4.25rem)]" : "h-section"}>
        {title}
        {accent && (
          <>
            {" "}
            <span className="text-accent">{accent}</span>
          </>
        )}
      </Tag>
      {lead && <p className={`lead mt-5 ${center ? "mx-auto max-w-2xl" : ""}`}>{lead}</p>}
    </div>
  );
}

export function Check({ tone = "accent" }: { tone?: "accent" | "success" }) {
  return (
    <svg viewBox="0 0 20 20" className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "accent" ? "text-accent" : "text-success"}`} aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
      <path d="M6 10.5l2.5 2.5L14 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
