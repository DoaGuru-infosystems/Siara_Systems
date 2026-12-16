import techAiImg from "../assets/img/service/category-tech-ai.webp";
import aboutTechImg from "../assets/img/about/about4/bg.webp";
import heroTechImg from "../assets/img/hero/hero4/bg3.webp";
import creativeMediaImg from "../assets/img/service/category-creative-media.webp";
import aboutCreativeImg from "../assets/img/about/about4/bg2.webp";
import heroCreativeImg from "../assets/img/hero/hero4/bg2.webp";

/**
 * Sample Blog Posts Data (Frontend Preview)
 */
export const blogPosts = [
  {
    id: "ai-workflow-automation-architecture",
    slug: "ai-workflow-automation-architecture",
    featured: true,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    title: "Designing Reliable AI Workflow Agents for Enterprise Operations",
    excerpt:
      "How structured tool-calling, deterministic guardrails, and observability turn LLM prototypes into dependable production systems.",
    author: "Siarasystems Engineering",
    date: "Sample · Engineering Note",
    readTime: "6 min read",
    image: techAiImg,
    tags: ["AI Agents", "Automation", "Architecture"],
    content: [
      "Moving an AI workflow from a weekend prototype to a production enterprise pipeline requires more than a prompt. Reliable systems separate reasoning from deterministic execution so every external action is validated, logged, and recoverable.",
      "Across our Technology & AI engagements, we structure agent workflows around explicit schemas, idempotent API connectors, and human-in-the-loop checkpoints for high-impact decisions.",
      "With clear telemetry on latency, token usage, and fallback rates, teams gain predictable operational speed without sacrificing auditability.",
    ],
    takeaways: [
      "Separate probabilistic reasoning from deterministic API execution.",
      "Enforce strict schema validation and retry policies on every tool call.",
      "Track latency, cost, and error budgets from day one.",
    ],
  },
  {
    id: "performance-marketing-funnel-alignment",
    slug: "performance-marketing-funnel-alignment",
    featured: false,
    categorySlug: "digital-marketing-growth",
    categoryLabel: "Digital Marketing & Growth",
    title: "Aligning Paid Acquisition, SEO, and Landing Page Velocity",
    excerpt:
      "Why fragmented channel campaigns leak conversion rate—and how unified analytics and messaging lift pipeline efficiency.",
    author: "Siarasystems Growth Team",
    date: "Sample · Growth Playbook",
    readTime: "5 min read",
    image: heroTechImg,
    tags: ["SEO", "Performance Ads", "CRO"],
    content: [
      "Paid media and organic search often operate in silos, sending visitors to generic pages with mismatched messaging. Aligning ad creative, search intent, and landing-page structure immediately reduces bounce rates.",
      "By instrumenting clean event tracking across the full funnel, growth teams can optimize toward qualified pipeline rather than vanity click-through metrics.",
    ],
    takeaways: [
      "Match landing page headlines directly to search and ad intent.",
      "Measure qualified leads and retention alongside acquisition cost.",
      "Run structured creative + landing page A/B cycles every sprint.",
    ],
  },
  {
    id: "scalable-design-systems-brand-consistency",
    slug: "scalable-design-systems-brand-consistency",
    featured: false,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    title: "Building Modular Brand & UI Design Systems That Scale",
    excerpt:
      "Bridging visual identity guidelines with reusable front-end tokens so product and marketing teams ship cohesively.",
    author: "Siarasystems Creative Studio",
    date: "Sample · Design Systems",
    readTime: "4 min read",
    image: creativeMediaImg,
    tags: ["Design System", "Branding", "UI/UX"],
    content: [
      "A brand identity only holds up when engineering, marketing, and media teams can apply it effortlessly. Tokenized color palettes, typographic scales, and reusable card primitives eliminate one-off guesswork.",
      "When design tokens map directly to production CSS variables, visual updates roll out consistently across web apps, campaign pages, and motion assets.",
    ],
    takeaways: [
      "Define semantic color and spacing tokens before scaling pages.",
      "Pair brand guidelines with ready-to-use UI component patterns.",
      "Audit contrast and mobile ergonomics at every breakpoint.",
    ],
  },
  {
    id: "digital-transformation-roadmap-consulting",
    slug: "digital-transformation-roadmap-consulting",
    featured: false,
    categorySlug: "business-consulting",
    categoryLabel: "Business Consulting",
    title: "Structuring a Practical Digital Transformation Roadmap",
    excerpt:
      "Prioritizing high-ROI process modernization, cloud readiness, and AI adoption without disrupting daily operations.",
    author: "Siarasystems Advisory",
    date: "Sample · Advisory Brief",
    readTime: "5 min read",
    image: aboutTechImg,
    tags: ["Strategy", "Transformation", "Operations"],
    content: [
      "Successful modernization starts by mapping operational bottlenecks rather than chasing trends. Phased roadmaps deliver measurable wins in 6–8 week increments while keeping core workflows stable.",
      "Combining process consulting with hands-on technical architecture ensures recommendations translate smoothly into deployed software.",
    ],
    takeaways: [
      "Audit manual handoffs and data silos before selecting tools.",
      "Sequence initiatives into phased, measurable delivery milestones.",
      "Align leadership, operations, and engineering around shared KPIs.",
    ],
  },
  {
    id: "cloud-performance-frontend-optimization",
    slug: "cloud-performance-frontend-optimization",
    featured: false,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    title: "Practical Web Performance: Cutting Bundle Weight Without Rewrites",
    excerpt:
      "How WebP media optimization, inline SVG icons, and route-level code splitting dramatically improve mobile load speed.",
    author: "Siarasystems Engineering",
    date: "Sample · Web Performance",
    readTime: "4 min read",
    image: heroCreativeImg,
    tags: ["Performance", "React", "Vite"],
    content: [
      "Most sluggish web apps suffer from oversized raster images, unused icon fonts, and legacy JavaScript dependencies bundled into the initial chunk.",
      "Replacing multi-megabyte font packs with inline SVGs and converting heavy images to properly sized WebP assets delivers instant Core Web Vitals gains.",
    ],
    takeaways: [
      "Convert heavy raster assets to sized WebP images.",
      "Replace multi-weight icon fonts with lightweight inline SVGs.",
      "Audit and remove legacy JS libraries from the critical path.",
    ],
  },
  {
    id: "motion-storytelling-product-launches",
    slug: "motion-storytelling-product-launches",
    featured: false,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    title: "Using Motion & Product Reels to Explain Complex Software Simply",
    excerpt:
      "Structuring short-form video, UI callouts, and pacing so technical buyers grasp product value in under 60 seconds.",
    author: "Siarasystems Media Lab",
    date: "Sample · Production",
    readTime: "4 min read",
    image: aboutCreativeImg,
    tags: ["Video", "Motion Graphics", "Storytelling"],
    content: [
      "Complex SaaS and AI platforms often lose prospects in dense feature lists. Crisp product reels combine clean UI captures with focused narrative pacing.",
      "Designing modular 16:9 and vertical cuts from the same master timeline maximizes reach across landing pages and social channels.",
    ],
    takeaways: [
      "Lead with the core workflow outcome in the first 5 seconds.",
      "Use clean UI callouts instead of cluttered text overlays.",
      "Export aspect-ratio variants for web, LinkedIn, and short-form feeds.",
    ],
  },
];

export default blogPosts;
