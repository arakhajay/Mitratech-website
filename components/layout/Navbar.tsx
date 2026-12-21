"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Palette,
  Code2,
  Cpu,
  Share2,
  PenTool,
  Target,
  ArrowRight,
  Bot,
  Search,
  ExternalLink,
} from "lucide-react";
import { QuickConsultModal } from "@/components/ui/QuickConsultModal";
import { Logo } from "@/components/ui/Logo";
import { SERVICES_DATA } from "@/constants/servicesData";
import { PRODUCTS_DATA } from "@/constants/productsData";

const icon = "w-[18px] h-[18px]";
const iconMap: Record<string, React.ReactNode> = {
  Palette: <Palette className={icon} />,
  Code2: <Code2 className={icon} />,
  Cpu: <Cpu className={icon} />,
  Share2: <Share2 className={icon} />,
  PenTool: <PenTool className={icon} />,
  Target: <Target className={icon} />,
  Bot: <Bot className={icon} />,
  Search: <Search className={icon} />,
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services", hasDropdown: "services" },
    { name: "Products", href: "/products", hasDropdown: "products" },
    { name: "Pricing", href: "/pricing" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkCls = (active: boolean) =>
    `relative flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      active ? "text-ink" : "text-ink/80 hover:text-ink"
    }`;
  const underline = (active: boolean) =>
    active ? <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" /> : null;

  return (
    <>
      <header className="nav-in fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
        <div
          className={`glass mx-auto flex max-w-page items-center justify-between rounded-full py-2 pl-5 pr-2.5 transition-shadow duration-300 ${
            isScrolled ? "shadow-float" : ""
          }`}
        >
          <Link href="/" className="flex items-center py-1" aria-label="MitraTech Home">
            <Logo className="h-9 w-auto" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center lg:flex" aria-label="Main">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              if (link.hasDropdown === "services") {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown("services")}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link href="/services" className={linkCls(active)} aria-expanded={activeDropdown === "services"}>
                      <span>{link.name}</span>
                      <ChevronDown className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${activeDropdown === "services" ? "rotate-180" : ""}`} />
                      {underline(active)}
                    </Link>

                    {activeDropdown === "services" && (
                      <div className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-4">
                        <div className="menu-panel rise grid grid-cols-2 gap-1 rounded-3xl p-3">
                          {SERVICES_DATA.map((service) => (
                            <Link
                              key={service.id}
                              href={`/services/${service.slug}`}
                              onClick={() => setActiveDropdown(null)}
                              className="group flex items-start gap-3 rounded-2xl p-3 transition-colors duration-200 hover:bg-paper-2"
                            >
                              <span className="icon-tile shrink-0">{iconMap[service.iconName]}</span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center justify-between text-sm font-bold text-ink">
                                  <span className="truncate">{service.title}</span>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                                </span>
                                <span className="mt-0.5 line-clamp-2 block text-[13px] leading-relaxed text-ink/70">{service.shortDescription}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (link.hasDropdown === "products") {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown("products")}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link href="/products" className={linkCls(active)} aria-expanded={activeDropdown === "products"}>
                      <span>{link.name}</span>
                      <span className="rounded-full bg-accent/10 px-1.5 py-px text-[9px] font-bold text-accent">NEW</span>
                      <ChevronDown className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${activeDropdown === "products" ? "rotate-180" : ""}`} />
                      {underline(active)}
                    </Link>

                    {activeDropdown === "products" && (
                      <div className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-4">
                        <div className="menu-panel rise space-y-2 rounded-3xl p-3">
                          <div className="kicker px-3 pt-2">Proprietary SaaS Solutions</div>
                          {PRODUCTS_DATA.map((product) => (
                            <div key={product.id} className="group flex items-center justify-between rounded-2xl p-3 transition-colors duration-200 hover:bg-paper-2">
                              <Link
                                href={`/products/${product.slug}`}
                                onClick={() => setActiveDropdown(null)}
                                className="flex flex-1 items-start gap-3"
                              >
                                <span className="icon-tile shrink-0">{iconMap[product.iconName]}</span>
                                <span>
                                  <span className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-ink">{product.name}</span>
                                    <span className="rounded-full bg-paper-2 px-2 py-0.5 text-[10px] font-semibold text-ink/70">{product.badge}</span>
                                  </span>
                                  <span className="mt-0.5 line-clamp-1 block text-[13px] text-ink/70">{product.shortDescription}</span>
                                </span>
                              </Link>
                              <a
                                href={product.externalUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="ml-3 shrink-0 rounded-full p-2 text-ink/60 transition-colors duration-200 hover:bg-ink hover:text-white"
                                title={`Visit ${product.name} Official Website`}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            </div>
                          ))}
                          <div className="flex items-center justify-between border-t border-ink/10 px-3 pb-1 pt-3">
                            <Link
                              href="/products"
                              onClick={() => setActiveDropdown(null)}
                              className="flex items-center gap-1 text-xs font-bold text-accent hover:text-accent-deep"
                            >
                              <span>Explore All SaaS Products</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            <span className="text-[10px] text-ink/60">Mitratech Services (OPC) Pvt Ltd</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link key={link.name} href={link.href} className={linkCls(active)}>
                  {link.name}
                  {underline(active)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn btn-sweep btn-sm hidden sm:inline-flex">
              Get Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-full bg-paper-2 p-2.5 text-ink lg:hidden"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="menu-panel rise mx-auto mt-2 max-h-[80vh] max-w-page overflow-y-auto rounded-3xl p-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-base font-medium ${isActive(link.href) ? "bg-paper-2 text-ink" : "text-ink/80 hover:bg-paper-2"}`}
                  >
                    {link.name}
                  </Link>

                  {link.hasDropdown === "services" && (
                    <div className="space-y-0.5 py-1 pl-4 pr-2">
                      {SERVICES_DATA.map((srv) => (
                        <Link
                          key={srv.id}
                          href={`/services/${srv.slug}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink/70 hover:bg-paper-2 hover:text-ink"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          <span>{srv.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {link.hasDropdown === "products" && (
                    <div className="space-y-1 py-1 pl-4 pr-2">
                      {PRODUCTS_DATA.map((prod) => (
                        <div key={prod.id} className="flex items-center justify-between rounded-xl bg-paper-2 px-3 py-2">
                          <Link
                            href={`/products/${prod.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-sm font-semibold text-ink"
                          >
                            {prod.name}
                          </Link>
                          <a
                            href={prod.externalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 text-xs text-ink/65 hover:text-accent"
                          >
                            <span>Launch</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="border-t border-ink/10 pt-4">
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-dark w-full">
                  Get Free Consultation
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <QuickConsultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
