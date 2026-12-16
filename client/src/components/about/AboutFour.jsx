import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import aboutBg from "../../assets/img/about/about4/bg.webp";
import aboutBg2 from "../../assets/img/about/about4/bg2.webp";
import { contactConfig } from "../../data/contact";
import { serviceCategories, totalServiceCount } from "../../data/services";
import { Icon } from "../common/Icon";

const DIVISION_ICON_MAP = {
  "technology-ai": { icon: "laptop-code", className: "tech-icon" },
  "digital-marketing-growth": { icon: "chart-mixed", className: "tech-icon" },
  "creative-media": { icon: "bezier-curve", className: "media-icon" },
  "business-consulting": { icon: "compass", className: "media-icon" },
};

export const AboutFour = () => {
  const prefersReducedMotion = useReducedMotion();

  // Staggered container animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="td-about-area siara-about-section pt-120 pb-120" id="about-section">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* =========================================================
              LEFT COLUMN: Clean, Professional Dual-Image Showcase
              ========================================================= */}
          <div className="col-lg-6">
            <div className="siara-about-showcase">
              {/* Main Visual: Technology & Engineering Pod */}
              <motion.div
                className="siara-about-card-main"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
                whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={aboutBg}
                  alt="Siarasystems Engineering & AI Pod"
                  width="960"
                  height="600"
                  loading="lazy"
                />
                <div className="siara-card-badge">
                  <span className="siara-badge-dot"></span>
                  <span>Technology & Engineering</span>
                </div>
              </motion.div>

              {/* Accent Overlapping Visual: Creative & Media Studio */}
              <motion.div
                className="siara-about-card-accent"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 35, scale: 0.95 }}
                whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={aboutBg2}
                  alt="Siarasystems Creative & Media Studio"
                  width="600"
                  height="800"
                  loading="lazy"
                />
                <div className="siara-card-badge">
                  <span className="siara-badge-dot media-dot"></span>
                  <span>Creative & Media Studio</span>
                </div>
              </motion.div>

              {/* Floating Capabilities Badge */}
              <motion.div
                className="siara-about-stats-floating"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                whileHover={prefersReducedMotion ? {} : { y: -3, transition: { duration: 0.2 } }}
              >
                <div className="siara-stats-icon">
                  <Icon name="layer-group" />
                </div>
                <div className="siara-stats-text">
                  <span className="siara-stats-title">
                    {totalServiceCount} Specialized Services
                  </span>
                  <span className="siara-stats-subtitle">
                    Across {serviceCategories.length} Integrated Divisions
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* =========================================================
              RIGHT COLUMN: Narrative, Division Cards & CTAs
              ========================================================= */}
          <div className="col-lg-6">
            <motion.div
              className="siara-about-content"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Eyebrow Pill */}
              <motion.div variants={itemVariants} className="siara-about-eyebrow-container mb-20">
                <span className="siara-about-eyebrow-pill">
                  {/* <span className="siara-about-pulse-dot"></span> */}
                  About Siarasystems
                </span>
              </motion.div>

              {/* Section Headline */}
              <motion.h2 variants={itemVariants} className="siara-about-headline mb-25">
                Architecting Intelligent Platforms &{" "}
                <span className="siara-about-headline-accent">Creative Media</span> That Accelerate Scale.
              </motion.h2>

              {/* Mission Narrative */}
              <motion.p variants={itemVariants} className="siara-about-lead-text mb-35">
                Siarasystems operates across four integrated divisions—Technology &amp; AI, Digital Marketing &amp; Growth, Creative &amp; Media, and Business Consulting.
                We unify deep software precision, measurable growth systems, and world-class brand production to turn vision into scalable results.
              </motion.p>

              {/* 4-Division Cards Grid */}
              <motion.div variants={itemVariants} className="siara-about-pillar-grid mb-35">
                <div className="row g-3">
                  {serviceCategories.map((cat, idx) => {
                    const iconMeta = DIVISION_ICON_MAP[cat.slug] || {
                      icon: "layer-group",
                      className: "tech-icon",
                    };
                    return (
                      <div key={cat.slug} className="col-sm-6">
                        <Link
                          to={`/services/${cat.slug}`}
                          className="siara-pillar-card"
                          style={{ padding: "16px 18px" }}
                        >
                          <div>
                            <div
                              className="siara-pillar-header"
                              style={{ marginBottom: "10px" }}
                            >
                              <div
                                className={`siara-pillar-icon ${iconMeta.className}`}
                                style={{
                                  width: "36px",
                                  height: "36px",
                                  fontSize: "15px",
                                }}
                              >
                                <Icon name={iconMeta.icon} />
                              </div>
                              <span className="siara-pillar-tag">
                                DIVISION 0{idx + 1}
                              </span>
                            </div>

                            <h4
                              className="siara-pillar-title"
                              style={{
                                fontSize: "15.5px",
                                marginBottom: "10px",
                                gap: "8px",
                              }}
                            >
                              <span>{cat.title}</span>
                              <Icon
                                name="arrow-up-right"
                                className="siara-pillar-arrow flex-shrink-0"
                              />
                            </h4>
                          </div>

                          <div className="siara-pillar-footer" style={{ paddingTop: "10px" }}>
                            <span>Explore {cat.services.length} Services</span>
                            <Icon name="arrow-right" />
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Bottom Actions: CTA Button & Phone */}
              <motion.div variants={itemVariants} className="siara-about-actions">
                <div className="d-flex align-items-center flex-wrap gap-4">
                  {/* Primary Button */}
                  <Link to="/about" className="siara-about-cta-btn">
                    <span>Discover More About Us</span>
                    <span className="siara-about-arrow-wrap">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="11"
                        height="11"
                        viewBox="0 0 10.00 10.00"
                      >
                        <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                      </svg>
                    </span>
                  </Link>

                  {/* Direct Contact Hotline */}
                  <a href={`tel:${contactConfig.phone.raw}`} className="siara-about-contact-hotline">
                    <div className="siara-about-hotline-icon">
                      <Icon name="phone-volume" />
                    </div>
                    <div className="siara-about-hotline-meta">
                      <span className="siara-about-hotline-label">Direct Inquiry</span>
                      <span className="siara-about-hotline-number">{contactConfig.phone.display}</span>
                    </div>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
