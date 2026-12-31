/**
 * About Page Content (/about)
 * Source: about-page-content.pdf
 *
 * Hidden sections (omit until real, confirmed data exists):
 * - story.foundingLine: string (e.g. "Founded in <YEAR> in Jabalpur, Madhya Pradesh.")
 * - whyUs.stats: Array<{ value: string, label: string }>
 * - timeline: { eyebrow?: string, h2: string, items: Array<{ year: string, title: string, text: string }> }
 * - team: { eyebrow?: string, h2: string, intro?: string, items: Array<{ name: string, role: string, bio?: string, img?: string, linkedin?: string }> }
 * - clients: { eyebrow?: string, h2: string, intro?: string, items: Array<{ name: string, industry?: string, summary?: string, logo?: string }>, cta?: { label: string, href: string } }
 */
export const aboutPageData = {
  seo: {
    title: "About Siarasystems | AI & Software Company in India",
    description:
      "Learn about Siarasystems, an AI and software development company based in Jabalpur helping businesses across India build, grow and transform digitally.",
    ogTitle: "About Siarasystems — We Build. We Grow. We Transform.",
    ogDescription:
      "Based in Jabalpur and serving businesses across India, Siarasystems brings technology, digital marketing, creative and consulting together as one team.",
  },

  hero: {
    eyebrow: "About Us",
    h1: "About Siarasystems",
    paragraph:
      "We are an AI and software development company based in Jabalpur, Madhya Pradesh, helping startups and businesses across India build digital products, strengthen their brands and grow with confidence.",
    tagline: "We Build. We Grow. We Transform.",
    primaryCta: {
      label: "Start Your Project",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/services",
    },
  },

  story: {
    eyebrow: "Our Story",
    h2: "Built to Engineer, Market, Create and Transform",
    paragraphs: [
      "Siarasystems was founded with a simple observation: businesses were losing time, money and momentum by coordinating separate vendors for software, design and marketing — each working in isolation, none accountable for the final result.",
      "So we built one integrated team. Four specialised divisions — Technology & AI, Digital Marketing & Growth, Creative & Media, and Business Consulting — working together on the same goal: your growth. The team that plans your product can design it, build it, launch it and market it, with one point of accountability from start to finish.",
      "Based in Jabalpur and working with clients across India, we combine the accountability of a real, reachable company with the capability of a full-service technology and growth partner. Whether you are a startup building your first product or an established business modernising its systems, we meet you where you are — and build what your next stage needs.",
    ],
  },

  divisions: {
    eyebrow: "What We Do",
    h2: "Four Divisions, One Accountable Team",
    intro:
      "Every division is specialised. Together, they cover the complete journey from idea to income.",
    items: [
      {
        slug: "technology-ai",
        description:
          "Custom software, AI solutions and automation, web applications, mobile apps, cloud systems and SaaS products — engineered to be secure, scalable and ready for real users.",
        ctaLabel: "Explore Technology & AI",
      },
      {
        slug: "digital-marketing-growth",
        description:
          "SEO, performance marketing, social media, content and conversion optimisation that turn online visibility into enquiries, leads and revenue.",
        ctaLabel: "Explore Digital Marketing",
      },
      {
        slug: "creative-media",
        description:
          "Brand identity, UI/UX design, video production and motion graphics that give your business a premium, credible and memorable face.",
        ctaLabel: "Explore Creative & Media",
      },
      {
        slug: "business-consulting",
        description:
          "Business strategy, digital transformation, technology and AI adoption consulting — clear direction before you invest.",
        ctaLabel: "Explore Business Consulting",
      },
    ],
    servicesLine:
      "{{serviceCount}} services across four divisions — start with one, or combine them into one growth plan.",
    cta: {
      label: "View All Services",
      href: "/services",
    },
  },

  missionVisionValues: {
    eyebrow: "What Drives Us",
    h2: "Our Mission, Vision and Values",
    mission: {
      title: "Our Mission",
      text: "To help businesses across India build better digital products and grow faster — with honest advice, quality engineering and marketing that is accountable to results.",
    },
    vision: {
      title: "Our Vision",
      text: "To be India's most trusted build-and-grow partner for startups and growing businesses — the team companies call when technology and growth must work together.",
    },
    values: {
      title: "Our Values",
      items: [
        {
          title: "1. Business First",
          text: "We start with your goal, your users and your revenue — technology decisions come after, never before.",
        },
        {
          title: "2. Honest Advice",
          text: "If you don't need it, we will tell you. We would rather lose a project than sell the wrong solution.",
        },
        {
          title: "3. Quality Without Shortcuts",
          text: "Clean code, thoughtful design and campaigns built properly — because shortcuts always cost more later.",
        },
        {
          title: "4. Transparency",
          text: "Clear scope, clear timelines, regular updates. You always know what is happening with your project and your money.",
        },
        {
          title: "5. Long-Term Partnership",
          text: "Launch is not the finish line. We stay with our clients through support, improvements and the next stage of growth.",
        },
        {
          title: "6. Practical Innovation",
          text: "AI and new technology only where they save time, reduce cost or create revenue — never as decoration.",
        },
      ],
    },
  },

  whyUs: {
    eyebrow: "Why Siarasystems",
    h2: "Why Businesses Choose Siarasystems",
    items: [
      {
        title: "One team, complete journey",
        text: "strategy, design, development and marketing without vendor coordination.",
      },
      {
        title: "India-wide delivery",
        text: "structured remote process with scheduled meetings, demos and transparent milestones.",
      },
      {
        title: "Local accountability",
        text: "a real company based in Jabalpur, reachable and responsible for its work.",
      },
      {
        title: "Built to scale",
        text: "architecture and marketing systems designed for your next stage, not just launch day.",
      },
      {
        title: "Support after launch",
        text: "maintenance, enhancements and growth support as your business evolves.",
      },
    ],
  },

  process: {
    eyebrow: "Our Process",
    h2: "How We Work With You",
    steps: [
      {
        title: "1. Discover",
        text: "We understand your business, users and goals — and tell you honestly what to build, what to skip and what it will take.",
      },
      {
        title: "2. Design",
        text: "Wireframes, UI/UX and a clear roadmap, so you see the experience before development begins.",
      },
      {
        title: "3. Build",
        text: "Development and campaign setup in planned stages, with regular demos and progress updates.",
      },
      {
        title: "4. Launch",
        text: "Testing, deployment and go-live support, with training for your team where needed.",
      },
      {
        title: "5. Grow",
        text: "Post-launch support, new features, SEO and marketing — continuous improvement, not a one-time delivery.",
      },
    ],
  },

  whereWeWork: {
    eyebrow: "Where We Work",
    h2: "Based in Jabalpur. Serving Businesses Across India.",
    paragraphBeforeCities:
      "Our base is Jabalpur, Madhya Pradesh — and our clients are everywhere in India. Projects run through a structured remote process: online discovery meetings, shared milestones, regular demos and transparent reporting. Local businesses get a team they can meet; clients in ",
    cities: [
      "Bhopal",
      "Indore",
      "Raipur",
      "Delhi",
      "Mumbai",
      "Bengaluru",
      "Hyderabad",
      "Pune",
    ],
    paragraphAfterCities:
      " and beyond get the same team, the same process and the same accountability.",
    cta: {
      label: "Discuss Your Project",
      href: "/contact",
    },
  },

  faqs: {
    eyebrow: "FAQs",
    h2: "Questions About Siarasystems",
    items: [
      {
        q: "What is Siarasystems?",
        a: "Siarasystems is an AI and software development company based in Jabalpur, Madhya Pradesh, serving businesses across India through four divisions: Technology & AI, Digital Marketing & Growth, Creative & Media, and Business Consulting.",
      },
      {
        q: "Where is Siarasystems located?",
        a: "We are based in Jabalpur and work with clients across India through a structured remote process with regular meetings, demos and progress updates.",
      },
      {
        q: "What services does Siarasystems offer?",
        a: "{{serviceCount}} services across four divisions — including custom software development, AI solutions, web and mobile app development, SEO, performance marketing, brand and UI/UX design, video production and business consulting.",
      },
      {
        q: "Who does Siarasystems work with?",
        a: "Startups building their first product, growing businesses modernising their systems and marketing, and established companies that need a reliable technology and growth partner.",
      },
      {
        q: "How do we start working with Siarasystems?",
        a: "Start with a discovery conversation about your goals and timeline. We then share a clear proposal with scope, approach, timeline and investment — before any commitment.",
      },
    ],
  },

  finalCta: {
    h2: "Let's Build Something Worth Growing",
    paragraph:
      "Tell us about your product idea, your business challenge or your growth goal. Our team will respond with honest advice and a clear next step.",
    primaryCta: {
      label: "Start Your Project",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/services",
    },
  },

  // use only when real photos are added
  imageAlts: {
    hero: "Siarasystems team in Jabalpur planning AI, software and digital growth projects for clients across India",
    story:
      "Siarasystems office in Jabalpur — AI, software, marketing and creative team working together",
    "technology-ai":
      "Custom software and AI development team at Siarasystems",
    "digital-marketing-growth":
      "Digital marketing and SEO growth team at Siarasystems",
    "creative-media":
      "Brand, UI/UX design and video production team at Siarasystems",
    "business-consulting":
      "Business strategy and digital transformation consulting at Siarasystems",
  },
};

export default aboutPageData;
