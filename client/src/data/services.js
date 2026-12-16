/**
 * SIARASYSTEMS — Services Data (Single Source of Truth)
 * 33 services organized into 4 core categories:
 * 1. Technology & AI (8 services)
 * 2. Digital Marketing & Growth (10 services)
 * 3. Creative & Media (7 services)
 * 4. Business Consulting (8 services)
 *
 * Rules:
 * - Counts are computed dynamically, never hardcoded.
 * - Each service links to its category page anchor: /services/<category-slug>#<service-slug>
 */

export const serviceCategories = [
  {
    id: 1,
    title: 'Technology & AI',
    slug: 'technology-ai',
    menuLabel: 'Technology & AI',
    badge: 'Technology Division',
    categoryIcon: 'fa-light fa-microchip',
    accentColor: '#0b8a7b',
    accentBg: 'rgba(11, 138, 123, 0.1)',
    description:
      'Enterprise-grade AI solutions, custom software engineering, and resilient cloud architecture engineered to automate workflows and scale operations.',
    services: [
      {
        slug: 'artificial-intelligence-solutions',
        name: 'Artificial Intelligence Solutions',
        menuLabel: 'Artificial Intelligence Solutions',
        description: 'AI agents, voice agents, generative AI, RAG, LLM integration',
        icon: 'fa-light fa-microchip-ai',
      },
      {
        slug: 'business-process-automation',
        name: 'Business Process Automation',
        menuLabel: 'Business Process Automation',
        description: 'Workflow automation, RPA, CRM and WhatsApp automation',
        icon: 'fa-light fa-arrows-split-up-and-left',
      },
      {
        slug: 'custom-software-development',
        name: 'Custom Software Development',
        menuLabel: 'Custom Software Development',
        description: 'CRM, ERP, enterprise software, industry-specific software',
        icon: 'fa-light fa-code',
      },
      {
        slug: 'saas-product-development',
        name: 'SaaS & Product Development',
        menuLabel: 'SaaS & Product Development',
        description: 'SaaS platforms, MVPs, AI-powered products',
        icon: 'fa-light fa-layer-group',
      },
      {
        slug: 'web-mobile-app-development',
        name: 'Web & Mobile App Development',
        menuLabel: 'Web & Mobile App Development',
        description: 'Web applications, websites, iOS and Android apps',
        icon: 'fa-light fa-mobile-screen-button',
      },
      {
        slug: 'data-analytics-business-intelligence',
        name: 'Data Analytics & Business Intelligence',
        menuLabel: 'Data Analytics & BI',
        description: 'Dashboards, predictive analytics, automated reporting',
        icon: 'fa-light fa-chart-mixed',
      },
      {
        slug: 'cloud-devops-solutions',
        name: 'Cloud & DevOps Solutions',
        menuLabel: 'Cloud & DevOps',
        description: 'Cloud infrastructure, deployment, security and maintenance',
        icon: 'fa-light fa-cloud',
      },
      {
        slug: 'ui-ux-digital-product-design',
        name: 'UI/UX & Digital Product Design',
        menuLabel: 'UI/UX & Product Design',
        description: 'Product design, prototyping and digital experiences',
        icon: 'fa-light fa-pen-nib',
      },
    ],
  },
  {
    id: 2,
    title: 'Digital Marketing & Growth',
    slug: 'digital-marketing-growth',
    menuLabel: 'Digital Marketing & Growth',
    badge: 'Growth Division',
    categoryIcon: 'fa-light fa-chart-line-up',
    accentColor: '#20282d',
    accentBg: 'rgba(32, 40, 45, 0.08)',
    description:
      'Data-driven search visibility, performance campaigns, and multi-channel growth systems built to attract qualified demand and build lasting authority.',
    services: [
      {
        slug: 'search-engine-optimization',
        name: 'Search Engine Optimization',
        menuLabel: 'Search Engine Optimization',
        description: 'Technical SEO, on-page optimization, and organic search visibility',
        icon: 'fa-light fa-magnifying-glass-chart',
      },
      {
        slug: 'local-seo-gbp-management',
        name: 'Local SEO & GBP Management',
        menuLabel: 'Local SEO & GBP Management',
        description: 'Google Business Profile optimization, local citations, and map rankings',
        icon: 'fa-light fa-location-dot',
      },
      {
        slug: 'ai-search-geo',
        name: 'AI Search & GEO',
        menuLabel: 'AI Search & GEO',
        description: 'Generative Engine Optimization for AI overviews and answer engines',
        icon: 'fa-light fa-sparkles',
      },
      {
        slug: 'performance-marketing',
        name: 'Performance Marketing',
        menuLabel: 'Performance Marketing',
        description: 'Paid search, paid social, and conversion-focused campaign management',
        icon: 'fa-light fa-bullseye-arrow',
      },
      {
        slug: 'social-media-management',
        name: 'Social Media Management',
        menuLabel: 'Social Media Management',
        description: 'Content calendars, community engagement, and brand channel growth',
        icon: 'fa-light fa-share-nodes',
      },
      {
        slug: 'content-marketing',
        name: 'Content Marketing',
        menuLabel: 'Content Marketing',
        description: 'Editorial strategy, blogs, thought leadership, and landing page copy',
        icon: 'fa-light fa-file-lines',
      },
      {
        slug: 'lead-generation',
        name: 'Lead Generation',
        menuLabel: 'Lead Generation',
        description: 'B2B and B2C acquisition funnels, landing pages, and CRM capture',
        icon: 'fa-light fa-magnet',
      },
      {
        slug: 'reputation-management',
        name: 'Reputation Management',
        menuLabel: 'Reputation Management',
        description: 'Review generation workflows, brand monitoring, and trust building',
        icon: 'fa-light fa-star',
      },
      {
        slug: 'email-whatsapp-marketing',
        name: 'Email & WhatsApp Marketing',
        menuLabel: 'Email & WhatsApp Marketing',
        description: 'Automated lifecycle sequences, broadcasts, and retention campaigns',
        icon: 'fa-light fa-envelope-open-text',
      },
      {
        slug: 'digital-marketing-consulting',
        name: 'Digital Marketing Consulting',
        menuLabel: 'Digital Marketing Consulting',
        description: 'Channel audits, attribution planning, and full-funnel growth roadmaps',
        icon: 'fa-light fa-compass',
      },
    ],
  },
  {
    id: 3,
    title: 'Creative & Media',
    slug: 'creative-media',
    menuLabel: 'Creative & Media',
    badge: 'Creative Division',
    categoryIcon: 'fa-light fa-palette',
    accentColor: '#0b8a7b',
    accentBg: 'rgba(11, 138, 123, 0.1)',
    description:
      'High-impact visual identities, motion graphics, video editing, and campaign assets built to capture market attention and build brand equity.',
    services: [
      {
        slug: 'graphic-design',
        name: 'Graphic Design',
        menuLabel: 'Graphic Design',
        description: 'Marketing collateral, social creatives and print-ready design',
        icon: 'fa-light fa-palette',
      },
      {
        slug: 'video-editing',
        name: 'Video Editing',
        menuLabel: 'Video Editing',
        description: 'Short-form and long-form editing for brands and campaigns',
        icon: 'fa-light fa-film',
      },
      {
        slug: 'motion-graphics-animation',
        name: 'Motion Graphics & Animation',
        menuLabel: 'Motion Graphics & Animation',
        description: 'Animated explainers, logo animation and social motion content',
        icon: 'fa-light fa-wand-magic-sparkles',
      },
      {
        slug: 'branding-visual-identity',
        name: 'Branding & Visual Identity',
        menuLabel: 'Branding & Visual Identity',
        description: 'Logos, brand guidelines and consistent visual systems',
        icon: 'fa-light fa-badge-check',
      },
      {
        slug: 'ai-creative-production',
        name: 'AI Creative Production',
        menuLabel: 'AI Creative Production',
        description: 'AI-assisted images, video and creative concepts',
        icon: 'fa-light fa-sparkles',
      },
      {
        slug: 'photography-video-production',
        name: 'Photography & Video Production',
        menuLabel: 'Photography & Video Production',
        description: 'Product, brand and corporate shoots',
        icon: 'fa-light fa-camera',
      },
      {
        slug: 'advertising-creative-design',
        name: 'Advertising Creative Design',
        menuLabel: 'Advertising Creative Design',
        description: 'Ad creatives, banners and campaign visuals',
        icon: 'fa-light fa-bullhorn',
      },
    ],
  },
  {
    id: 4,
    title: 'Business Consulting',
    slug: 'business-consulting',
    menuLabel: 'Business Consulting',
    badge: 'Advisory Division',
    categoryIcon: 'fa-light fa-handshake',
    accentColor: '#20282d',
    accentBg: 'rgba(32, 40, 45, 0.08)',
    description:
      'Strategic advisory, digital transformation roadmaps, and operational consulting to help startups and enterprises scale with clarity.',
    services: [
      {
        slug: 'business-strategy-consulting',
        name: 'Business Strategy Consulting',
        menuLabel: 'Business Strategy Consulting',
        description: 'Long-term positioning, competitive strategy, and execution planning',
        icon: 'fa-light fa-chess-queen',
      },
      {
        slug: 'digital-transformation-consulting',
        name: 'Digital Transformation Consulting',
        menuLabel: 'Digital Transformation Consulting',
        description: 'Modernizing legacy operations with cloud, software, and connected workflows',
        icon: 'fa-light fa-arrows-rotate',
      },
      {
        slug: 'business-process-consulting',
        name: 'Business Process Consulting',
        menuLabel: 'Business Process Consulting',
        description: 'Operational audits, SOP design, and cross-team workflow optimization',
        icon: 'fa-light fa-diagram-project',
      },
      {
        slug: 'market-research-analysis',
        name: 'Market Research & Analysis',
        menuLabel: 'Market Research & Analysis',
        description: 'Industry benchmarking, customer insights, and opportunity validation',
        icon: 'fa-light fa-magnifying-glass-dollar',
      },
      {
        slug: 'growth-scaling-strategy',
        name: 'Growth & Scaling Strategy',
        menuLabel: 'Growth & Scaling Strategy',
        description: 'Go-to-market frameworks, revenue operations, and expansion playbooks',
        icon: 'fa-light fa-arrow-trend-up',
      },
      {
        slug: 'startup-business-consulting',
        name: 'Startup & Business Consulting',
        menuLabel: 'Startup & Business Consulting',
        description: 'MVP scoping, business model validation, and operational foundations',
        icon: 'fa-light fa-rocket',
      },
      {
        slug: 'technology-consulting',
        name: 'Technology Consulting',
        menuLabel: 'Technology Consulting',
        description: 'Architecture reviews, stack selection, and vendor evaluation',
        icon: 'fa-light fa-server',
      },
      {
        slug: 'ai-adoption-consulting',
        name: 'AI Adoption Consulting',
        menuLabel: 'AI Adoption Consulting',
        description: 'AI readiness assessments, use-case prioritization, and governance',
        icon: 'fa-light fa-brain-circuit',
      },
    ],
  },
]

// Dynamically computed metadata
export const totalServiceCount = serviceCategories.reduce(
  (acc, category) => acc + category.services.length,
  0
)

export const categoriesWithCounts = serviceCategories.map((category) => ({
  ...category,
  serviceCount: category.services.length,
}))

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    categoryTitle: category.title,
    categorySlug: category.slug,
    href: `/services/${category.slug}#${service.slug}`,
  }))
)

export default serviceCategories
