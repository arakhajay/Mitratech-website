"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  const components: Components = {
    a: ({ node, href, children, ...props }) => {
      if (!href) return <a {...props}>{children}</a>;

      const isInternal = href.startsWith("/") || href.includes("mitratechservices.in");
      const isExternal = !isInternal;

      return (
        <a
          href={href}
          className="text-accent hover:text-accent underline underline-offset-2 transition-colors"
          {...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...props}
        >
          {children}
        </a>
      );
    },
    h1: ({ children }) => (
      <h1 className="text-3xl sm:text-4xl font-bold text-ink mt-8 mb-4 font-heading">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-6 mb-3 font-heading">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl sm:text-2xl font-bold text-ink mt-5 mb-2 font-heading">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg sm:text-xl font-bold text-ink mt-4 mb-2 font-heading">
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p className="text-ink/75 leading-relaxed mb-4">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside space-y-2 text-ink/75 mb-4 ml-4">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside space-y-2 text-ink/75 mb-4 ml-4">
        {children}
      </ol>
    ),
    li: ({ children, className }) => {
      const isTaskListItem = className?.includes("task-list-item");
      return (
        <li className={`${isTaskListItem ? "list-none -ml-4" : ""}`}>
          {children}
        </li>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent/25 pl-4 italic text-ink/60 my-4">
        {children}
      </blockquote>
    ),
    // react-markdown v9 no longer passes `inline`: a fenced block has a language class or a newline.
    code: ({ node, className, children, ...props }: any) => {
      const isBlock = /language-/.test(className || "") || String(children).includes("\n");
      return isBlock ? (
        <code className={`block font-mono text-[13px] leading-relaxed text-ink ${className || ""}`} {...props}>
          {children}
        </code>
      ) : (
        <code className="rounded-md bg-paper-2 px-1.5 py-0.5 font-mono text-[0.875em] font-medium text-accent-deep" {...props}>
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre className="my-6 overflow-x-auto rounded-2xl border border-ink/10 bg-paper-2 p-5 text-ink">
        {children}
      </pre>
    ),
    hr: () => <hr className="border-ink/10 my-8" />,
    strong: ({ children }) => (
      <strong className="font-bold text-ink">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-ink">{children}</em>
    ),
  };

  return (
    <div className="prose max-w-none prose-pre:bg-paper-2 prose-pre:text-ink prose-code:before:content-none prose-code:after:content-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
