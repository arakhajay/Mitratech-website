import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/constants/servicesData";
import { BLOG_POSTS } from "@/constants/blogData";
import { getServiceSchema, getFAQSchema, getBreadcrumbSchema } from "@/lib/jsonld";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHeader, Section, Dim, FactList } from "@/components/ui/kit";
import { FaqList } from "@/components/home/FaqPreview";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_DATA.map((srv) => ({
    slug: srv.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  const url = `https://www.mitratechservices.in/services/${service.slug}`;

  return {
    title: `${service.title} Services`,
    description: service.shortDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${service.title} | MitraTech`,
      description: service.shortDescription,
      url: url,
      siteName: "Mitratech Services (OPC) Pvt Ltd",
      images: [
        {
          url: "https://www.mitratechservices.in/og-image.png",
          width: 1200,
          height: 630,
          alt: `${service.title} - MitraTech`,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const serviceSchema = getServiceSchema(service.title, service.fullDescription);
  const faqSchema = getFAQSchema(service.faqs);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "https://www.mitratechservices.in/" },
    { name: "Services", url: "https://www.mitratechservices.in/services" },
    { name: service.title, url: `https://www.mitratechservices.in/services/${service.slug}` },
  ]);

  // Related articles for hub-and-spoke linking
  const relatedBlogs = BLOG_POSTS.slice(0, 3);
  const others = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: service.title }]}
        title={service.title}
        lead={service.fullDescription}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/contact" className="btn btn-accent">Request a proposal</Link>
          <p className="figure text-[0.9375rem] text-ink">from {service.pricingStarting}</p>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">What you get</h2>
            <ul className="mt-8 space-y-2">
              {service.subCategories.map((sub) => (
                <li key={sub} className="text-ink-2">{sub}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FactList items={service.features.map((f) => ({ term: f.title, detail: f.description }))} />
          </div>
        </div>
      </Section>

      <Section tone="well">
        <h2 className="h-section">How the work runs</h2>
        <Dim
          className="mt-14 hidden lg:grid"
          segments={service.process.map((p) => ({
            tag: String(p.step).padStart(2, "0"),
            body: (
              <>
                <p className="font-medium text-ink">{p.title}</p>
                <p className="mt-1 text-sm text-ink-2">{p.description}</p>
              </>
            ),
          }))}
        />
        <ol className="mt-10 border-t border-rule lg:hidden">
          {service.process.map((p) => (
            <li key={p.step} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-rule py-4">
              <span className="figure text-sm text-ink-2">{String(p.step).padStart(2, "0")}</span>
              <span>
                <span className="block font-medium text-ink">{p.title}</span>
                <span className="mt-1 block text-sm text-ink-2">{p.description}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h-section">Why it pays off</h2>
            <ul className="mt-8 border-t border-rule">
              {service.benefits.map((b) => (
                <li key={b} className="border-b border-rule py-4 text-ink-2">{b}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="h-section">Tools we use</h2>
            <table className="mt-8 w-full text-left">
              <thead>
                <tr className="text-sm text-muted">
                  <th className="pb-3 font-normal">Tool</th>
                  <th className="pb-3 font-normal">Used for</th>
                </tr>
              </thead>
              <tbody>
                {service.techStack.map((t) => (
                  <tr key={t.name} className="border-t border-rule">
                    <td className="py-3 pr-4 text-ink">{t.name}</td>
                    <td className="py-3 text-ink-2">{t.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section tone="well">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="h-section lg:col-span-4">Questions about {service.title.toLowerCase()}</h2>
          <div className="lg:col-span-8">
            <FaqList items={service.faqs.map((f, i) => ({ id: `${service.slug}-${i}`, question: f.question, answer: f.answer }))} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="h-card">Further reading</h2>
            <ul className="mt-4 border-t border-rule">
              {relatedBlogs.map((blog) => (
                <li key={blog.slug} className="border-b border-rule">
                  <Link href={`/blog/${blog.slug}`} className="block py-4 text-ink hover:text-accent-deep">{blog.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="h-card">Other services</h2>
            <ul className="mt-4 border-t border-rule">
              {others.map((s) => (
                <li key={s.slug} className="border-b border-rule">
                  <Link href={`/services/${s.slug}`} className="flex items-baseline justify-between gap-4 py-4 text-ink hover:text-accent-deep">
                    <span>{s.title}</span>
                    <span className="figure text-sm text-muted">from {s.pricingStarting}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
