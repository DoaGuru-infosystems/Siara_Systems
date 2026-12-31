import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import BG from "../../assets/img/breadcrumb/bg.webp";
import { serviceCategories, totalServiceCount } from "../../data/services";
import { Icon } from "../common/Icon";

const divisionDeckIcons = {
  "technology-ai": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  "digital-marketing-growth": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  "creative-media": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    </svg>
  ),
  "business-consulting": (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
};

/**
 * Inner Page Hero / Breadcrumb Banner:
 * - Left: Breadcrumb pill, editorial H1, description & CTAs
 * - Right: 3D Diagonal Stacked Card Deck for the 4 service divisions
 *   with smooth auto-shuffle & hover/click interaction
 */
export const Breadcrumb = ({ title, subtitle, description, breadcrumbItems }) => {
  const [frontIndex, setFrontIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const total = serviceCategories.length;

  useEffect(() => {
    if (isPaused || prefersReducedMotion || total === 0) return undefined;
    const timer = setInterval(() => {
      setFrontIndex((prev) => (prev + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, total]);

  const handleStep = (dir) => {
    setFrontIndex((prev) => (prev + dir + total) % total);
  };

  return (
    <section className="siara-inner-hero">
      <div
        className="siara-inner-hero-bg"
        style={{ backgroundImage: `url(${BG})` }}
        aria-hidden="true"
      ></div>
      <div className="siara-inner-hero-overlay" aria-hidden="true"></div>
      <div className="siara-inner-hero-glow" aria-hidden="true"></div>

      <div className="container position-relative z-2">
        <div className="row align-items-center g-5">
          {/* Left Column: Breadcrumb, Title, Description & CTAs */}
          <div className="col-lg-6">
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <nav className="siara-breadcrumb-pill mb-25" aria-label="Breadcrumb">
                {Array.isArray(breadcrumbItems) && breadcrumbItems.length > 0 ? (
                  breadcrumbItems.map((item, idx) => {
                    const isLast = idx === breadcrumbItems.length - 1;
                    return (
                      <React.Fragment key={`${item.label}-${idx}`}>
                        {idx > 0 && (
                          <span className="siara-breadcrumb-sep" aria-hidden="true">/</span>
                        )}
                        {item.to && !isLast ? (
                          <Link to={item.to} className="siara-breadcrumb-home">
                            {idx === 0 && (
                              <Icon name="house" className="me-1" aria-hidden="true" />
                            )}
                            {item.label}
                          </Link>
                        ) : (
                          <span className="siara-breadcrumb-current" aria-current="page">
                            {item.label}
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })
                ) : (
                  <>
                    <Link to="/" className="siara-breadcrumb-home">
                      <Icon name="house" className="me-1" aria-hidden="true" />
                      Home
                    </Link>
                    <span className="siara-breadcrumb-sep" aria-hidden="true">/</span>
                    <span className="siara-breadcrumb-current">{subtitle || title}</span>
                  </>
                )}
              </nav>

              <h1 className="siara-inner-hero-title">
                {title}
                <span className="siara-inner-hero-dot" aria-hidden="true">.</span>
              </h1>

              {description && (
                <p className="siara-inner-hero-desc mb-30">{description}</p>
              )}

              <div className="siara-inner-hero-actions">
                <Link to="/services" className="siara-footer-btn-primary">
                  <span>Explore {totalServiceCount} Services</span>
                  <Icon name="arrow-right" />
                </Link>
                <Link to="/contact" className="siara-footer-btn-ghost">
                  <span>Start a Project</span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Stacked Card Deck for 4 Divisions */}
          <div className="col-lg-6">
            <div
              className="siara-deck-wrapper"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="siara-deck-stage">
                {serviceCategories.map((cat, idx) => {
                  const pos = (idx - frontIndex + total) % total; // 0 = front, 1..3 = back right
                  const isFront = pos === 0;

                  // Diagonal 3D stack offsets matching the reference deck
                  const xOffset = pos * 26;
                  const yOffset = -pos * 22;
                  const scale = 1 - pos * 0.035;
                  const zIndex = total - pos;
                  const opacity = isFront ? 1 : Math.max(0.72, 1 - pos * 0.08);

                  return (
                    <motion.div
                      key={cat.slug}
                      className={`siara-deck-card ${isFront ? "is-front" : ""}`}
                      style={{ zIndex }}
                      animate={{
                        x: xOffset,
                        y: yOffset,
                        scale,
                        opacity,
                        rotateY: -10,
                        rotateX: 3,
                      }}
                      whileHover={
                        prefersReducedMotion || isFront
                          ? {}
                          : { y: yOffset - 8, x: xOffset + 4 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 26,
                      }}
                      onClick={() => {
                        if (!isFront) setFrontIndex(idx);
                      }}
                    >
                      <div className="siara-deck-card-header">
                        <span className="siara-deck-icon-circle" aria-hidden="true">
                          {divisionDeckIcons[cat.slug] || divisionDeckIcons["business-consulting"]}
                        </span>
                        <div className="siara-deck-header-text">
                          <h3 className="siara-deck-title">{cat.title}</h3>
                          <span className="siara-deck-count">
                            {String(idx + 1).padStart(2, "0")} · {cat.services.length} Services
                          </span>
                        </div>
                      </div>

                      <p className="siara-deck-desc">{cat.description}</p>

                      <div className="siara-deck-footer">
                        <Link
                          to={`/services/${cat.slug}`}
                          className="siara-deck-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Explore Division</span>
                          <Icon name="arrow-right" />
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Deck Navigation Dots & Arrows */}
              <div className="siara-deck-controls">
                <div className="siara-deck-dots" aria-label="Select division card">
                  {serviceCategories.map((cat, idx) => (
                    <button
                      key={cat.slug}
                      type="button"
                      className={`siara-deck-dot ${idx === frontIndex ? "is-active" : ""}`}
                      onClick={() => setFrontIndex(idx)}
                      aria-label={`Show ${cat.title}`}
                    />
                  ))}
                </div>

                <div className="siara-choose-spot-arrows">
                  <button
                    type="button"
                    className="siara-choose-arrow-btn"
                    aria-label="Previous division card"
                    onClick={() => handleStep(-1)}
                  >
                    <Icon name="arrow-left" />
                  </button>
                  <button
                    type="button"
                    className="siara-choose-arrow-btn"
                    aria-label="Next division card"
                    onClick={() => handleStep(1)}
                  >
                    <Icon name="arrow-right" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;
