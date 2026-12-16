import techAiImg from "../assets/img/service/category-tech-ai.webp";
import aboutTechImg from "../assets/img/about/about4/bg.webp";
import heroTechImg from "../assets/img/hero/hero4/bg3.webp";
import creativeMediaImg from "../assets/img/service/category-creative-media.webp";
import aboutCreativeImg from "../assets/img/about/about4/bg2.webp";
import heroCreativeImg from "../assets/img/hero/hero4/bg2.webp";

/**
 * Portfolio Case Studies Data (Single Source of Truth)
 * NOTE: All portfolio items are sample placeholders across categories.
 * Filter tabs: All, Technology & AI, Creative & Media.
 */
export const portfolioConfig = {
  placeholder: true,
  eyebrow: "Selected Case Studies",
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
    src: techAiImg,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    tags: ["Sample", "Workflow Automation", "AI Agents"],
    title: "AI-Driven Workflow Automation Platform",
    description:
      "Architected custom automation agents and integrated enterprise APIs to automate operational routines and data syncing.",
  },
  {
    id: 2,
    placeholder: true,
    href: "/portfolio",
    src: aboutTechImg,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    tags: ["Sample", "Cloud Infrastructure", "DevOps"],
    title: "Enterprise Cloud Microservices Architecture",
    description:
      "Containerized microservices deployments with automated CI/CD pipelines, autoscaling, and centralized monitoring.",
  },
  {
    id: 3,
    placeholder: true,
    href: "/portfolio",
    src: heroTechImg,
    categorySlug: "technology-ai",
    categoryLabel: "Technology & AI",
    tags: ["Sample", "Web & Mobile App", "SaaS"],
    title: "Cross-Platform Application Suite",
    description:
      "Engineered responsive web and mobile interfaces connected to secure backend services with real-time state synchronization.",
  },
  {
    id: 4,
    placeholder: true,
    href: "/portfolio",
    src: creativeMediaImg,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    tags: ["Sample", "Visual Identity", "Design System"],
    title: "Corporate Brand Identity & Design System",
    description:
      "Created unified visual guidelines, typographic scales, iconography, and master asset packages for cohesive brand communication.",
  },
  {
    id: 5,
    placeholder: true,
    href: "/portfolio",
    src: heroCreativeImg,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    tags: ["Sample", "Video Production", "Post-Production"],
    title: "Commercial Video Production & Editing",
    description:
      "Structured narrative pacing, multicam video editing, sound design, color grading, and exports tailored for cross-platform delivery.",
  },
  {
    id: 6,
    placeholder: true,
    href: "/portfolio",
    src: aboutCreativeImg,
    categorySlug: "creative-media",
    categoryLabel: "Creative & Media",
    tags: ["Sample", "Motion Graphics", "Explainer"],
    title: "Motion Graphics & Explainer Animation",
    description:
      "Animated technical explainer videos and visual storytelling assets designed to communicate complex service features simply.",
  },
];
