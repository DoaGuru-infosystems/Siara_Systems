import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { videoConfig } from "../../data/video";
import { Icon } from "../common/Icon";

const executionPillars = [
  {
    id: "strategy",
    step: "01",
    label: "Discovery & Strategy",
    icon: "fa-light fa-compass",
    detail: "Technical scoping, business process audits, and clear execution roadmaps before a single line of code is written.",
  },
  {
    id: "engineering",
    step: "02",
    label: "Engineering & AI",
    icon: "fa-light fa-microchip-ai",
    detail: "Production web apps, SaaS platforms, workflow automation, and custom AI agents built for speed and reliability.",
  },
  {
    id: "creative",
    step: "03",
    label: "Creative & Media",
    icon: "fa-light fa-palette",
    detail: "Cohesive brand systems, UI/UX design, motion graphics, and high-converting campaign visuals tailored to your audience.",
  },
  {
    id: "growth",
    step: "04",
    label: "Marketing & Scale",
    icon: "fa-light fa-chart-line-up",
    detail: "Technical SEO, AI Search (GEO), performance media, and lifecycle automation to turn attention into pipeline.",
  },
];

export const VideoAreaThree = () => {
  const [activeId, setActiveId] = useState("engineering");
  const prefersReducedMotion = useReducedMotion();
  const activePillar = executionPillars.find((p) => p.id === activeId) || executionPillars[0];

  return (
    <section className="siara-showcase-reel-section pt-130 pb-130">
      <div className="container">
        {/* Header Row (Matches AboutFour & ServiceAreaThree Heading Style) */}
        <div className="row justify-content-between align-items-end mb-55 g-4">
          <div className="col-lg-8">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                DIGITAL CAPABILITIES &amp; EXECUTION
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Engineered for{" "}
              <span className="siara-about-headline-accent">Scalable Growth</span>.
            </h2>
          </div>

          <div className="col-lg-4 d-flex justify-content-lg-end">
            <Link to="/contact" className="td-btn td-btn-border">
              Start a Project
              <Icon name="arrow-right" className="ms-2" />
            </Link>
          </div>
        </div>

        {/* Cinema Stage Card */}
        <motion.div
          className="siara-reel-frame"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background Poster Image */}
          <img
            className="siara-reel-bg-img"
            src={videoConfig.posterImg}
            alt={videoConfig.alt}
            width="1290"
            height="600"
            loading="lazy"
          />

          {/* Cinematic Dark Overlay */}
          <div className="siara-reel-overlay" aria-hidden="true"></div>

          {/* Foreground Content */}
          <div className="siara-reel-content">
            {/* Top Bar */}
            <div className="siara-reel-top">
              <span className="siara-reel-badge">
                <span className="siara-reel-badge-dot"></span>
                INTEGRATED DELIVERY MODEL
              </span>

              <Link to="/services" className="siara-reel-explore-link">
                <span>33 Services · 4 Divisions</span>
                <Icon name="arrow-up-right" />
              </Link>
            </div>

            {/* Bottom Split: Headline + Interactive 4-Pillar Switcher */}
            <div className="siara-reel-bottom">
              <div className="siara-reel-copy">
                <h3 className="siara-reel-title">{videoConfig.bigTitle}</h3>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activePillar.id}
                    className="siara-reel-desc"
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? {} : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    {activePillar.detail}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Interactive Execution Tabs */}
              <div className="siara-reel-pillars" role="tablist" aria-label="Execution Pillars">
                {executionPillars.map((pillar) => {
                  const isActive = pillar.id === activeId;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`siara-reel-pillar-btn ${isActive ? "is-active" : ""}`}
                      onClick={() => setActiveId(pillar.id)}
                      onMouseEnter={() => setActiveId(pillar.id)}
                    >
                      <span className="siara-reel-pillar-step">{pillar.step}</span>
                      <span className="siara-reel-pillar-label">{pillar.label}</span>
                      <Icon name={pillar.icon} className="siara-reel-pillar-icon" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoAreaThree;
