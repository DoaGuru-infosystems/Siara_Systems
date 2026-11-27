/**
 * SIARASYSTEMS — Services Data (Single Source of Truth)
 * Exactly 15 services organized into 2 core categories:
 * 1. Technology & AI (8 services)
 * 2. Creative & Media (7 services)
 *
 * Rules:
 * - Counts ("8 services", "7 services", "15 services") are computed, never typed.
 * - Descriptions for Technology & AI are final; Creative & Media descriptions are concise & honest.
 * - Each service links to its category page anchor: /services/<category-slug>#<service-slug>
 */

export const serviceCategories = [
  {
    id: 1,
    title: 'Technology & AI',
    slug: 'technology-ai',
    menuLabel: 'Technology & AI',
    badge: 'Technology Division',
    categoryIcon: 'fa-light fa-brain-circuit',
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
    title: 'Creative & Media',
    slug: 'creative-media',
    menuLabel: 'Creative & Media',
    badge: 'Creative Division',
    categoryIcon: 'fa-light fa-palette',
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
