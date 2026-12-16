/**
 * Detailed Information for all 15 Siarasystems Services
 * Generic, honest, grounded descriptions:
 * - What it is
 * - Who it is for
 * - What is included (deliverables & capabilities)
 * NOTE: Strictly no prices, no timelines, no guarantees, no performance/results claims.
 */

export const servicesDetailsData = {
  // Technology & AI (8 services)
  'artificial-intelligence-solutions': {
    summary:
      'Integration of artificial intelligence models, autonomous task agents, and retrieval systems into existing business software.',
    whatItIs:
      'We design and deploy conversational agents, custom LLM integrations, retrieval-augmented generation (RAG) pipelines, and intelligent process workflows tailored to your operational data.',
    whoItIsFor:
      'Businesses and product teams seeking to automate customer inquiries, extract insights from internal documentation, or enhance existing software with machine intelligence.',
    included: [
      'Task automation and assistant agents',
      'LLM API and open-source model integration',
      'Retrieval-Augmented Generation (RAG) architectures',
      'Internal knowledge base search connectors',
      'Structured prompt engineering and validation safeguards',
    ],
  },
  'business-process-automation': {
    summary:
      'Systematic automation of routine workflows across business applications, databases, and messaging channels.',
    whatItIs:
      'We map operational bottlenecks and implement automated data pipelines, robotic process automation (RPA), and cross-platform integrations connecting CRMs, ERPs, and customer channels.',
    whoItIsFor:
      'Operational teams, customer support departments, and enterprises spending repetitive manual hours synchronizing data across disconnected software.',
    included: [
      'Cross-platform workflow and API connectors',
      'CRM and lead routing automation',
      'WhatsApp and notification trigger integrations',
      'Scheduled data extraction and reporting syncs',
      'Error logging and automated exception handling',
    ],
  },
  'custom-software-development': {
    summary:
      'Tailored business software, backend architectures, and management portals engineered for specific business logic.',
    whatItIs:
      'We engineer custom software applications that align directly with your organizational workflow when off-the-shelf software falls short of specialized operational requirements.',
    whoItIsFor:
      'Organizations requiring proprietary management systems, specialized inventory/ERP software, or internal administrative dashboards.',
    included: [
      'Custom database schema and architecture design',
      'Secure REST and GraphQL API development',
      'Internal administrative portals and dashboards',
      'Role-based access controls and authentication systems',
      'Technical architecture documentation and deployment setup',
    ],
  },
  'saas-product-development': {
    summary:
      'End-to-end development of subscription software platforms and minimum viable products (MVPs).',
    whatItIs:
      'We architect, build, and deploy multi-tenant web applications featuring user management, subscription billing structures, and modular software features.',
    whoItIsFor:
      'Technology founders, startups, and established enterprises launching digital software products or migrating legacy services to cloud subscriptions.',
    included: [
      'Multi-tenant database and backend engineering',
      'Subscription billing and payment gateway integration',
      'User onboarding, auth, and organization management',
      'Modular feature development and API endpoints',
      'Production deployment and CI/CD automation pipelines',
    ],
  },
  'web-mobile-app-development': {
    summary:
      'Responsive web applications and cross-platform mobile apps for iOS and Android environments.',
    whatItIs:
      'We build accessible web applications and native/hybrid mobile apps engineered for cross-device compatibility, modern browser standards, and reliable client experiences.',
    whoItIsFor:
      'Businesses requiring modern customer portals, mobile applications for field operations, or responsive consumer-facing web presences.',
    included: [
      'Responsive frontend interfaces (React, modern JavaScript)',
      'Cross-platform mobile applications (iOS and Android)',
      'API integration and local state management',
      'Cross-browser and multi-device layout testing',
      'App store deployment preparation and release guidance',
    ],
  },
  'data-analytics-business-intelligence': {
    summary:
      'Centralized reporting dashboards, data modeling, and operational business intelligence tooling.',
    whatItIs:
      'We aggregate operational data from disparate sources into clean data models and interactive dashboards that provide clear visibility into core operational metrics.',
    whoItIsFor:
      'Leadership teams, department heads, and analysts who require unified reporting without manual spreadsheet consolidation.',
    included: [
      'Data source connector setup and ETL extraction',
      'Relational and dimensional data modeling',
      'Interactive executive and operational dashboards',
      'Automated scheduled report distribution',
      'Data dictionary and documentation handoff',
    ],
  },
  'cloud-devops-solutions': {
    summary:
      'Cloud infrastructure provisioning, containerization, automated build pipelines, and system monitoring.',
    whatItIs:
      'We configure cloud environments, implement infrastructure-as-code, establish continuous integration/continuous deployment (CI/CD) pipelines, and set up uptime telemetry.',
    whoItIsFor:
      'Development teams needing standardized deployment pipelines, secure cloud configurations, or automated application hosting.',
    included: [
      'Cloud infrastructure configuration (AWS, GCP, Azure)',
      'Automated CI/CD deployment pipeline creation',
      'Containerization and service configuration (Docker)',
      'System health monitoring and error alerting',
      'Environment security configuration and backup policies',
    ],
  },
  'ui-ux-digital-product-design': {
    summary:
      'User interface design, digital wireframing, interactive prototyping, and design system creation.',
    whatItIs:
      'We research user workflows, structure application information architectures, and produce developer-ready interface specifications with reusable design components.',
    whoItIsFor:
      'Product managers and engineering teams preparing to build or redesign complex web applications or mobile software.',
    included: [
      'User flow mapping and low-fidelity wireframing',
      'Interactive Figma prototypes and interface mockups',
      'Design component libraries and typography tokens',
      'Usability considerations and responsive breakpoints',
      'Developer handoff assets and design specifications',
    ],
  },

  // Creative & Media (7 services)
  'graphic-design': {
    summary:
      'Visual communications, marketing collateral, digital assets, and print-ready graphic production.',
    whatItIs:
      'We produce branded graphic assets for digital and print distribution, ensuring typography, color harmony, and visual hierarchy remain consistent across touchpoints.',
    whoItIsFor:
      'Marketing teams, businesses launching campaigns, and organizations needing ongoing design support for digital and physical collateral.',
    included: [
      'Marketing brochures, one-pagers, and presentation decks',
      'Digital banner graphics and social media visual assets',
      'Print-ready artwork and production-spec exports',
      'Event and promotional collateral design',
      'Editable source files and asset libraries',
    ],
  },
  'video-editing': {
    summary:
      'Assembly, pacing, audio balancing, and post-production editing for commercial and corporate video.',
    whatItIs:
      'We edit raw video footage into structured video narratives, providing color balance, sound leveling, subtitle formatting, and multi-format exports.',
    whoItIsFor:
      'Companies producing product demonstrations, brand stories, interview series, or promotional media.',
    included: [
      'Narrative pacing, cut assembly, and footage culling',
      'Dialogue leveling, background audio, and sound mixing',
      'Color correction and basic tone grading',
      'On-screen typography and subtitle formatting',
      'Exports formatted for web, widescreen, and vertical mobile channels',
    ],
  },
  'motion-graphics-animation': {
    summary:
      '2D motion graphics, animated logo reveals, dynamic kinetic typography, and product explainer visuals.',
    whatItIs:
      'We create animated visual assets that illustrate technical concepts, demonstrate software features, or enhance video productions with animated graphical overlays.',
    whoItIsFor:
      'Brands explaining complex technical ideas, software companies showcasing UI flows, or creators needing animated visual identities.',
    included: [
      'Animated explainer graphics and technical illustrations',
      'Logo animation and branded title sequences',
      'Kinetic typography and lower thirds overlays',
      'UI animation walkthroughs and feature showcases',
      'Alpha-channel transparent video and Lottie web exports',
    ],
  },
  'branding-visual-identity': {
    summary:
      'Comprehensive brand identity systems, logo design, visual style guides, and brand typography rules.',
    whatItIs:
      'We develop core brand visual identities that define how an organization presents itself across digital interfaces, marketing communications, and corporate collateral.',
    whoItIsFor:
      'New ventures establishing their initial brand presence or established companies refreshing an outdated identity system.',
    included: [
      'Primary logo, secondary marks, and icon variations',
      'Curated color palettes and typography pairings',
      'Brand style guide documenting usage rules and minimum margins',
      'Social media profile avatars and cover templates',
      'Vector logo master files (SVG, EPS, PDF, PNG)',
    ],
  },
  'ai-creative-production': {
    summary:
      'Exploratory concept art, image generation workflows, and AI-assisted visual ideation.',
    whatItIs:
      'We utilize generative image and media tooling to rapidly prototype creative visual concepts, mood boards, and textured background assets for design campaigns.',
    whoItIsFor:
      'Creative directors, marketing teams, and content creators looking to explore unconventional creative directions or produce concept storyboards.',
    included: [
      'Creative concept mood boards and style explorations',
      'AI-assisted image generation and iterative variations',
      'Asset upscaling, retouching, and composition cleanup',
      'Prompt documentation and reproducibility logs',
      'Final high-resolution artwork curation',
    ],
  },
  'photography-video-production': {
    summary:
      'Pre-production planning, shot composition guidelines, and on-location production coordination.',
    whatItIs:
      'We coordinate and plan visual production requirements, creating shot lists, storyboard guides, and technical capture specifications for brand and product shoots.',
    whoItIsFor:
      'Businesses planning corporate photography, leadership portraits, or product capture sessions.',
    included: [
      'Shot list planning and storyboard development',
      'Lighting and composition mood guidelines',
      'Asset naming conventions and file organization rules',
      'Post-shoot selection curation and raw file delivery',
      'Batch exposure correction and delivery exports',
    ],
  },
  'advertising-creative-design': {
    summary:
      'Campaign creative assets, digital display banners, and multi-format promotional design.',
    whatItIs:
      'We create advertising graphics tailored for digital media channels, ensuring visual hierarchy, clean messaging layout, and responsive aspect-ratio compliance.',
    whoItIsFor:
      'Marketing teams and agencies running awareness or lead generation campaigns across digital channels.',
    included: [
      'Multi-size digital advertising display sets',
      'Static and animated ad creatives',
      'Hero campaign banners and promo graphics',
      'Channel-compliant file size and format exports',
      'Layered source design files',
    ],
  },
  // Digital Marketing & Growth (10 services)
  'search-engine-optimization': {
    summary:
      'Technical SEO, on-page optimization, and structured content architecture to improve organic search visibility.',
    whatItIs:
      'We audit crawlability, site architecture, schema markup, and keyword alignment to help your website rank cleanly across target search queries.',
    whoItIsFor:
      'Businesses seeking sustainable organic search traffic and cleaner technical search health.',
    included: [
      'Technical SEO & Core Web Vitals audit',
      'Keyword research and search intent mapping',
      'On-page metadata, headings, and internal linking',
      'Structured schema markup implementation',
      'Monthly search visibility and indexing reports',
    ],
  },
  'local-seo-gbp-management': {
    summary:
      'Google Business Profile optimization, local citation consistency, and regional map-pack visibility.',
    whatItIs:
      'We optimize your Google Business Profile, local landing pages, and directory listings so nearby customers find accurate business details.',
    whoItIsFor:
      'Multi-location businesses, service providers, and regional brands targeting local search intent.',
    included: [
      'Google Business Profile setup & category tuning',
      'NAP consistency audit across local directories',
      'Location-specific landing page optimization',
      'Local posts, Q&A, and photo updates',
      'Local visibility and map-pack tracking',
    ],
  },
  'ai-search-geo': {
    summary:
      'Generative Engine Optimization (GEO) to structure brand information for AI overviews and answer engines.',
    whatItIs:
      'We structure entity data, authoritative FAQs, and clear factual content so AI search assistants accurately surface and cite your brand.',
    whoItIsFor:
      'Forward-looking companies adapting their search strategy for AI-driven discovery.',
    included: [
      'Entity & structured knowledge graph markup',
      'Conversational FAQ and answer-ready formatting',
      'AI citation & visibility benchmarking',
      'Authoritative brand reference structuring',
      'Ongoing content alignment for AI overviews',
    ],
  },
  'performance-marketing': {
    summary:
      'Targeted paid search, paid social, and conversion-focused media buying.',
    whatItIs:
      'We plan, launch, and optimize paid acquisition campaigns across search and social platforms with clear tracking and audience segmentation.',
    whoItIsFor:
      'Growth teams looking for measurable customer acquisition and structured ad spend management.',
    included: [
      'Campaign architecture across Google & Meta Ads',
      'Audience targeting and keyword bidding setup',
      'Conversion tracking & UTM attribution setup',
      'Ad copy testing and creative iteration',
      'Regular spend pacing and funnel reporting',
    ],
  },
  'social-media-management': {
    summary:
      'Consistent social channel planning, publishing calendars, and community engagement.',
    whatItIs:
      'We manage end-to-end social calendars, visual posts, captions, and audience engagement to keep your brand active and cohesive.',
    whoItIsFor:
      'Brands aiming to maintain a reliable, professional presence across LinkedIn, Instagram, and X.',
    included: [
      'Monthly content calendar and topic pillars',
      'Platform-tailored post copy and visual scheduling',
      'Hashtag and audience engagement guidelines',
      'Profile optimization across active channels',
      'Monthly engagement and reach summaries',
    ],
  },
  'content-marketing': {
    summary:
      'Editorial strategy, long-form articles, case studies, and conversion-focused website copy.',
    whatItIs:
      'We craft clear, research-backed articles, guides, and landing page copy aligned with your buyer journey and brand voice.',
    whoItIsFor:
      'B2B and B2C organizations building authority, educating prospects, and supporting organic search.',
    included: [
      'Editorial roadmap and topic cluster planning',
      'SEO-aligned blog posts and industry guides',
      'Landing page and product messaging copy',
      'Case study and whitepaper structuring',
      'Content refresh and readability audits',
    ],
  },
  'lead-generation': {
    summary:
      'Structured acquisition funnels, high-clarity landing pages, and CRM lead capture workflows.',
    whatItIs:
      'We combine targeted traffic, dedicated conversion pages, and automated CRM routing to turn prospect interest into qualified inquiries.',
    whoItIsFor:
      'Sales-driven teams needing a steady pipeline of structured inbound inquiries.',
    included: [
      'Conversion landing page layout and copy',
      'Lead magnet and inquiry form workflows',
      'CRM & email notification routing',
      'Funnel drop-off and form friction review',
      'Qualification tagging and pipeline handoff',
    ],
  },
  'reputation-management': {
    summary:
      'Review workflows, brand sentiment monitoring, and structured customer trust building.',
    whatItIs:
      'We implement ethical review-request workflows, response templates, and monitoring across key review platforms.',
    whoItIsFor:
      'Service businesses and consumer brands protecting and strengthening public credibility.',
    included: [
      'Automated post-service review request flows',
      'Brand mention and review monitoring setup',
      'Professional response frameworks',
      'Directory profile cleanup and verification',
      'Sentiment tracking summaries',
    ],
  },
  'email-whatsapp-marketing': {
    summary:
      'Automated email sequences, WhatsApp broadcast campaigns, and lifecycle retention flows.',
    whatItIs:
      'We design segmented email and WhatsApp communication journeys for onboarding, nurturing, and customer re-engagement.',
    whoItIsFor:
      'Businesses wanting direct, automated communication with leads and existing customers.',
    included: [
      'Welcome, nurture, and follow-up sequences',
      'WhatsApp Business API campaign templates',
      'Audience segmentation and list hygiene',
      'Responsive email layout templates',
      'Open, click, and reply tracking setup',
    ],
  },
  'digital-marketing-consulting': {
    summary:
      'Channel audits, attribution planning, and full-funnel digital growth roadmaps.',
    whatItIs:
      'We evaluate your existing marketing stack, analytics, and channel mix to prioritize high-leverage initiatives.',
    whoItIsFor:
      'Founders and marketing leaders seeking strategic clarity before scaling spend.',
    included: [
      'Full-funnel channel and analytics audit',
      'Attribution and KPI framework definition',
      'Quarterly channel prioritization roadmap',
      'MarTech and CRM stack recommendations',
      'Executive strategy review sessions',
    ],
  },
  // Business Consulting (8 services)
  'business-strategy-consulting': {
    summary:
      'Long-term positioning, competitive analysis, and structured execution roadmaps.',
    whatItIs:
      'We work with leadership teams to clarify market positioning, define strategic priorities, and align operational execution.',
    whoItIsFor:
      'Founders and executives navigating expansion, new market entry, or organizational alignment.',
    included: [
      'Strategic positioning and value proposition review',
      'Competitive landscape mapping',
      'OKR and quarterly milestone frameworks',
      'Resource allocation planning',
      'Executive advisory workshops',
    ],
  },
  'digital-transformation-consulting': {
    summary:
      'Modernizing legacy operations through cloud platforms, software integration, and connected workflows.',
    whatItIs:
      'We assess outdated manual processes and legacy systems, then blueprint a practical, phased modernization plan.',
    whoItIsFor:
      'Established organizations transitioning away from spreadsheets and disconnected legacy tools.',
    included: [
      'Current-state systems and workflow audit',
      'Target digital architecture blueprint',
      'Phased migration and rollout roadmap',
      'Team onboarding and change-management plan',
      'Vendor and tooling evaluation',
    ],
  },
  'business-process-consulting': {
    summary:
      'Operational audits, standard operating procedures (SOPs), and cross-team workflow optimization.',
    whatItIs:
      'We document core business workflows, identify handoff bottlenecks, and design cleaner, repeatable operating processes.',
    whoItIsFor:
      'Growing teams experiencing operational friction as headcount and client volume increase.',
    included: [
      'End-to-end process mapping and bottleneck review',
      'Standard Operating Procedure (SOP) documentation',
      'Cross-departmental handoff design',
      'Automation opportunity identification',
      'Operational KPI tracking structure',
    ],
  },
  'market-research-analysis': {
    summary:
      'Industry benchmarking, customer segment analysis, and structured opportunity validation.',
    whatItIs:
      'We gather and synthesize market data, competitor offerings, and customer needs to support informed product and market decisions.',
    whoItIsFor:
      'Teams launching new offerings, entering new geographies, or refining pricing and positioning.',
    included: [
      'Target audience and buyer persona research',
      'Competitor feature and positioning matrix',
      'Market sizing and demand trend analysis',
      'Customer feedback synthesis',
      'Actionable research briefing deck',
    ],
  },
  'growth-scaling-strategy': {
    summary:
      'Go-to-market frameworks, revenue operations alignment, and scalable expansion playbooks.',
    whatItIs:
      'We align product, marketing, and sales processes into repeatable go-to-market playbooks designed for sustainable scaling.',
    whoItIsFor:
      'Post-product companies ready to formalize repeatable acquisition and retention engines.',
    included: [
      'Go-to-market (GTM) launch playbook',
      'Sales and marketing funnel alignment',
      'Customer retention and expansion workflows',
      'Unit economics and funnel KPI dashboards',
      'Channel scaling roadmap',
    ],
  },
  'startup-business-consulting': {
    summary:
      'MVP scoping, business model validation, and lean operational foundations for early-stage ventures.',
    whatItIs:
      'We help early-stage founders turn ideas into structured product scopes, clear operating models, and launch-ready plans.',
    whoItIsFor:
      'Founders building zero-to-one products or preparing for market launch.',
    included: [
      'MVP scope and feature prioritization',
      'Business model and pricing structure review',
      'Lean operational and tooling setup',
      'Go-to-market launch checklist',
      'Founder advisory check-ins',
    ],
  },
  'technology-consulting': {
    summary:
      'Software architecture reviews, tech stack selection, and engineering vendor evaluation.',
    whatItIs:
      'We provide vendor-neutral technical guidance on system architecture, scalability, security posture, and build-vs-buy decisions.',
    whoItIsFor:
      'Non-technical founders and engineering leaders making high-impact platform decisions.',
    included: [
      'Architecture and codebase health assessment',
      'Build-vs-buy and stack selection guidance',
      'Cloud cost and scalability review',
      'Security and data governance checklist',
      'Technical roadmap documentation',
    ],
  },
  'ai-adoption-consulting': {
    summary:
      'AI readiness assessments, high-ROI use-case prioritization, and responsible implementation governance.',
    whatItIs:
      'We evaluate your data readiness, workflows, and compliance needs to identify practical AI opportunities without unnecessary hype.',
    whoItIsFor:
      'Leadership teams wanting a clear, grounded plan to adopt AI safely across operations.',
    included: [
      'Data & infrastructure readiness assessment',
      'Prioritized AI use-case matrix',
      'Tooling, model, and integration evaluation',
      'AI usage policy and data privacy guardrails',
      'Pilot scoping and rollout roadmap',
    ],
  },
};

export default servicesDetailsData;
