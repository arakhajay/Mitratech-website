"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Search, Clock, ArrowRight } from "lucide-react";
import { BlogPost } from "@/types";
import { CtaBanner } from "@/components/home/CtaBanner";

interface Props {
  initialPosts: BlogPost[];
}

export function BlogClientWrapper({ initialPosts }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "AI & Products", "Development", "Design", "Marketing"];

  const filteredPosts = initialPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-16 py-10">
      {/* Hero & Search */}
      <section className="text-center max-w-4xl mx-auto px-4 space-y-6">
        <div className="inline-flex items-center space-x-2 text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-4 py-2 rounded-full border border-accent/25">
          <Sparkles className="w-4 h-4" />
          <span>Insights & Thought Leadership</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold font-heading text-ink tracking-tight">
          Software & Digital Marketing <span className="gradient-text-blue-purple">Articles.</span>
        </h1>

        <p className="text-ink/75 text-base sm:text-lg max-w-xl mx-auto">
          In-depth guides on Next.js performance, UI/UX glassmorphism, Google Ads CPA optimization, and SaaS architecture.
        </p>

        {/* Search Bar & Category Pills */}
        <div className="max-w-xl mx-auto space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-ink/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by title or keyword..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-ink/10 text-ink placeholder:text-ink/40 text-sm focus:outline-none focus:border-accent/50"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-[color,background-color,border-color,transform,opacity,box-shadow] ${
                  activeCategory === cat
                    ? "bg-ink text-white shadow-lg "
                    : "bg-white text-ink/60 hover:text-ink hover:bg-paper-2"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredPosts.length === 0 ? (
          <div className="text-center text-ink/60 py-12">No posts found</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl glass-panel border border-ink/10 overflow-hidden flex flex-col justify-between hover:border-accent/50 transition-[color,background-color,border-color,transform,opacity,box-shadow] duration-300"
              >
                <div>
                  <div className="relative w-full h-52 overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white backdrop-blur-md text-[11px] font-semibold text-accent border border-ink/10">
                      {post.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-3 text-xs text-ink/60">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-accent" />
                        <span>{post.readTime}</span>
                      </span>
                      <span>•</span>
                      <span>{post.publishedAt}</span>
                    </div>

                    <h2 className="text-lg font-bold font-heading text-ink group-hover:text-accent transition-colors leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-xs text-ink/60 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-ink/10 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="relative w-7 h-7 rounded-full overflow-hidden">
                      <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
                    </div>
                    <span className="text-xs font-medium text-ink/75">{post.author.name}</span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-accent group-hover:text-accent transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <CtaBanner />
    </div>
  );
}
