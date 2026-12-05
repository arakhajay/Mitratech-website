# MitraTech design system

The look follows the reference site [ezye.com.au](https://ezye.com.au/), a light, calm "operations partner" layout: cool grey paper, white cards, one warm accent, a floating glass pill nav and soft motion. MitraTech keeps its own brand blue (#4361EE, from the logo) in the accent role, its own logo and its own words, and keeps its original hero animation (the 3D tubes canvas).

Reference studied on 2026-12-05 at 1440 x 900. Their stack: Satoshi (UI and headings), Clash Display (numbers), JetBrains Mono (small figures), Tailwind with shadcn-style tokens.

---

## 1. Principles

1. **Light and quiet chrome, one accent.** Grey paper, white cards, near-black ink. The brand blue marks the second half of a headline, the primary hover and the active state. Nothing else is colored.
2. **Centered section heads, card grids below.** Every section opens with a centered head (optional small pill label above, a one-line lead below) followed by a grid of rounded white cards.
3. **Alternating grey bands.** Sections alternate between `paper`, `paper-2` and `white`, so the page reads as a stack of bands with no hard dividers.
4. **Motion is slow and purposeful.** The hero moves (tubes and a silk sheen). Everything else only fades and rises into view once, and the primary button sweeps its fill on hover.
5. **Product proof in the hero.** Under the headline, a browser-style panel shows the product working (dashboard metrics and live activity).

## 2. Color tokens

Declared as RGB channels in `app/globals.css` `:root` and mapped in `tailwind.config.ts` (so `/opacity` modifiers work).

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `16 14 14` (#100E0E) | headings, primary text, dark button |
| `ink-2` | ink at 72% | body copy |
| `muted` | ink at 55% | captions, meta, secondary labels |
| `paper` | `232 234 236` (#E8EAEC) | default page band |
| `paper-2` | `241 242 244` (#F1F2F4) | alternate band, inner card wells |
| `white` | `255 255 255` | cards, nav pill, inputs |
| `line` | ink at 8% | card borders, table rules |
| `accent` | `67 97 238` (#4361EE) | brand blue: headline second half, links, active nav, button sweep |
| `accent-deep` | `47 72 200` | accent text on white for contrast |
| `accent-soft` | accent at 10% | icon tiles, badges |
| `success` | `22 163 74` | check marks, "after" lists |
| `danger` | `220 38 38` | "before" lists, cross marks |
| `star` | `245 158 11` | rating stars |
| `silk-a` / `silk-b` | `246 248 250` / `200 210 218` | hero background gradient ends |

## 3. Typography

- **Satoshi** (Fontshare, free licence) for everything: 400 body, 500 labels, 700 headings, 900 for the hero.
- **JetBrains Mono** 500 for small figures and code.

| Role | Size | Weight | Tracking | Line height |
| --- | --- | --- | --- | --- |
| Hero H1 | clamp(2.75rem, 6vw, 5.25rem) | 700 to 900 | -0.035em | 1.0 |
| Section H2 | clamp(1.875rem, 3vw, 2.75rem) | 700 | -0.03em | 1.15 |
| Card title | 1.125rem to 1.25rem | 700 | -0.01em | 1.3 |
| Lead | 1.125rem | 400 | 0 | 1.6, color `ink-2` |
| Body | 1rem | 400 | 0 | 1.6 |
| Small / meta | 0.8125rem to 0.875rem | 500 | 0 | 1.4, color `muted` |
| Kicker label | 0.75rem | 600 | 0.14em, uppercase | small grey label above a section head |

Headline pattern: the first clause in `ink`, the closing clause in `accent` (for example "Software Engineering & Digital Products **Built for Scale.**").

## 4. Shape, depth, spacing

- Radius: buttons and nav are **full pills**, cards `16px` (`rounded-2xl`), large panels `24px`, icon tiles `12px`.
- Card: white, 1px `line` border, no shadow at rest; on hover, border darkens and the card lifts 2px.
- Floating panels (nav, hero product panel): white at 80 to 95% with `backdrop-blur(24px) saturate(1.6)` and a soft two-layer shadow `0 12px 64px rgba(16,14,14,.12), 0 2px 8px rgba(16,14,14,.06)`.
- Section rhythm: `py-20` mobile, `py-28` desktop; container max 1200px, 24px gutters.
- Grids: 2, 3 or 4 columns with `gap-5` / `gap-6`.

## 5. Components

- **Nav**: a floating white glass pill, 16px from the top, max-width 1200px, centered links (14px, 500), dropdown chevrons, active link underlined in accent, one white pill CTA with an arrow on the right. Collapses to a hamburger under 1024px.
- **Badge pill** (hero, above H1): white pill, a small pulsing accent dot, 14px text.
- **Primary button**: a pill, 48px tall, ink text on white, with an accent fill that sweeps in from the left on hover while the text turns white (`background-size: 300%` + `background-position`). Arrow icon nudges 2px right.
- **Dark button**: an ink pill with white text (used on light cards and in forms).
- **Secondary button**: transparent pill with a `line` border.
- **Section head**: centered; optional pill label (icon + text) or kicker; H2 with an accent tail; lead in `ink-2`, max 640px.
- **Icon tile**: 40px rounded-xl `accent-soft` square with a 20px lucide icon in accent.
- **Feature card**: icon tile, title, one-line accent-colored sub label in uppercase kicker style, description, checklist, accent text link with an arrow.
- **Step card**: a big two-digit number (accent for the active step, ink for the rest), title, duration chip, description, checklist. The active card has an accent top border.
- **Comparison table**: white card, first column labels, accent checks, muted dashes, the highlighted column tinted `accent-soft` with an accent top border.
- **Testimonial card**: tag chip, stars, quote mark in accent, bold quote, muted story text, link.
- **FAQ**: stacked white cards, an icon tile on the left, question at 15px/600, chevron rotates, answer in `ink-2`.
- **Logo / tech strip**: grey band, grayscale items at 60% opacity, infinite marquee (40s).
- **Footer**: silk gradient band; a white newsletter-style CTA card on top, then logo + blurb, three link columns, and a hairline legal row.
- **Scroll progress**: a 2px accent bar fixed to the top of the viewport.

## 6. Motion

| Element | Motion |
| --- | --- |
| Hero background | the **3D tubes canvas** (MitraTech's original animation, recolored to the brand blue range) over a silk gradient whose two white sheen layers drift on 25s and 30s loops |
| Hero content | staggered fade + rise with blur (16px to 0, 0.7s, 80ms steps) |
| Hero product panel | rises in after the copy; live-activity rows tick in one by one |
| Sections | `reveal`: opacity 0 to 1, translateY 16px to 0, blur 8px to 0, 0.7s `cubic-bezier(.16,1,.3,1)`, triggered once at 15% visibility |
| Cards | hover lift 2px + border darken, 200ms |
| Primary button | fill sweep, 600ms |
| Marquee | 40s linear loop, pauses on hover |
| Reduced motion | every animation and the tubes canvas are switched off; content is fully visible without JS |

## 7. Page anatomy (home)

1. Hero: badge, H1 with accent tail, lead, two CTAs, four proof chips, product panel.
2. Tech / client strip marquee.
3. Products showcase (Zivox Agent, LeadSpark): two large white panels with feature lists.
4. Services: 2 x 3 feature cards.
5. About preview: split text + stat cards.
6. Why choose us: comparison cards (us vs alternatives).
7. Process: numbered step cards.
8. FAQ preview.
9. CTA band.

Inner pages reuse the same parts: a light page header (pill label, H1 with accent tail, lead), then card grids, tables and FAQ cards on alternating bands.

## 8. Rules

- Every color and font comes from a token; no raw hex in components.
- Never `transition: all`; animate `transform`, `opacity` and `filter` only.
- `:focus-visible` ring (2px accent, 2px offset) on every control.
- Text stays exactly as written in the content files and components; the redesign changes presentation only.
- No gradient text, no glows, no purple. The brand blue is the only accent.
