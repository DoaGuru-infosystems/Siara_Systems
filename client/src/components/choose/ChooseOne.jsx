import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { chooseItems } from "../../data/choose";
import { Icon } from "../common/Icon";

const chooseIcons = [
  // 01. Integrated Delivery
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  // 02. Modern Architecture
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  // 03. Targeted AI Solutions
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  // 04. Cohesive Brand Identity
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  // 05. Agile Engineering
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  ),
  // 06. Transparent Collaboration
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  // 07. Resilient Cloud Systems
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      <polyline points="9.5 14 11.5 16 15 12" />
    </svg>
  ),
  // 08. Long-Term Partnership
  (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
];

const chooseEnrichments = [
  {
    group: "strategy",
    tag: "Unified Workflow",
    ctaLabel: "Explore All Services",
    ctaTo: "/services",
    highlights: [
      "Engineering, AI, creative & marketing aligned from day one",
      "Zero handoff friction between separate agencies",
      "Single roadmap covering build, brand, and growth",
    ],
  },
  {
    group: "engineering",
    tag: "Clean Codebases",
    ctaLabel: "Explore Technology & AI",
    ctaTo: "/services/technology-ai",
    highlights: [
      "Modular architecture built for long-term maintainability",
      "Clean API contracts and documented data schemas",
      "Structured to scale smoothly as features expand",
    ],
  },
  {
    group: "engineering",
    tag: "Practical AI",
    ctaLabel: "Explore AI Solutions",
    ctaTo: "/services/technology-ai#artificial-intelligence-solutions",
    highlights: [
      "Focused on real workflow bottlenecks, not hype",
      "Custom RAG, voice/chat agents, and CRM automation",
      "Clear validation guardrails around business data",
    ],
  },
  {
    group: "strategy",
    tag: "Brand Consistency",
    ctaLabel: "Explore Creative & Media",
    ctaTo: "/services/creative-media",
    highlights: [
      "Unified typography, color systems, and visual language",
      "Design assets ready for web, product, and campaigns",
      "Cohesive identity across every customer touchpoint",
    ],
  },
  {
    group: "engineering",
    tag: "Iterative Sprints",
    ctaLabel: "Explore Software Engineering",
    ctaTo: "/services/technology-ai#custom-software-development",
    highlights: [
      "Structured sprint cycles with visible progress",
      "Automated build checks and quality reviews",
      "Fast feedback loops before production release",
    ],
  },
  {
    group: "strategy",
    tag: "Clear Communication",
    ctaLabel: "Talk With Our Team",
    ctaTo: "/contact",
    highlights: [
      "Direct communication with builders and strategists",
      "Clear milestone definitions and technical documentation",
      "Full transparency on project scope and priorities",
    ],
  },
  {
    group: "engineering",
    tag: "Cloud & DevOps",
    ctaLabel: "Explore Cloud & DevOps",
    ctaTo: "/services/technology-ai#cloud-devops-solutions",
    highlights: [
      "Automated CI/CD deployment pipelines",
      "Proactive monitoring and structured error logging",
      "Security-first configuration and access controls",
    ],
  },
  {
    group: "strategy",
    tag: "Ongoing Scale",
    ctaLabel: "Explore Business Consulting",
    ctaTo: "/services/business-consulting",
    highlights: [
      "Post-launch optimization and iterative upgrades",
      "Continuous alignment as business goals evolve",
      "Dedicated advisory for new features and growth",
    ],
  },
];

const filterTabs = [
  { id: "all", label: "All Advantages" },
  { id: "engineering", label: "Engineering & AI" },
  { id: "strategy", label: "Brand & Strategy" },
];

export const ChooseOne = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const enrichedItems = chooseItems.map((item, idx) => ({
    ...item,
    index: idx,
    icon: chooseIcons[idx % chooseIcons.length],
    ...chooseEnrichments[idx % chooseEnrichments.length],
  }));

  const visibleItems =
    activeFilter === "all"
      ? enrichedItems
      : enrichedItems.filter((item) => item.group === activeFilter);

  const activeItem =
    visibleItems.find((item) => item.index === selectedIndex) || visibleItems[0];

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextList =
      filterId === "all"
        ? enrichedItems
        : enrichedItems.filter((item) => item.group === filterId);
    if (nextList.length > 0) {
      setSelectedIndex(nextList[0].index);
    }
  };

  const handleStep = (dir) => {
    const pos = visibleItems.findIndex((item) => item.index === activeItem.index);
    const nextPos = (pos + dir + visibleItems.length) % visibleItems.length;
    setSelectedIndex(visibleItems[nextPos].index);
  };

  return (
    <section className="siara-choose-section pt-130 pb-130">
      <div className="container">
        {/* Header Row + Interactive Filter Tabs */}
        <div className="row justify-content-between align-items-end mb-50 g-4">
          <div className="col-lg-6">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                WHY CHOOSE US
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Why Choose{" "}
              <span className="siara-about-headline-accent">Siarasystems</span>.
            </h2>
          </div>

          <div className="col-lg-6 d-flex justify-content-lg-end">
            <div className="siara-tabs-pill-wrap" role="tablist" aria-label="Filter advantages">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`siara-showcase-tab ${isActive ? "active" : ""}`}
                    onClick={() => handleFilterChange(tab.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="chooseFilterPill"
                        className="siara-tab-bg-highlight"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="siara-tab-title">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Split Layout: Left Spotlight + Right Clickable Grid */}
        <div className="row g-4 align-items-stretch">
          {/* Left Sticky Spotlight Card */}
          <div className="col-lg-5">
            <div className="siara-choose-spotlight">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  className="siara-choose-spotlight-inner"
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? {} : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="siara-choose-spot-meta">
                    <span className="siara-choose-spot-tag">{activeItem.tag}</span>
                    <span className="siara-choose-spot-counter">
                      {String(activeItem.index + 1).padStart(2, "0")} /{" "}
                      {String(enrichedItems.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="siara-choose-spot-icon" aria-hidden="true">
                    {activeItem.icon}
                  </div>

                  <h3 className="siara-choose-spot-title">{activeItem.title}</h3>
                  <p className="siara-choose-spot-desc">{activeItem.description}</p>

                  <ul className="siara-choose-spot-list">
                    {activeItem.highlights.map((point, idx) => (
                      <li key={idx}>
                        <Icon name="check" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="siara-choose-spot-footer">
                    <Link to={activeItem.ctaTo} className="siara-choose-spot-cta">
                      <span>{activeItem.ctaLabel}</span>
                      <Icon name="arrow-right" />
                    </Link>

                    <div className="siara-choose-spot-arrows">
                      <button
                        type="button"
                        className="siara-choose-arrow-btn"
                        aria-label="Previous advantage"
                        onClick={() => handleStep(-1)}
                      >
                        <Icon name="arrow-left" />
                      </button>
                      <button
                        type="button"
                        className="siara-choose-arrow-btn"
                        aria-label="Next advantage"
                        onClick={() => handleStep(1)}
                      >
                        <Icon name="arrow-right" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Interactive Selector Cards */}
          <div className="col-lg-7">
            <div className="row g-3 h-100">
              {visibleItems.map((item) => {
                const isSelected = item.index === activeItem.index;
                const num = String(item.index + 1).padStart(2, "0");

                return (
                  <div key={item.id} className="col-sm-6 d-flex">
                    <motion.button
                      type="button"
                      aria-pressed={isSelected}
                      className={`siara-choose-selector w-100 ${
                        isSelected ? "is-selected" : ""
                      }`}
                      onClick={() => setSelectedIndex(item.index)}
                      onMouseEnter={() => setSelectedIndex(item.index)}
                      whileHover={prefersReducedMotion ? {} : { y: -3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="siara-choose-selector-top">
                        <span className="siara-choose-icon-box" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="siara-choose-step">{num}</span>
                      </div>

                      <div className="siara-choose-selector-body">
                        <h4 className="siara-choose-selector-title">{item.title}</h4>
                        <p className="siara-choose-selector-desc">{item.description}</p>
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseOne;
