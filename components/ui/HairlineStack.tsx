"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Hosts the Hairline "stack" figure (public/hairline/stack.js) on the engine of
 * @lucasmarkes/hairline (public/hairline/kernel.js, unchanged). The figure file
 * calls a global `hairline(figure)`; the first call stores the figure so a
 * later mount, after client navigation, can reuse it without reloading.
 */

type Figure = {
  name: string;
  means: string;
  range: [number, number, number];
  mount: (
    host: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string | null } },
    value: number
  ) => { set: (v: number) => void; destroy: () => void };
};

type HLGlobal = {
  inject: (root: Document) => void;
  mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement;
};

declare global {
  interface Window {
    HL?: HLGlobal;
    hairline?: (figure: Figure) => void;
    __hlStack?: Figure;
    __hlLoading?: boolean;
  }
}

function load(src: string, module = false) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    if (module) s.type = "module";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Could not load ${src}`));
    document.body.appendChild(s);
  });
}

export function HairlineStack({ label }: { label: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState("rest");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let handle: { destroy: () => void } | null = null;
    let cancelled = false;

    const mountInto = (figure: Figure) => {
      if (cancelled || !window.HL) return;
      window.HL.inject(document);
      stage.setAttribute("data-hairline", figure.name);
      const svg = window.HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
      let text: string | null = null;
      const read = {
        get textContent() {
          return text;
        },
        set textContent(v: string | null) {
          text = v == null ? "" : String(v);
          setReading(text);
        },
      };
      handle = figure.mount({ stage, svg, read }, figure.range[1]);
    };

    if (window.__hlStack) {
      mountInto(window.__hlStack);
    } else {
      window.hairline = (figure: Figure) => {
        window.__hlStack = figure;
        mountInto(figure);
      };
      if (!window.__hlLoading) {
        window.__hlLoading = true;
        load("/hairline/kernel.js")
          .then(() => load("/hairline/stack.js", true))
          .catch(() => {
            window.__hlLoading = false;
          });
      }
    }

    return () => {
      cancelled = true;
      handle?.destroy();
      stage.replaceChildren();
    };
  }, []);

  const names: Record<string, string> = { rest: "Point at a layer", design: "Design", build: "Build", ship: "Ship" };

  return (
    <figure className="m-0">
      <div ref={stageRef} role="img" aria-label={label} className="w-full aspect-[5/4]" />
      <figcaption className="mt-2 flex items-center justify-between gap-4 text-sm text-muted">
        <span>Design, build and ship, one plate each</span>
        <span className="figure text-xs text-ink-2" aria-hidden="true">
          {names[reading] ?? reading}
        </span>
      </figcaption>
    </figure>
  );
}
