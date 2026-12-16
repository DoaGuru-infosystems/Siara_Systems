import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { serviceCategories, allServices } from "../../data/services";
import { Icon } from "../common/Icon";

export const ServiceAreaFour = () => {
  const [activeDivision, setActiveDivision] = useState("technology-ai");
  const prefersReducedMotion = useReducedMotion();

  // Active category data
  const currentCategory = serviceCategories.find((c) => c.slug === activeDivision) || serviceCategories[0];
  const servicesList = currentCategory.services.map((s) => ({
    ...s,
    categoryTitle: currentCategory.title,
    categorySlug: currentCategory.slug,
    href: `/services/${currentCategory.slug}#${s.slug}`,
  }));

  // Selected service on the live stage
  const [selectedSlug, setSelectedSlug] = useState(servicesList[0]?.slug || "artificial-intelligence-solutions");

  // Ensure active service is in sync with category
  const activeService =
    servicesList.find((s) => s.slug === selectedSlug) || servicesList[0];

  const handleDivisionChange = (slug) => {
    setActiveDivision(slug);
    const cat = serviceCategories.find((c) => c.slug === slug);
    if (cat && cat.services.length > 0) {
      setSelectedSlug(cat.services[0].slug);
    }
  };

  return (
    <section className="td-service-area siara-showcase-section pt-130 pb-130" id="services-section">
      <div className="container">
        {/* =========================================================
            HEADER: Eyebrow, Title & Division Switcher
            ========================================================= */}
        <div className="row justify-content-between align-items-end mb-60 g-4">
          <div className="col-lg-7">
            <div className="siara-services-eyebrow-wrap mb-15">
              <span className="siara-services-eyebrow">
                <span className="siara-services-pulse-dot"></span>
                INTERACTIVE CAPABILITIES SHOWCASE
              </span>
            </div>

            <h2 className="td-section-title siara-services-headline mb-0">
              Explore Our Core Capabilities &{" "}
              <span className="siara-services-headline-accent">Specialized Services</span>.
            </h2>
          </div>

          <div className="col-lg-5">
            {/* Division Switcher Tabs */}
            <div className="siara-showcase-tabs d-flex justify-content-lg-end">
              <div className="siara-tabs-pill-wrap" role="tablist">
                {serviceCategories.map((category) => {
                  const isActive = activeDivision === category.slug;
                  return (
                    <button
                      key={category.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`siara-showcase-tab ${isActive ? "active" : ""}`}
                      onClick={() => handleDivisionChange(category.slug)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeShowcaseTab"
                          className="siara-tab-bg-highlight"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="siara-tab-title">{category.title}</span>
                      <span className={`siara-tab-count ${isActive ? "active-count" : ""}`}>
                        {category.services.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            SPLIT-SCREEN SHOWCASE: Left Stage & Right Interactive List
            ========================================================= */}
        <div className="row g-5 align-items-start">
          {/* -----------------------------------------------------
              LEFT COLUMN: Live Stage (Sticky Dynamic Preview Card)
              ----------------------------------------------------- */}
          <div className="col-lg-5">
            <div className="siara-showcase-stage-sticky">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  className="siara-stage-card"
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? {} : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Top Meta Bar */}
                  <div className="siara-stage-header">
                    <span className="siara-stage-division-tag">
                      {activeDivision === "technology-ai" ? "TECHNOLOGY & AI DIVISION" : "CREATIVE & MEDIA DIVISION"}
                    </span>
                    <span className="siara-stage-live-badge">
                      <span className="siara-live-dot"></span>
                      ACTIVE PREVIEW
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="siara-stage-body">
                    <div className="siara-stage-icon-box">
                      <Icon name={activeService.icon || "fa-regular fa-cube"} />
                    </div>

                    <h3 className="siara-stage-title">
                      {activeService.name}
                    </h3>

                    <p className="siara-stage-desc">
                      {activeService.description}
                    </p>

                    {/* Capabilities Tags / Key Elements */}
                    <div className="siara-stage-tags">
                      {activeService.description.split(",").map((tag, idx) => (
                        <span key={idx} className="siara-tag-pill">
                          <Icon name="check" />
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stage Bottom Actions */}
                  <div className="siara-stage-footer">
                    <Link
                      to={activeService.href}
                      className="siara-stage-cta-btn"
                    >
                      <span>Explore {activeService.name}</span>
                      <span className="siara-btn-arrow-icon">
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
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* -----------------------------------------------------
              RIGHT COLUMN: Interactive Service Selector Accordion
              ----------------------------------------------------- */}
          <div className="col-lg-7">
            <div className="siara-showcase-list">
              {servicesList.map((service, index) => {
                const isSelected = service.slug === activeService.slug;
                const indexFormatted = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

                return (
                  <div
                    key={service.slug}
                    className={`siara-list-item ${isSelected ? "selected" : ""}`}
                    onMouseEnter={() => setSelectedSlug(service.slug)}
                    onClick={() => setSelectedSlug(service.slug)}
                  >
                    <div className="siara-list-left">
                      <span className="siara-list-index">{indexFormatted}</span>
                      <div className="siara-list-info">
                        <h4 className="siara-list-name">
                          {service.name}
                        </h4>
                        <span className="siara-list-preview-desc">
                          {service.description}
                        </span>
                      </div>
                    </div>

                    <div className="siara-list-right">
                      <span className="siara-list-arrow">
                        <Icon name="arrow-right" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================
            BOTTOM STRIP: Full Catalog Link
            ========================================================= */}
        <div className="siara-showcase-bottom-strip mt-60 text-center">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-4 p-4 rounded-4 bg-white border">
            <div className="text-start">
              <h5 className="mb-1 text-dark fw-bold">Looking to combine multiple services?</h5>
              <p className="mb-0 text-muted small">We build end-to-end bespoke solutions uniting technology engineering and creative production.</p>
            </div>
            <div className="d-flex gap-3">
              <Link to="/services" className="siara-banner-primary-btn">
                <span>View Full Catalog (15)</span>
                <span className="siara-banner-arrow">
                  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 10.00 10.00">
                    <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                  </svg>
                </span>
              </Link>
              <Link to="/contact" className="siara-banner-ghost-btn">
                <span>Get In Touch</span>
                <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
