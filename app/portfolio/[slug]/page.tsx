import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/constants/portfolioData";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHeader, Section } from "@/components/ui/kit";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_DATA.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} Case Study | MitraTech`,
    description: project.summary,
    alternates: {
      canonical: `/portfolio/${slug}`,
    },
    openGraph: {
      url: `/portfolio/${slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Portfolio", href: "/portfolio" }, { name: project.title }]}
        title={project.title}
        lead={project.summary}
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <dt className="text-sm text-muted">Client</dt>
            <dd className="mt-1 text-ink">{project.client}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Work</dt>
            <dd className="mt-1 text-ink">{project.category}</dd>
          </div>
          {project.liveUrl && (
            <div>
              <dt className="text-sm text-muted">Live</dt>
              <dd className="mt-1">
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
                  Visit the site <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </dd>
            </div>
          )}
        </dl>
      </PageHeader>

      {project.thumbnail && (
        <div className="container-page pt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-panel border border-rule bg-paper-2">
            <Image src={project.thumbnail} alt={`${project.title}, screenshot`} fill className="object-cover" />
          </div>
        </div>
      )}

      {project.results.length > 0 && (
        <Section>
          <dl className="grid gap-px overflow-hidden rounded-panel border border-rule bg-rule sm:grid-cols-3">
            {project.results.map((r) => (
              <div key={r.label} className="bg-paper p-6">
                <dt className="text-sm text-muted">{r.label}</dt>
                <dd className="figure mt-2 text-3xl text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section tone="well">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="h-card">The brief</h2>
            <p className="mt-4 text-ink-2">{project.challenge}</p>
          </div>
          <div>
            <h2 className="h-card">What we built</h2>
            <p className="mt-4 text-ink-2">{project.solution}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t} className="rounded-[6px] border border-rule-strong bg-paper px-2 py-1 text-sm text-ink">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {project.testimonial && (
        <Section>
          <figure className="max-w-3xl">
            <blockquote className="text-[clamp(1.375rem,1vw+1rem,1.75rem)] leading-snug text-ink">
              “{project.testimonial.quote}”
            </blockquote>
            <figcaption className="mt-6 text-ink-2">
              {project.testimonial.author}, {project.testimonial.role} at {project.testimonial.company}
            </figcaption>
          </figure>
          <Link href="/portfolio" className="link mt-12 inline-block">All client work</Link>
        </Section>
      )}

      <CtaBanner />
    </>
  );
}
