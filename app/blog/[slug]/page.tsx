import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User, Tag, Sparkles } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlugWithFallback } from "@/lib/blog";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/jsonld";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ArrowRight, Bot, Code2, Search, Zap } from "lucide-react";
import { MarkdownContent } from "@/components/blog/MarkdownContent";

interface Props {
  params: Promise<{ slug: string }>;
}

/** ISR: refresh post pages every 5 minutes so Sanity publishes show up without a redeploy. */
export const revalidate = 300;

/** Allow slugs that were not known at build time to be rendered on demand. */
export const dynamicParams = true;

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

  return (
    <div className="space-y-12 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="max-w-4xl mx-auto px-4 space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-ink/70 hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>

        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold border border-accent/25">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-heading text-ink leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center space-x-6 text-xs text-ink/70 pt-2 border-t border-ink/10">
            <div className="flex items-center space-x-2">
              <div className="relative w-8 h-8 rounded-full overflow-hidden">
                <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
              </div>
              <div>
                <div className="text-ink font-semibold">{post.author.name}</div>
                <div className="text-[10px] text-ink/60">{post.author.role}</div>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              <span>{post.publishedAt}</span>
            </div>

            <div className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>

        <div className="relative w-full h-[380px] sm:h-[450px] rounded-3xl overflow-hidden border border-ink/10">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
        </div>

        {/* Post Content */}
        <div className="text-sm sm:text-base leading-relaxed">
          <MarkdownContent content={post.content} />
        </div>

        {/* Hub-and-Spoke: Recommended Solutions Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-accent/25 space-y-4 not-prose">
          <div className="flex items-center space-x-2 text-xs font-bold text-accent uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Ready to Implement These Solutions?</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Link
              href="/services"
              className="p-4 rounded-xl glass-panel border border-ink/10 hover:border-accent/50 transition-[color,background-color,border-color,transform,opacity,box-shadow] flex items-start space-x-3 group"
            >
              <div className="p-2.5 rounded-lg bg-white text-accent">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-ink group-hover:text-accent transition-colors flex items-center justify-between">
                  <span>Explore Engineering Services</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent" />
                </div>
                <p className="text-[11px] text-ink/70 mt-1">
                  Full-stack Next.js web applications, UI/UX, and growth campaigns.
                </p>
              </div>
            </Link>

            <Link
              href="/products"
              className="p-4 rounded-xl glass-panel border border-ink/10 hover:border-accent/50 transition-[color,background-color,border-color,transform,opacity,box-shadow] flex items-start space-x-3 group"
            >
              <div className="p-2.5 rounded-lg bg-white text-accent">
                <Bot className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-ink group-hover:text-accent transition-colors flex items-center justify-between">
                  <span>Explore Proprietary SaaS</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent" />
                </div>
                <p className="text-[11px] text-ink/70 mt-1">
                  Zivox Agent AI customer support & LeadSpark B2B scraping tools.
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-ink/10 flex items-center space-x-2">
          <Tag className="w-4 h-4 text-accent" />
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, i) => (
              <span key={i} className="px-3 py-1 rounded-lg bg-white border border-ink/10 text-xs text-ink/70">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      <CtaBanner />
    </div>
  );
}
