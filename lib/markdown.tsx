import React from "react";
import Link from "next/link";

/* A small renderer for the blog's markdown: headings, lists, quotes, bold, links and inline code. */

function inline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const k = `${key}-${i++}`;
    if (tok.startsWith("**")) {
      out.push(<strong key={k}>{inline(tok.slice(2, -2), k)}</strong>);
    } else if (tok.startsWith("`")) {
      out.push(<code key={k}>{tok.slice(1, -1)}</code>);
    } else {
      const lm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok)!;
      const href = lm[2];
      out.push(
        href.startsWith("/") ? (
          <Link key={k} href={href}>{inline(lm[1], k)}</Link>
        ) : (
          <a key={k} href={href} target="_blank" rel="noreferrer">{inline(lm[1], k)}</a>
        )
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source, skipFirstH1 = true }: { source: string; skipFirstH1?: boolean }) {
  const lines = source.trim().split("\n");
  const blocks: React.ReactNode[] = [];
  let para: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let quote: string[] = [];
  let skipped = !skipFirstH1;
  let code: string[] | null = null;

  const flush = () => {
    const k = `b${blocks.length}`;
    if (para.length) blocks.push(<p key={k}>{inline(para.join(" "), k)}</p>);
    if (list) {
      const items = list.items.map((it, j) => <li key={j}>{inline(it, `${k}-${j}`)}</li>);
      blocks.push(list.ordered ? <ol key={k + "l"}>{items}</ol> : <ul key={k + "l"}>{items}</ul>);
    }
    if (quote.length) blocks.push(<blockquote key={k + "q"}>{inline(quote.join(" "), k)}</blockquote>);
    para = [];
    list = null;
    quote = [];
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (/^\s*```/.test(line)) {
      if (code) {
        blocks.push(<pre key={`c${blocks.length}`}><code>{code.join("\n")}</code></pre>);
        code = null;
      } else { flush(); code = []; }
      continue;
    }
    if (code) { code.push(raw); continue; }
    if (!line.trim()) { flush(); continue; }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      flush();
      if (h[1].length === 1 && !skipped) { skipped = true; continue; }
      const k = `h${blocks.length}`;
      blocks.push(h[1].length <= 2 ? <h2 key={k}>{inline(h[2], k)}</h2> : <h3 key={k}>{inline(h[2], k)}</h3>);
      continue;
    }
    if (/^(---|\*\*\*)$/.test(line.trim())) { flush(); continue; }
    const ul = /^\s*[-*]\s+(.*)$/.exec(line);
    const ol = /^\s*\d+\.\s+(.*)$/.exec(line);
    if (ul || ol) {
      const ordered = !!ol;
      if (para.length || quote.length || !list || list.ordered !== ordered) {
        flush();
        list = { ordered, items: [] };
      }
      (list as { ordered: boolean; items: string[] }).items.push((ul || ol)![1]);
      continue;
    }
    const q = /^>\s?(.*)$/.exec(line);
    if (q) { if (para.length || list) flush(); quote.push(q[1]); continue; }
    if (list) flush();
    para.push(line.trim());
  }
  flush();
  return <>{blocks}</>;
}
