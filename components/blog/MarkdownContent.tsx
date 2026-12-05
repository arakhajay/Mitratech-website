"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

interface MarkdownContentProps {
  content: string;
}

/* Styling comes from the surrounding .prose-page block in globals.css. */
export function MarkdownContent({ content }: MarkdownContentProps) {
  // The page header already shows the title, so drop a leading H1 from the body.
  const body = content.replace(/^\s*#\s+[^\n]*\n/, "");

  const components: Components = {
    a: ({ node, href, children, ...props }) => {
      if (!href) return <a {...props}>{children}</a>;
      const isInternal = href.startsWith("/") || href.includes("mitratechservices.in");
      return (
        <a href={href} {...(isInternal ? {} : { target: "_blank", rel: "noopener noreferrer" })} {...props}>
          {children}
        </a>
      );
    },
    h1: ({ children }) => <h2>{children}</h2>,
    h4: ({ children }) => <h3>{children}</h3>,
  };

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {body}
    </ReactMarkdown>
  );
}
