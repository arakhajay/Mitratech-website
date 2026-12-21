"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ExternalLink, MessageCircle, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/constants/companyData";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  // Sends the address to the existing contact inbox, so a subscription is never only cosmetic.
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSending(true);
    setError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Newsletter subscriber",
          email: newsletterEmail,
          phone: "-",
          service: "Newsletter",
          message: `Subscribe ${newsletterEmail} to Digital Growth Insights.`,
        }),
      });
      if (!res.ok) throw new Error();
      setSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Mitratech Services, I would like to enquire about your digital services."
  )}`;

  const head = "mb-4 text-sm font-bold text-ink";
  const link = "text-sm text-ink/70 transition-colors duration-200 hover:text-ink";

  return (
    <footer className="silk border-t border-ink/5 pb-28 pt-16 sm:pb-24">
      <div className="container-x">
        {/* Newsletter card */}
        <div className="card grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-2">
          <div>
            <span className="kicker !text-accent">Newsletter</span>
            <h4 className="mt-2 text-2xl font-bold tracking-tight">Subscribe to Digital Growth Insights</h4>
          </div>
          <div>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-2xl bg-success/10 p-4 text-sm font-medium text-success">
                <CheckCircle2 className="h-4 w-4" />
                <span>Subscribed! Check your inbox for updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">Work email</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your work email"
                  required
                  className="field !rounded-full !px-5"
                />
                <button type="submit" disabled={sending} className="btn btn-dark shrink-0" aria-label="Subscribe to newsletter">
                  <span>Subscribe</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
            {error && <p className="mt-2 text-sm text-danger">Could not subscribe right now. Please email {COMPANY_INFO.contact.email}.</p>}
          </div>
        </div>

        <div className="grid gap-10 border-b border-ink/10 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex" aria-label="MitraTech Home">
              <Logo className="h-10 w-auto" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">{COMPANY_INFO.aboutShort}</p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
              <MessageCircle className="h-4 w-4 text-success" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <nav aria-label="Company" className="lg:col-span-2">
            <h4 className={head}>Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" className={link}>Home</Link></li>
              <li><Link href="/about" className={link}>About Us</Link></li>
              <li><Link href="/services" className={link}>Services</Link></li>
              <li><Link href="/pricing" className={link}>Pricing Plans</Link></li>
              <li><Link href="/blog" className={link}>Blog & Articles</Link></li>
              <li><Link href="/faq" className={link}>FAQs & Knowledge</Link></li>
              <li><Link href="/contact" className={link}>Contact Us</Link></li>
            </ul>
          </nav>

          <nav aria-label="SaaS Products" className="lg:col-span-3">
            <h4 className={head}>SaaS Products</h4>
            <ul className="space-y-2.5">
              <li><Link href="/products" className={`${link} font-semibold`}>Products Hub</Link></li>
              <li><Link href="/products/zivox-agent" className={link}>Zivox Agent (AI Bot)</Link></li>
              <li>
                <a href="https://www.zivoxagent.com/" target="_blank" rel="noreferrer" className={`${link} inline-flex items-center gap-1`}>
                  <span>Zivox Official App</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li className="pt-1"><Link href="/products/leadspark" className={link}>LeadSpark AI Scraper</Link></li>
              <li>
                <a href="https://leadspark-apify.vercel.app/" target="_blank" rel="noreferrer" className={`${link} inline-flex items-center gap-1`}>
                  <span>LeadSpark App</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h4 className={head}>Reach Us</h4>
            <ul className="space-y-3 text-sm text-ink/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{COMPANY_INFO.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={COMPANY_INFO.contact.telLink} className="hover:text-ink">{COMPANY_INFO.contact.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${COMPANY_INFO.contact.email}`} className="hover:text-ink">{COMPANY_INFO.contact.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{COMPANY_INFO.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-ink/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Mitratech Services (OPC) Pvt Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-ink">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ink">Terms & Conditions</Link>
            <Link href="/faq" className="hover:text-ink">FAQs</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
