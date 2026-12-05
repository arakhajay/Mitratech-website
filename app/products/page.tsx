import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS_DATA } from "@/constants/productsData";
import { Sparkles, ExternalLink, ArrowRight, CheckCircle2, Bot, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore MitraTech's proprietary SaaS platforms and AI automation tools including Zivox Agent (AI Customer Support) and LeadSpark AI.",
  alternates: {
    canonical: "https://www.mitratechservices.in/products",
  },
  openGraph: {
    title: "Products | MitraTech",
    description: "Explore MitraTech's proprietary SaaS platforms and AI automation tools.",
    url: "https://www.mitratechservices.in/products",
    siteName: "Mitratech Services (OPC) Pvt Ltd",
    images: [
      {
        url: "https://www.mitratechservices.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "MitraTech Proprietary SaaS Products",
      },
    ],
  },
};

const iconMap: Record<string, React.ReactNode> = {
  Bot: <Bot className="w-6 h-6 text-accent" />,
  Search: <Search className="w-6 h-6 text-accent" />,
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 bg-white text-ink relative overflow-hidden">
      {/* Background glow effects */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-4 py-2 rounded-full border border-accent/25">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MitraTech Product Labs</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold font-heading text-ink tracking-tight leading-tight">
            Proprietary SaaS <span className="gradient-text-blue-purple">& AI Platforms</span>
          </h1>

          <p className="text-ink/75 text-base sm:text-lg leading-relaxed">
            In addition to custom client engineering, MitraTech builds and operates enterprise-grade SaaS products that empower businesses to automate customer engagement and accelerate growth.
          </p>
        </div>

        {/* Products Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PRODUCTS_DATA.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl glass-panel border border-ink/10 p-6 sm:p-8 flex flex-col justify-between hover:border-accent/50 transition-[color,background-color,border-color,transform,opacity,box-shadow] duration-300 group shadow-float relative overflow-hidden"
            >
              {/* Product Card Top Info */}
              <div className="space-y-6">
                {/* Header Badge & Title */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-2xl bg-white border border-ink/10 shadow-md">
                      {iconMap[product.iconName]}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-accent tracking-wide uppercase">
                        {product.badge}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold font-heading text-ink group-hover:text-accent transition-colors">
                        {product.name}
                      </h2>
                    </div>
                  </div>

                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-accent/10 hover:bg-accent text-accent hover:text-ink border border-accent/25 text-xs font-semibold transition-[color,background-color,border-color,transform,opacity,box-shadow] shrink-0"
                  >
                    <span>Visit Product</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Thumbnail Image */}
                <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-ink/10">
                  <Image
                    src={product.heroImage}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 text-xs text-ink font-medium italic">
                    "{product.tagline}"
                  </div>
                </div>

                {/* Description & Key Highlights */}
                <p className="text-sm text-ink/75 leading-relaxed">
                  {product.fullDescription}
                </p>

                <div className="space-y-2 pt-2 border-t border-ink/10">
                  <span className="text-xs font-bold text-ink/60 uppercase tracking-wider">
                    Core Capabilities:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.keyHighlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-ink/75">
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-ink/10">
                  {product.stats.map((st, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-white border border-ink/10 text-center">
                      <div data-count className="text-base font-bold text-accent font-heading">{st.value}</div>
                      <div className="text-[10px] text-ink/60 truncate">{st.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-8 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:flex-1 py-3.5 px-5 rounded-full bg-ink hover:bg-accent text-white text-xs font-bold shadow-lg flex items-center justify-center space-x-2 transition-[color,background-color,border-color,transform,opacity,box-shadow]"
                >
                  <span>{product.ctaText}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <Link
                  href={`/products/${product.slug}`}
                  className="w-full sm:w-auto py-3.5 px-5 rounded-xl bg-white hover:bg-paper-2 border border-ink/10 text-ink hover:text-ink text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <span>Product Details</span>
                  <ArrowRight className="w-4 h-4 text-accent" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
