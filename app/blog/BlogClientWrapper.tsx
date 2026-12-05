"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types";
import { CtaBanner } from "@/components/home/CtaBanner";
import { PageHeader } from "@/components/ui/kit";
import { formatDate, cn } from "@/lib/utils";

export function BlogClientWrapper({ initialPosts }: { initialPosts: BlogPost[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "AI & Products", "Development", "Design", "Marketing"];

  const filteredPosts = initialPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const q = searchQuery.toLowerCase();
    return matchesCategory && (post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q));
  });

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Home", href: "/" }, { name: "Blog" }]}
        title="Notes from the studio"
        lead="How we build with Next.js, run our own products, and spend ad budgets carefully."
      />

      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-col gap-6 border-b border-rule-strong pb-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Topic">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-control px-3 text-[0.9375rem] transition-colors duration-short",
                    activeCategory === cat ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
                  )}
                >
                  {cat === "All" ? "All topics" : cat}
                </button>
              ))}
            </div>
            <div className="w-full md:w-72">
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="field"
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <p className="py-12 text-lg text-ink">No article matches “{searchQuery}”.</p>
          ) : (
            <ol>
              {filteredPosts.map((post) => (
                <li key={post.id} className="border-b border-rule">
                  <Link href={`/blog/${post.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                    <span className="text-sm text-muted md:col-span-2">
                      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                      <span className="block">{post.category}</span>
                    </span>
                    <span className="md:col-span-7">
                      <span className="h-card block group-hover:text-accent-deep">{post.title}</span>
                      <span className="mt-2 block text-ink-2">{post.excerpt}</span>
                    </span>
                    <span className="text-sm text-muted md:col-span-3 md:text-right">{post.readTime}</span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
