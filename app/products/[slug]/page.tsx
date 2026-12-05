import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS_DATA } from "@/constants/productsData";
import { BLOG_POSTS } from "@/constants/blogData";
import { getBreadcrumbSchema } from "@/lib/jsonld";
import {
  Sparkles,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Brain,
  MessageSquare,
  Search,
  Key,
  FileSpreadsheet,
  Check,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS_DATA.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const url = `https://www.mitratechservices.in/products/${product.slug}`;

  return {
    title: `${product.name} | MitraTech Products`,
    description: product.shortDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${product.name} - ${product.badge} | MitraTech`,
      description: product.shortDescription,
      url: url,
      siteName: "Mitratech Services (OPC) Pvt Ltd",
      images: [{ url: "https://www.mitratechservices.in/og-image.png" }],
    },
  };
}

const featureIconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-accent" />,
  Brain: <Brain className="w-6 h-6 text-accent" />,
  MessageSquare: <MessageSquare className="w-6 h-6 text-accent" />,
  Zap: <Zap className="w-6 h-6 text-star" />,
  Search: <Search className="w-6 h-6 text-accent" />,
  Key: <Key className="w-6 h-6 text-success" />,
  CheckCircle: <CheckCircle2 className="w-6 h-6 text-accent" />,
  FileSpreadsheet: <FileSpreadsheet className="w-6 h-6 text-accent" />,
};

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "https://www.mitratechservices.in/" },
    { name: "Products", url: "https://www.mitratechservices.in/products" },
    { name: product.name, url: `https://www.mitratechservices.in/products/${product.slug}` },
  ]);

  // JSON-LD Schema for SoftwareApplication
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    operatingSystem: "Web-based",
    applicationCategory: "BusinessApplication",
    offers: {
      "@type": "Offer",
      price: product.pricingTiers ? "19.00" : "0.00",
      priceCurrency: "USD",
    },
    description: product.fullDescription,
    url: product.externalUrl,
  };

  const relatedBlog = BLOG_POSTS.find(
    (b) => b.slug.includes(slug) || (slug === "zivox-agent" && b.slug.includes("zivox")) || (slug === "leadspark" && b.slug.includes("leadspark"))
  ) || BLOG_POSTS[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen pt-28 pb-20 bg-white text-ink relative overflow-hidden">
        {/* Background Ambient Glow */}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 relative z-10">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center space-x-2 text-xs text-ink/60">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-ink transition-colors">Products</Link>
            <span>/</span>
            <span className="text-accent font-semibold">{product.name}</span>
          </div>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-bold text-accent">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{product.badge}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-bold font-heading text-ink tracking-tight leading-tight">
                {product.name}
              </h1>

              <p className="text-xl text-accent font-semibold font-heading">
                {product.tagline}
              </p>

              <p className="text-ink/75 text-base leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Call to Actions */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-ink hover:bg-accent text-white font-bold text-sm shadow-xl flex items-center justify-center space-x-2.5 transition-[color,background-color,border-color,transform,opacity,box-shadow] active:scale-95 group"
                >
                  <span>{product.ctaText}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-4 rounded-full glass-panel border border-ink/10 hover:border-ink/20 text-ink hover:text-ink font-semibold text-sm flex items-center justify-center space-x-2 transition-[color,background-color,border-color,transform,opacity,box-shadow]"
                >
                  <span>{product.secondaryCtaText}</span>
                  <ArrowRight className="w-4 h-4 text-accent" />
                </a>
              </div>

              {/* Key Highlights Checklist */}
              <div className="pt-4 space-y-2 border-t border-ink/10">
                {product.keyHighlights.map((hl, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-xs text-ink/75">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Image Frame */}
            <div className="relative w-full h-[420px] rounded-3xl overflow-hidden glass-panel border border-ink/10 shadow-float group">
              <Image
                src={product.heroImage}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-ink/10 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-ink/10 backdrop-blur-md flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-ink">{product.name} Official Web App</div>
                  <div className="text-[11px] text-accent truncate">{product.externalUrl}</div>
                </div>
                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-full bg-ink hover:bg-accent text-white text-xs font-bold transition-[color,background-color,border-color,transform,opacity,box-shadow] shrink-0"
                >
                  Open App ↗
                </a>
              </div>
            </div>
          </div>

          {/* Product Stats Banner */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-8 rounded-3xl glass-panel border border-ink/10 text-center">
            {product.stats.map((st, i) => (
              <div key={i} className="space-y-1">
                <div data-count className="text-3xl font-bold text-accent font-heading">{st.value}</div>
                <div className="text-xs text-ink/60 font-medium">{st.label}</div>
              </div>
            ))}
          </div>

          {/* Deep Feature Showcase */}
          <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="text-xs font-bold text-accent uppercase tracking-widest">Architectural Features</div>
              <h2 className="text-3xl font-bold font-heading text-ink">Engineered for High Performance</h2>
              <p className="text-sm text-ink/60">Discover how {product.name} solves complex business challenges through cutting-edge software architecture.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl glass-panel border border-ink/10 hover:border-accent/50 transition-[color,background-color,border-color,transform,opacity,box-shadow] space-y-3 group"
                >
                  <div className="p-3 rounded-xl bg-white border border-ink/10 w-fit group-hover:scale-110 transition-transform">
                    {featureIconMap[feat.icon] || <Zap className="w-6 h-6 text-accent" />}
                  </div>
                  <h3 className="text-lg font-bold font-heading text-ink group-hover:text-accent transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-ink/75 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Integrations Wall (if Zivox Agent) */}
          {product.integrations && (
            <div className="space-y-8 p-8 rounded-3xl glass-panel border border-ink/10 text-center">
              <div className="space-y-2">
                <div className="text-xs font-bold text-accent uppercase tracking-widest">Ecosystem Compatibility</div>
                <h3 className="text-2xl font-bold font-heading text-ink">Deploy Across All Your Tools</h3>
                <p className="text-xs text-ink/60 max-w-xl mx-auto">Seamlessly connect Zivox Agent with your existing messaging apps, CRMs, and store platforms.</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {product.integrations.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-xl bg-white border border-ink/10 text-xs font-semibold text-ink/75 hover:text-accent hover:border-accent/50 transition-[color,background-color,border-color,transform,opacity,box-shadow]"
                  >
                    ⚡ {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Pricing Tier Matrix (if available) */}
          {product.pricingTiers && (
            <div className="space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <div className="text-xs font-bold text-accent uppercase tracking-widest">Transparent Pricing</div>
                <h2 className="text-3xl font-bold font-heading text-ink">Select Your Plan</h2>
                <p className="text-sm text-ink/60">Start with a 7-day free trial. Cancel anytime with zero commitments.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {product.pricingTiers.map((tier, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl p-6 glass-panel border flex flex-col justify-between space-y-6 relative ${
                      tier.popular
                        ? "border-accent/25 shadow-float bg-white"
                        : "border-ink/10"
                    }`}
                  >
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-ink hover:bg-accent text-[10px] font-bold text-white uppercase tracking-wider">
                        Most Popular
                      </div>
                    )}

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-ink">{tier.name}</h3>
                        <p className="text-xs text-ink/60 mt-1">{tier.description}</p>
                      </div>

                      <div className="flex items-baseline space-x-1">
                        <span className="text-3xl font-bold text-ink font-heading">{tier.price}</span>
                        {tier.period && <span className="text-xs text-ink/60">{tier.period}</span>}
                      </div>

                      <ul className="space-y-2 pt-2 border-t border-ink/10 text-xs">
                        {tier.highlights.map((hl, i) => (
                          <li key={i} className="flex items-center space-x-2 text-ink/75">
                            <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-full py-3 rounded-xl text-xs font-bold text-center transition-[color,background-color,border-color,transform,opacity,box-shadow] ${
                        tier.popular
                          ? "bg-ink text-white shadow-md hover:brightness-110"
                          : "bg-paper-2 hover:bg-paper text-ink border border-ink/10"
                      }`}
                    >
                      {tier.ctaText}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hub-and-Spoke: Related In-Depth Guide */}
          <div className="p-8 rounded-3xl glass-panel border border-ink/10 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-accent uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Product Architecture & Strategy Guide</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold font-heading text-ink">
                  {relatedBlog.title}
                </h3>
                <p className="text-xs text-ink/60 max-w-2xl leading-relaxed">
                  {relatedBlog.excerpt}
                </p>
              </div>

              <Link
                href={`/blog/${relatedBlog.slug}`}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-accent/10 hover:bg-accent/10 text-accent border border-accent/25 text-xs font-bold shrink-0 transition-colors"
              >
                <span>Read Full Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Bottom Launch Banner */}
          <div className="silk p-10 sm:p-14 rounded-3xl border border-ink/10 text-center space-y-6 relative overflow-hidden">
            
            <div className="max-w-2xl mx-auto space-y-3 relative z-10">
              <h2 className="text-3xl font-bold font-heading text-ink">
                Ready to transform your business with {product.name}?
              </h2>
              <p className="text-sm text-ink/75">
                Launch the official product web application now or contact MitraTech engineers for custom integrations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <a
                href={product.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-ink hover:bg-accent text-white font-bold text-sm shadow-xl flex items-center justify-center space-x-2 transition-[color,background-color,border-color,transform,opacity,box-shadow]"
              >
                <span>Launch {product.name} App</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel border border-ink/10 hover:border-ink/20 text-ink font-semibold text-sm transition-[color,background-color,border-color,transform,opacity,box-shadow]"
              >
                Request Custom Integration
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
