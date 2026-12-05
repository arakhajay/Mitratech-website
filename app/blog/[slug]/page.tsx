import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBlogPosts, getBlogPostBySlugWithFallback } from "@/lib/blog";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/jsonld";
import { CtaBanner } from "@/components/home/CtaBanner";
import { MarkdownContent } from "@/components/blog/MarkdownContent";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlugWithFallback(slug);
  if (!post) return { title: "Post Not Found" };

  const url = `https://www.mitratechservices.in/blog/${slug}`;

  return {
    title: `${post.title} | MitraTech Blog`,
    description: post.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${post.title} | MitraTech`,
      description: post.excerpt,
      url: url,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlugWithFallback(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = getArticleSchema(post);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "https://www.mitratechservices.in/" },
    { name: "Blog", url: "https://www.mitratechservices.in/blog" },
    { name: post.title, url: `https://www.mitratechservices.in/blog/${post.slug}` },
  ]);
  const more = (await getAllBlogPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article>
        <header className="border-b border-rule">
          <div className="container-page pb-12 pt-12 md:pb-16 md:pt-20">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
              <Link href="/blog" className="link-quiet text-ink-2">Blog</Link>
              <span aria-hidden="true"> / </span>
              <span>{post.category}</span>
            </nav>
            <h1 className="max-w-[24ch] text-[clamp(2rem,3vw+1rem,3.5rem)] leading-[1.06] tracking-[-0.025em]">{post.title}</h1>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-[0.9375rem]">
              <div>
                <dt className="text-sm text-muted">Written by</dt>
                <dd className="mt-1 text-ink">{post.author.name}, {post.author.role.replace(", MitraTech", "")}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Published</dt>
                <dd className="mt-1 text-ink"><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Reading time</dt>
                <dd className="mt-1 text-ink">{post.readTime}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="container-page grid gap-12 py-16 lg:grid-cols-12">
          <div className="prose-page lg:col-span-8">
            <MarkdownContent content={post.content} />
          </div>
          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="lg:sticky lg:top-24 space-y-8">
              <div>
                <h2 className="text-sm font-normal text-muted">Tags</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li key={tag} className="rounded-[6px] border border-rule px-2 py-1 text-sm text-ink-2">{tag}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-rule pt-6">
                <p className="text-ink">Want this built for you?</p>
                <ul className="mt-3 space-y-2">
                  <li><Link href="/services" className="link">Our services</Link></li>
                  <li><Link href="/products" className="link">Zivox Agent and LeadSpark</Link></li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-rule bg-paper-2 py-16">
        <div className="container-page">
          <h2 className="h-card">More from the blog</h2>
          <ul className="mt-6 border-t border-rule">
            {more.map((p) => (
              <li key={p.slug} className="border-b border-rule">
                <Link href={`/blog/${p.slug}`} className="flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8">
                  <span className="text-lg text-ink hover:text-accent-deep">{p.title}</span>
                  <span className="shrink-0 text-sm text-muted">{p.readTime}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
