"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/* Blocks that get an entrance. The outermost match wins, so a card moves as one piece and
   its heading does not animate a second time inside it. */
const CANDIDATES = [
  "h1", "h2", "h3", "h4", "p", "li", "img", "figure", "video", "table", "form", "blockquote", "pre",
  ".btn", ".card", ".glass", ".glass-panel", ".pill-label", ".kicker",
  "[class*='rounded-2xl']", "[class*='rounded-3xl']",
].join(",");
const SKIP_INSIDE = "header, nav, .fixed, [role='dialog'], [data-no-reveal], .rise";
const DONE_OR_PENDING = "[data-rv], [data-rv-done], .reveal";

function kindOf(el: Element): string {
  if (el.matches("img, figure, video")) return "media";
  if (el.matches(".card, .glass, .glass-panel, [class*='rounded-2xl'], [class*='rounded-3xl'], table, form, pre")) return "card";
  if (el.matches("li, .btn, .pill-label, .kicker")) return "line";
  return "text";
}

/* Counts a stat like "5,000+" or "99.4%" up from zero, keeping its prefix, suffix and format. */
function countUp(el: HTMLElement) {
  const raw = el.textContent ?? "";
  const m = raw.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const target = parseFloat(num.replace(/,/g, ""));
  const decimals = (num.split(".")[1] ?? "").length;
  const grouped = num.includes(",");
  const fmt = (v: number) =>
    grouped ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals);
  // Write into the existing text node: a characterData change does not wake the MutationObserver.
  const node = el.childNodes.length === 1 && el.firstChild?.nodeType === Node.TEXT_NODE ? (el.firstChild as Text) : null;
  if (!node) return;
  el.setAttribute("aria-label", raw);
  const t0 = performance.now();
  const dur = 1400;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(2, -10 * k);
    node.data = pre + fmt(k < 1 ? target * e : target) + post;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Scroll progress bar, plus one entrance for every block on every page. */
export function MotionLayer() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();

    const finish = (el: HTMLElement, delay: number) => {
      // Hand the element back to its own transitions (card hover lifts) once the entrance ends.
      window.setTimeout(() => {
        el.removeAttribute("data-rv");
        el.classList.remove("reveal", "is-in");
        el.style.removeProperty("--d");
        el.setAttribute("data-rv-done", "");
      }, delay + 1200);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const hits = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        hits.forEach((e, k) => {
          const el = e.target as HTMLElement;
          io.unobserve(el);
          const delay = Math.min(k, 8) * 70;
          el.style.setProperty("--d", `${delay}ms`);
          el.classList.add("is-in");
          finish(el, delay);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    const counter = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          counter.unobserve(e.target);
          countUp(e.target as HTMLElement);
        }
      },
      { threshold: 0.6 }
    );

    const scan = () => {
      // Hand-placed reveals.
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });

      if (!still) {
        document.querySelectorAll<HTMLElement>("[data-count]:not([data-counted])").forEach((el) => {
          el.setAttribute("data-counted", "");
          counter.observe(el);
        });
      }

      if (still) return;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>(`main ${CANDIDATES.split(",").join(", main ")}, footer ${CANDIDATES.split(",").join(", footer ")}`).forEach((el) => {
        if (seen.has(el)) return;
        if (el.closest(SKIP_INSIDE) || el.parentElement?.closest(DONE_OR_PENDING)) return;
        const r = el.getBoundingClientRect();
        if (r.height === 0) return; // hidden now; looked at again when it appears
        seen.add(el);
        if (r.height > vh * 0.7) return; // too big to move as one piece: its children animate instead
        if (r.top < vh) {
          el.setAttribute("data-rv-done", ""); // already on screen: the page fade covers it
          return;
        }
        el.setAttribute("data-rv", kindOf(el));
        io.observe(el);
      });
    };

    // At the very bottom the last lines can never cross the trigger margin: show what is left on screen.
    const onBottom = () => {
      if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 4) return;
      document.querySelectorAll<HTMLElement>("[data-rv]:not(.is-in), .reveal:not(.is-in)").forEach((el, k) => {
        if (el.getBoundingClientRect().top > window.innerHeight) return;
        io.unobserve(el);
        el.style.setProperty("--d", `${Math.min(k, 8) * 70}ms`);
        el.classList.add("is-in");
        finish(el, Math.min(k, 8) * 70);
      });
    };
    window.addEventListener("scroll", onBottom, { passive: true });

    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    };
    scan();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onBottom);
      io.disconnect();
      counter.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[300] h-0.5">
      <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
