import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/ui/kit";
import { COMPANY_INFO } from "@/constants/companyData";
import { SERVICES_DATA } from "@/constants/servicesData";
import { PRODUCTS_DATA } from "@/constants/productsData";

export function Footer() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Mitratech Services, I would like to enquire about your digital services."
  )}`;
  const year = new Date().getFullYear();

  const col = "space-y-3 text-[0.9375rem]";
  const head = "mb-4 text-sm font-medium text-muted";

  return (
    <footer className="border-t border-rule bg-paper-2">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4 space-y-5">
          <Wordmark />
          <p className="max-w-xs text-ink-2">
            A founder-led software studio in Hadapsar, Pune. Registered as {COMPANY_INFO.name}.
          </p>
          <ul className="space-y-2 text-[0.9375rem]">
            <li>
              <a href={COMPANY_INFO.contact.telLink} className="link-quiet figure text-[0.9375rem]">{COMPANY_INFO.contact.phone}</a>
            </li>
            <li>
              <a href={`mailto:${COMPANY_INFO.contact.email}`} className="link-quiet">{COMPANY_INFO.contact.email}</a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="link-quiet">WhatsApp</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Company" className="md:col-span-2">
          <h2 className={head}>Company</h2>
          <ul className={col}>
            <li><Link href="/" className="link-quiet">Home</Link></li>
            <li><Link href="/about" className="link-quiet">About</Link></li>
            <li><Link href="/pricing" className="link-quiet">Pricing</Link></li>
            <li><Link href="/blog" className="link-quiet">Blog</Link></li>
            <li><Link href="/blog" className="link-quiet">Blog</Link></li>
            <li><Link href="/faq" className="link-quiet">FAQ</Link></li>
            <li><Link href="/contact" className="link-quiet">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Services" className="md:col-span-3">
          <h2 className={head}><Link href="/services" className="link-quiet text-muted">Services</Link></h2>
          <ul className={col}>
            {SERVICES_DATA.map((s) => (
              <li key={s.id}><Link href={`/services/${s.slug}`} className="link-quiet">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products" className="md:col-span-3">
          <h2 className={head}><Link href="/products" className="link-quiet text-muted">Products</Link></h2>
          <ul className={col}>
            {PRODUCTS_DATA.map((p) => (
              <li key={p.id} className="flex items-center gap-3">
                <Link href={`/products/${p.slug}`} className="link-quiet">{p.name}</Link>
                <a href={p.externalUrl} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`} className="text-muted hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-2">
            {COMPANY_INFO.contact.address}
            <br />
            {COMPANY_INFO.contact.hours}
          </p>
        </nav>
      </div>

      <div className="border-t border-rule">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {COMPANY_INFO.name}</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="link-quiet text-muted">Privacy</Link></li>
            <li><Link href="/terms" className="link-quiet text-muted">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
