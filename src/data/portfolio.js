import bg from "../assets/img/portfolio/portfolio4/bg.png";
import bg2 from "../assets/img/portfolio/portfolio4/bg2.png";
import bg3 from "../assets/img/portfolio/portfolio4/bg3.png";
import bg4 from "../assets/img/portfolio/portfolio4/bg4.png";

/**
 * Portfolio Case Studies Data (Single Source of Truth)
 * NOTE: All portfolio items are sample placeholders across the 2 categories.
 * No marketing or campaign wording. Filter tabs: All, Technology & AI, Creative & Media.
 */
export const portfolioConfig = {
  placeholder: true,
  eyebrow: "Case Studies",
  title: "Featured Works",
};

export const portfolioTabs = [
  { id: "all", label: "All Projects" },
  { id: "technology-ai", label: "Technology & AI" },
  { id: "creative-media", label: "Creative & Media" },
];

export const portfolioItems = [
  {
    id: 1,
    placeholder: true,
    href: "/portfolio",
    src: bg,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    tags: ["[Sample]", "Technology & AI", "Workflow Automation"],
    title: "Sample AI-Driven Workflow Automation Platform",
    description:
      "Architected custom automation agents and integrated enterprise APIs to automate operational routines and data syncing.",
  },
  {
    id: 2,
    placeholder: true,
    href: "/portfolio",
    src: bg2,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    tags: ["[Sample]", "Technology & AI", "Cloud Infrastructure"],
    title: "Sample Enterprise Cloud Microservices Architecture",
    description:
      "Containerized microservices deployments with automated CI/CD pipelines, autoscaling, and centralized monitoring.",
  },
  {
    id: 3,
    placeholder: true,
    href: "/portfolio",
    src: bg,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    tags: ["[Sample]", "Technology & AI", "Web & Mobile App"],
    title: "Sample Cross-Platform Application Suite",
    description:
      "Engineered responsive web and mobile interfaces connected to secure backend services with real-time state synchronization.",
  },
  {
    id: 4,
    placeholder: true,
    href: "/portfolio",
    src: bg4,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    tags: ["[Sample]", "Creative & Media", "Visual Identity"],
    title: "Sample Corporate Brand Identity & Design System",
    description:
      "Created unified visual guidelines, typographic scales, iconography, and master asset packages for cohesive brand communication.",
  },
  {
    id: 5,
    placeholder: true,
    href: "/portfolio",
    src: bg3,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    tags: ["[Sample]", "Creative & Media", "Video Production"],
    title: "Sample Commercial Video Production & Post-Production",
    description:
      "Structured narrative pacing, multicam video editing, sound design, color grading, and exports tailored for cross-platform delivery.",
  },
  {
    id: 6,
    placeholder: true,
    href: "/portfolio",
    src: bg4,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    tags: ["[Sample]", "Creative & Media", "Motion Graphics"],
    title: "Sample Motion Graphics & Explainer Animation",
    description:
      "Animated technical explainer videos and visual storytelling assets designed to communicate complex service features simply.",
  },
];
