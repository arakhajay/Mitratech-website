import { PricingPlan } from "@/types";

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "plan-starter",
    name: "Starter Package",
    badge: "Ideal for startups & small businesses",
    priceMonthly: 29999,
    priceAnnually: 24999,
    description: "Essential web design and digital setup to establish a high-converting digital presence quickly.",
    popular: false,
    features: [
      "Custom 5-page responsive website design",
      "Next.js 15 & React 19 frontend build",
      "Mobile-first responsive layouts",
      "Basic on-page SEO & JSON-LD setup",
      "Contact form with email notifications",
      "Google Analytics 4 & GTM setup",
      "1 month free maintenance & support",
      "Delivery in 2 weeks",
    ],
    notIncluded: [
      "Headless CMS integration",
      "Custom web app / SaaS backend",
      "Dedicated ad campaign management",
    ],
    ctaText: "Start with Starter",
  },
  {
    id: "plan-pro",
    name: "Professional Growth",
    badge: "For growing businesses",
    priceMonthly: 59999,
    priceAnnually: 49999,
    description: "Complete full-stack website engineering, custom CMS, and high-ROI digital marketing execution.",
    popular: true,
    features: [
      "Custom multi-page web product (up to 15 pages)",
      "Next.js 15 + headless CMS (Sanity/WordPress)",
      "High-fidelity Figma design system included",
      "Full on-page & technical SEO setup",
      "Social media marketing (16 creatives + 4 reels/mo)",
      "Google Ads campaign setup & management",
      "Priority 24/7 Slack & phone support",
      "3 months dedicated technical maintenance",
    ],
    notIncluded: [
      "Complex multi-tenant SaaS engine",
    ],
    ctaText: "Choose Professional",
  },
  {
    id: "plan-enterprise",
    name: "Enterprise Custom",
    badge: "For scaled enterprises & SaaS",
    priceMonthly: 119999,
    priceAnnually: 99999,
    description: "Custom web applications, multi-tenant SaaS architecture, AI integration, and dedicated growth team.",
    popular: false,
    features: [
      "Full custom web application or SaaS platform",
      "Supabase / PostgreSQL / Node.js backend engine",
      "AI API integrations (OpenAI, Anthropic, custom)",
      "Advanced analytics dashboard & WebSockets",
      "Omnichannel marketing & dedicated PPC specialist",
      "Unlimited design & code refinements",
      "99.9% uptime guarantee & dedicated SLA",
      "Dedicated senior project architect",
    ],
    notIncluded: [],
    ctaText: "Request enterprise consultation",
  },
];

export const PRICING_FEATURE_MATRIX = [
  {
    category: "Design & User Experience",
    features: [
      { name: "Figma UI/UX prototypes", starter: "5 pages", pro: "15 pages", enterprise: "Unlimited" },
      { name: "Light and dark themes", starter: true, pro: true, enterprise: true },
      { name: "Design system & asset kit", starter: false, pro: true, enterprise: true },
      { name: "Micro-animations & motion design", starter: "Standard", pro: "Advanced", enterprise: "Bespoke GSAP" },
    ],
  },
  {
    category: "Development & Engineering",
    features: [
      { name: "Next.js 15 & React 19 engine", starter: true, pro: true, enterprise: true },
      { name: "Google Core Web Vitals (95+)", starter: true, pro: true, enterprise: true },
      { name: "Headless CMS integration", starter: false, pro: true, enterprise: true },
      { name: "Custom database & user auth", starter: false, pro: "Basic", enterprise: "Enterprise SaaS" },
      { name: "AI application integration", starter: false, pro: false, enterprise: true },
    ],
  },
  {
    category: "Marketing & Lead Growth",
    features: [
      { name: "Technical SEO & schema markup", starter: "Basic", pro: "Advanced", enterprise: "Custom strategy" },
      { name: "Social media campaign management", starter: false, pro: "Included", enterprise: "Dedicated team" },
      { name: "Google Search and Display ads", starter: false, pro: "Included", enterprise: "Enterprise PPC" },
      { name: "Conversion rate optimization (CRO)", starter: false, pro: true, enterprise: true },
    ],
  },
];
