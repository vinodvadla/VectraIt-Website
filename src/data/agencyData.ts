export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  summary: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  problem: string;
  action: string;
  result: string;
  liveHighlights: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  turnaround: string;
  badge?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  whatsappMessage: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  metric: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "VectraIt",
  tagline: "Interactive Web Development & 3D Digital Studio",
  email: process.env.NEXT_PUBLIC_AGENCY_EMAIL || "hello@vectrait.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999",
};

export function getWhatsAppUrl(message: string): string {
  const num = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export const TECH_MARQUEE = [
  "Next.js 16",
  "Three.js & WebGL",
  "GSAP ScrollTrigger",
  "TypeScript",
  "React Three Fiber",
  "Lenis Smooth Scroll",
  "Tailwind CSS",
  "Node.js APIs",
  "Core Web Vitals 99+",
  "Conversion-First UX",
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "novapay-fintech-launch",
    title: "NovaPay — Real-Time Treasury Platform",
    category: "SaaS & Interactive 3D",
    year: "2026",
    image: "/images/case-novapay.jpg",
    summary:
      "A high-speed product launch site with scroll-scrubbed 3D card physics and an interactive ROI calculator.",
    metrics: [
      { label: "Demo Bookings", value: "+64%" },
      { label: "Load Speed", value: "0.7s" },
      { label: "Lighthouse", value: "99/100" },
    ],
    stack: ["Next.js", "Three.js", "GSAP", "Tailwind"],
    problem:
      "NovaPay's previous template site looked identical to every other B2B SaaS product and took 4.3 seconds to load on mobile, causing paid ad traffic to bounce before seeing the product.",
    action:
      "We engineered a lightweight Next.js marketing experience with a GPU-accelerated 3D hero, ScrollTrigger product walkthroughs, and a 2-step interactive demo booking flow.",
    result:
      "First-paint dropped under 0.7s, average time on page doubled, and qualified demo requests increased by 64% within the first 30 days.",
    liveHighlights: [
      "Scroll-synced 3D hero centerpiece with mobile fallback",
      "Kinetic typography reveals with zero layout shift",
      "Instant WhatsApp + email lead routing for enterprise buyers",
    ],
  },
  {
    slug: "velour-atelier-commerce",
    title: "Velour Atelier — Luxury Editorial Store",
    category: "E-Commerce & Motion",
    year: "2026",
    image: "/images/case-velour.jpg",
    summary:
      "Editorial storytelling paired with fluid Inertia scrolling and zero-friction mobile checkout.",
    metrics: [
      { label: "Conversion Lift", value: "+41%" },
      { label: "Bounce Drop", value: "-33%" },
      { label: "Mobile FPS", value: "60fps" },
    ],
    stack: ["Next.js", "Lenis", "GSAP", "Stripe"],
    problem:
      "Standard e-commerce themes felt flat and failed to justify premium product pricing, leading to low add-to-cart rates on flagship collections.",
    action:
      "We crafted an editorial scroll narrative with pinned lookbook chapters, split-text headlines, and a persistent slide-over bag.",
    result:
      "Checkout conversions rose 41% while keeping 60fps scroll performance across mid-range smartphones.",
    liveHighlights: [
      "Pinned editorial lookbook with GSAP ScrollTrigger",
      "Magnetic hover micro-interactions on desktop",
      "Sub-second page transitions between collections",
    ],
  },
  {
    slug: "aether-ai-studio",
    title: "Aether AI — Developer Tooling Hub",
    category: "AI Startup & Brand",
    year: "2026",
    image: "/images/case-aether.jpg",
    summary:
      "Editorial developer flagship featuring interactive API playgrounds and kinetic 3D typography.",
    metrics: [
      { label: "Waitlist Signups", value: "12.4k" },
      { label: "Turnaround", value: "5 Days" },
      { label: "Core Vitals", value: "100%" },
    ],
    stack: ["React", "SplitType", "WebGL", "Node.js"],
    problem:
      "Aether AI needed a distinctive launch site ahead of their seed announcement—in under a week—without sacrificing technical credibility.",
    action:
      "VectraIt delivered a 5-page custom Next.js build in 5 days with interactive code demos, dark futuristic styling, and automated email waitlist capture.",
    result:
      "Generated 12,400+ developer signups on launch week and became the brand's primary investor & hiring showcase.",
    liveHighlights: [
      "Delivered from kickoff to production in 5 days",
      "Custom dark shader backdrop with reduced-motion support",
      "Automated email notifications & analytics tracking",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Interactive & 3D Websites",
    description:
      "Stand out immediately with Three.js 3D typography, custom shaders, and GSAP ScrollTrigger storytelling that turns visitors into clients.",
    deliverables: ["3D Hero & Typography", "GSAP ScrollTrigger", "Lenis Smooth Scroll"],
  },
  {
    number: "02",
    title: "High-Converting Landing Pages",
    description:
      "Built for speed and clarity—sharp copy hierarchy, instant WhatsApp & email lead capture, and mobile-first responsiveness.",
    deliverables: ["3-Day Launch Option", "WhatsApp Integration", "Email Lead Routing"],
  },
  {
    number: "03",
    title: "Custom Multi-Page Web Apps",
    description:
      "Scalable Next.js & TypeScript websites up to 5+ pages with dedicated service, portfolio, and case-study architecture.",
    deliverables: ["Next.js App Router", "Dynamic Case Studies", "SEO Architecture"],
  },
  {
    number: "04",
    title: "Performance & Conversion Polish",
    description:
      "Every animation is engineered for 60fps with viewport culling, semantic HTML for Google ranking, and accessibility fallbacks.",
    deliverables: ["95+ Lighthouse Score", "Reduced Motion Support", "Analytics Setup"],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "single-page",
    name: "Single Page Launch",
    price: "₹4,999",
    turnaround: "Live in 3 Days",
    description:
      "Ideal for startups, personal brands, and fast product launches that need to look premium and convert immediately.",
    features: [
      "1 High-Converting Custom Landing Page",
      "GSAP Scroll Animations & Kinetic Text",
      "Mobile-First Responsive Design",
      "WhatsApp Chat & Email Contact Form",
      "On-Page SEO & Fast Hosting Setup",
    ],
    whatsappMessage:
      "Hi VectraIt! I'm interested in the ₹4,999 Single Page Website (Live in 3 Days). Let's discuss my project.",
  },
  {
    id: "multi-page",
    name: "Growth Multi-Page",
    price: "₹9,999",
    turnaround: "Live in 5 Days",
    badge: "Most Popular",
    highlighted: true,
    description:
      "Complete agency-grade website up to 5 pages with interactive motion, case studies, and full lead-capture automation.",
    features: [
      "Up to 5 Custom Designed Pages",
      "3D Typography & GSAP ScrollTrigger",
      "Portfolio / Services / About / Contact",
      "WhatsApp Booking + Email Form API",
      "Core Web Vitals & Speed Optimization",
      "14 Days Free Post-Launch Support",
    ],
    whatsappMessage:
      "Hi VectraIt! I'd like to book the ₹9,999 Growth Website (Up to 5 Pages, Live in 5 Days).",
  },
  {
    id: "custom-3d",
    name: "Custom & 3D Flagship",
    price: "Custom",
    turnaround: "Tailored Timeline",
    description:
      "For ambitious brands wanting bespoke Three.js worlds, e-commerce storefronts, or full-stack web applications.",
    features: [
      "Unlimited Pages & Custom Web Apps",
      "Bespoke Three.js / WebGL Scenes",
      "CMS, Payments & Custom Integrations",
      "Dedicated Design & Dev Sprints",
      "Priority WhatsApp & Slack Support",
    ],
    whatsappMessage:
      "Hi VectraIt! I have a custom web/3D project in mind and would love a quote.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Direction",
    duration: "Day 1",
    description:
      "Quick WhatsApp or call kickoff to align on your business goals, target audience, and visual style.",
  },
  {
    step: "02",
    title: "Design & Interactive Build",
    duration: "Days 2–3",
    description:
      "We craft your layout, 3D typography, and GSAP scroll animations with live staging previews.",
  },
  {
    step: "03",
    title: "QA, Speed & Lead Wiring",
    duration: "Day 4",
    description:
      "Cross-device testing, 60fps motion tuning, and wiring your WhatsApp + email contact submissions.",
  },
  {
    step: "04",
    title: "Go Live & Scale",
    duration: "Day 3 / Day 5",
    description:
      "Zero-downtime deployment to your domain with analytics, SEO tags, and post-launch support.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "VectraIt made our brand look like a funded Silicon Valley startup in just 5 days. Our inbound WhatsApp leads doubled the first week.",
    author: "Rohan Mehta",
    role: "Founder, NovaPay",
    metric: "+64% Leads",
  },
  {
    quote:
      "Most agencies charge 5x more and take months. VectraIt delivered our single-page launch in 3 days with buttery smooth scroll animations.",
    author: "Ananya Sharma",
    role: "Creative Director, Velour",
    metric: "3-Day Launch",
  },
  {
    quote:
      "The 3D hero and instant contact flow completely transformed how clients perceive our business. Worth every rupee.",
    author: "Karthik Nair",
    role: "Co-Founder, Aether AI",
    metric: "99 Lighthouse",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How do you deliver a single-page site in 3 days or 5 pages in 5 days?",
    answer:
      "We use a battle-tested Next.js, Tailwind, and GSAP component architecture—so we spend 100% of our time customizing your brand, 3D visuals, copy, and animations instead of reinventing boilerplate.",
  },
  {
    question: "What is included in the ₹4,999 and ₹9,999 packages?",
    answer:
      "Both include custom responsive design, smooth scroll animations, WhatsApp chat integration, email contact form delivery, and deployment. The ₹9,999 plan expands this to 5 pages, 3D hero typography, and 14 days of post-launch support.",
  },
  {
    question: "How do contact form submissions and WhatsApp messages work?",
    answer:
      "Visitors can either click any WhatsApp button to message you directly with their selected plan pre-filled, or submit the inquiry form which sends a formatted email straight to your inbox.",
  },
  {
    question: "Do you handle domain, hosting, and post-launch updates?",
    answer:
      "Yes! We help connect your custom domain and deploy to high-speed edge hosting (like Vercel) with free SSL. Ongoing updates or new features can be requested anytime via WhatsApp.",
  },
];
