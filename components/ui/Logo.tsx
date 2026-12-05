import React from "react";

/* The MitraTech mark and wordmark from /logo.svg, drawn for light backgrounds. */
export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Mitratech Services">
      <g transform="translate(6, 6) scale(0.85)">
        <rect x="0" y="28" width="16" height="42" rx="8" transform="rotate(-45 0 28)" fill="rgb(var(--accent))" />
        <rect x="18" y="28" width="16" height="42" rx="8" transform="rotate(-45 18 28)" fill="rgb(var(--accent))" />
        <path d="M35 15 L46 26 L46 42 L35 31 Z" fill="rgb(var(--accent))" opacity="0.3" />
        <circle cx="46" cy="42" r="8" fill="rgb(var(--accent))" />
      </g>
      <g transform="translate(62, 0)">
        <text x="0" y="32" fontFamily="var(--font-ui)" fontSize="23" fontWeight="700" fill="rgb(var(--ink))" letterSpacing="-0.6">
          mitratech
        </text>
        <text x="1" y="47" fontFamily="var(--font-ui)" fontSize="10" fontWeight="500" fill="rgb(var(--ink) / 0.55)" letterSpacing="3.5">
          SERVICES
        </text>
      </g>
    </svg>
  );
}
