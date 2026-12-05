import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUCTS_DATA } from "@/constants/productsData";
import { BLOG_POSTS } from "@/constants/blogData";
import { getBreadcrumbSchema } from "@/lib/jsonld";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, Section, FactList } from "@/components/ui/kit";
import { CtaBanner } from "@/components/home/CtaBanner";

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

  const tiers = product.pricingTiers ?? [];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Products", href: "/products" }, { name: product.name }]}
        title={product.name}
        lead={product.tagline}
      >
        <div className="flex flex-wrap gap-3">
          <a href={product.externalUrl} target="_blank" rel="noreferrer" className="btn btn-accent">
            {product.ctaText} <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="lead">{product.fullDescription}</p>
            <ul className="mt-8 border-t border-rule">
              {product.keyHighlights.map((h) => (
                <li key={h} className="border-b border-rule py-3 text-ink-2">{h}</li>
              ))}
            </ul>
          </div>
          <dl className="grid content-start gap-px self-start overflow-hidden rounded-panel border border-rule bg-rule sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {product.stats.map((st) => (
              <div key={st.label} className="bg-paper p-6">
                <dt className="text-sm text-muted">{st.label}</dt>
                <dd className="mt-2 text-lg font-medium text-ink">{st.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="well">
        <h2 className="h-section">What it does</h2>
        <div className="mt-12">
          <FactList items={product.features.map((f) => ({ term: f.title, detail: f.description }))} />
        </div>
        {product.integrations && (
          <div className="mt-12">
            <h3 className="text-sm font-normal text-muted">Connects with</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.integrations.map((tool) => (
                <li key={tool} className="rounded-[6px] border border-rule-strong bg-paper px-3 py-1 text-[0.9375rem] text-ink">{tool}</li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {tiers.length > 0 && (
        <Section>
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="h-section lg:col-span-7">{product.name} plans</h2>
            <p className="lead lg:col-span-5 lg:self-end">Billed by {product.name} in US dollars. Every paid plan starts with a 7-day trial.</p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-panel border border-rule bg-rule md:grid-cols-2 xl:grid-cols-4">
            {tiers.map((t) => (
              <div key={t.name} className="flex flex-col bg-paper p-6">
                <h3 className="h-card">{t.name}{t.popular && <span className="ml-2 align-middle text-sm font-normal text-accent-deep">most chosen</span>}</h3>
                <p className="mt-1 text-sm text-ink-2">{t.description}</p>
                <p className="mt-6"><span className="figure text-3xl text-ink">{t.price}</span>{t.period && <span className="text-sm text-muted"> {t.period.replace("/", "a ")}</span>}</p>
                <ul className="mt-6 space-y-2 border-t border-rule pt-6 text-[0.9375rem] text-ink-2">
                  {t.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <a href={product.externalUrl} target="_blank" rel="noreferrer" className={`btn btn-sm mt-auto ${t.popular ? "" : "btn-quiet"}`} style={{ marginTop: "2rem" }}>
                  {t.ctaText}
                </a>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section tone="well">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted">From the blog</p>
            <Link href={`/blog/${relatedBlog.slug}`} className="h-card mt-2 block hover:text-accent-deep">{relatedBlog.title}</Link>
            <p className="mt-3 text-ink-2">{relatedBlog.excerpt}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Link href="/products" className="link">All products</Link>
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
