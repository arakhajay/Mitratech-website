"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/ui/kit";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { SERVICES_DATA } from "@/constants/servicesData";
import { PRODUCTS_DATA } from "@/constants/productsData";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", menu: "services" as const },
  { name: "Products", href: "/products", menu: "products" as const },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"services" | "products" | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = (m: "services" | "products") => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(m);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[300] bg-paper transition-colors duration-short",
          isScrolled ? "border-b border-rule" : "border-b border-transparent"
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <Wordmark />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                const base = cn(
                  "inline-flex h-10 items-center gap-1 rounded-control px-3 text-[0.9375rem] transition-colors duration-short",
                  active ? "text-ink" : "text-ink-2 hover:text-ink hover:bg-paper-2"
                );
                if (!link.menu) {
                  return (
                    <li key={link.name}>
                      <Link href={link.href} className={base} aria-current={active ? "page" : undefined}>
                        <span className={cn(active && "underline decoration-accent decoration-2 underline-offset-[10px]")}>{link.name}</span>
                      </Link>
                    </li>
                  );
                }
                const menuOpen = activeDropdown === link.menu;
                return (
                  <li
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => open(link.menu!)}
                    onMouseLeave={closeSoon}
                  >
                    <div className="flex items-center">
                      <Link href={link.href} className={cn(base, "pr-1")} aria-current={active ? "page" : undefined}>
                        <span className={cn(active && "underline decoration-accent decoration-2 underline-offset-[10px]")}>{link.name}</span>
                      </Link>
                      <button
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls={`menu-${link.menu}`}
                        aria-label={`Show ${link.name.toLowerCase()}`}
                        onClick={() => (menuOpen ? setActiveDropdown(null) : open(link.menu!))}
                        className="inline-flex h-10 w-7 items-center justify-center rounded-control text-muted hover:text-ink"
                      >
                        <ChevronDown className={cn("h-4 w-4 transition-transform duration-short", menuOpen && "rotate-180")} strokeWidth={1.5} />
                      </button>
                    </div>

                    {menuOpen && (
                      <div id={`menu-${link.menu}`} className="absolute left-0 top-full z-[100] pt-2">
                        <div className="rise w-[34rem] rounded-panel border border-rule bg-paper p-2 shadow-[0_8px_24px_oklch(20%_0.02_265/0.08)]">
                          {link.menu === "services" ? (
                            <ul className="grid grid-cols-2">
                              {SERVICES_DATA.map((s) => (
                                <li key={s.id}>
                                  <Link href={`/services/${s.slug}`} className="block rounded-control px-3 py-3 transition-colors duration-short hover:bg-paper-2">
                                    <span className="block text-[0.9375rem] font-medium text-ink">{s.title}</span>
                                    <span className="mt-1 block text-sm text-muted">From {s.pricingStarting}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <ul>
                              {PRODUCTS_DATA.map((p) => (
                                <li key={p.id} className="flex items-start justify-between gap-4 rounded-control px-3 py-3 transition-colors duration-short hover:bg-paper-2">
                                  <Link href={`/products/${p.slug}`} className="min-w-0">
                                    <span className="block text-[0.9375rem] font-medium text-ink">{p.name}</span>
                                    <span className="mt-1 block text-sm text-ink-2">{p.badge}</span>
                                  </Link>
                                  <a
                                    href={p.externalUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex shrink-0 items-center gap-1 text-sm text-muted hover:text-ink"
                                  >
                                    Open app <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setIsModalOpen(true)} className="btn btn-quiet btn-sm hidden sm:inline-flex">
              Get a quote
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-rule-strong text-ink lg:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-rule bg-paper lg:hidden">
            <nav aria-label="Mobile" className="container-page py-4">
              <ul>
                <li>
                  <Link href="/" className="flex min-h-12 items-center border-b border-rule text-lg text-ink">Home</Link>
                </li>
                {navLinks.map((link) => (
                  <li key={link.name} className="border-b border-rule">
                    <Link href={link.href} className="flex min-h-12 items-center text-lg text-ink" aria-current={isActive(link.href) ? "page" : undefined}>
                      {link.name}
                    </Link>
                    {link.menu === "services" && (
                      <ul className="pb-3">
                        {SERVICES_DATA.map((s) => (
                          <li key={s.id}>
                            <Link href={`/services/${s.slug}`} className="flex min-h-10 items-center pl-4 text-ink-2">{s.title}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    {link.menu === "products" && (
                      <ul className="pb-3">
                        {PRODUCTS_DATA.map((p) => (
                          <li key={p.id} className="flex min-h-10 items-center justify-between pl-4">
                            <Link href={`/products/${p.slug}`} className="text-ink-2">{p.name}</Link>
                            <a href={p.externalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-muted">
                              Open app <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => { setIsMobileMenuOpen(false); setIsModalOpen(true); }} className="btn btn-quiet mt-6 w-full">
                Get a quote
              </button>
            </nav>
          </div>
        )}
      </header>

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
