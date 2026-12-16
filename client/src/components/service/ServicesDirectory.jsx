import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { serviceCategories, totalServiceCount } from "../../data/services";
import { Icon } from "../common/Icon";

const divisionSvgIcons = {
  "technology-ai": (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  "digital-marketing-growth": (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  ),
  "creative-media": (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    </svg>
  ),
  "business-consulting": (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

export const ServicesDirectory = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = serviceCategories
    .filter((cat) => activeCategory === "all" || cat.slug === activeCategory)
    .map((cat) => ({
      ...cat,
      services: normalizedQuery
        ? cat.services.filter(
            (svc) =>
              svc.name.toLowerCase().includes(normalizedQuery) ||
              svc.description.toLowerCase().includes(normalizedQuery)
          )
        : cat.services,
    }))
    .filter((cat) => cat.services.length > 0);

  const visibleCount = visibleCategories.reduce(
    (sum, cat) => sum + cat.services.length,
    0
  );

  return (
    <section className="siara-dir-section pt-120 pb-120">
      <div className="container">
        {/* Unified Section Header */}
        <div className="row justify-content-between align-items-end mb-55 g-4">
          <div className="col-lg-7">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                ENTERPRISE CAPABILITIES
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              {serviceCategories.length} Specialized Divisions.{" "}
              <span className="siara-about-headline-accent">
                One Integrated Delivery
              </span>
              .
            </h2>
          </div>

          <div className="col-lg-5">
            <p className="siara-dir-lead mb-0">
              Explore our complete directory of {totalServiceCount} end-to-end services
              across Technology &amp; AI, Digital Marketing &amp; Growth, Creative &amp; Media,
              and Business Consulting.
            </p>
          </div>
        </div>

        {/* 4 High-Level Division Cards */}
        <div className="row g-4 mb-65">
          {serviceCategories.map((category, idx) => {
            const isSelected = activeCategory === category.slug;
            return (
              <div key={category.slug} className="col-xl-3 col-lg-6 col-md-6 d-flex">
                <motion.div
                  className={`siara-dir-div-card w-100 ${isSelected ? "is-selected" : ""}`}
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={prefersReducedMotion ? {} : { y: -5 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="siara-dir-div-top">
                    <span className="siara-choose-icon-box" aria-hidden="true">
                      {divisionSvgIcons[category.slug] || divisionSvgIcons["technology-ai"]}
                    </span>
                    <span className="siara-dir-count-pill">
                      {category.services.length} Services
                    </span>
                  </div>

                  <h3 className="siara-dir-div-title">
                    <Link to={`/services/${category.slug}`}>{category.title}</Link>
                  </h3>

                  <p className="siara-dir-div-desc">{category.description}</p>

                  <div className="siara-dir-div-actions">
                    <button
                      type="button"
                      className="siara-dir-filter-trigger"
                      onClick={() =>
                        setActiveCategory(isSelected ? "all" : category.slug)
                      }
                    >
                      {isSelected ? "Show All" : "Filter Below"}
                    </button>
                    <Link
                      to={`/services/${category.slug}`}
                      className="siara-dir-page-link"
                    >
                      <span>Details</span>
                      <Icon name="arrow-right" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Interactive Filter & Search Toolbar */}
        <div className="siara-dir-toolbar mb-45">
          <div className="siara-dir-tabs" role="tablist" aria-label="Filter services by division">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              className={`siara-dir-tab ${activeCategory === "all" ? "is-active" : ""}`}
              onClick={() => setActiveCategory("all")}
            >
              All ({totalServiceCount})
            </button>
            {serviceCategories.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`siara-dir-tab ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat.slug)}
                >
                  {cat.title} ({cat.services.length})
                </button>
              );
            })}
          </div>

          <div className="siara-dir-search">
            <Icon name="magnifying-glass" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search services (e.g. AI, SEO, SaaS, Video)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search services"
            />
            {searchQuery && (
              <button
                type="button"
                className="siara-dir-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <Icon name="xmark" />
              </button>
            )}
          </div>
        </div>

        {/* Filtered Services Directory */}
        {visibleCount === 0 ? (
          <div className="siara-dir-empty">
            <p className="mb-15">
              No services matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              className="td-btn td-btn-border"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          visibleCategories.map((category) => (
            <div
              key={category.slug}
              id={`group-${category.slug}`}
              className="siara-dir-group mb-60"
            >
              <div className="siara-dir-group-header mb-30">
                <div>
                  <span className="siara-dir-group-kicker">
                    Division 0{category.id} · {category.services.length} Offerings
                  </span>
                  <h3 className="siara-dir-group-title mb-0">
                    {category.title}
                  </h3>
                </div>
                <Link
                  to={`/services/${category.slug}`}
                  className="siara-dir-group-link"
                >
                  <span>Full Division Details</span>
                  <Icon name="arrow-right" />
                </Link>
              </div>

              <div className="row g-4">
                {category.services.map((service, index) => {
                  const targetUrl = `/services/${category.slug}#${service.slug}`;
                  return (
                    <div
                      key={service.slug}
                      className="col-xl-4 col-lg-6 col-md-6 d-flex"
                    >
                      <motion.div
                        className="siara-dir-service-card w-100"
                        whileHover={prefersReducedMotion ? {} : { y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="siara-dir-svc-top">
                          <span className="siara-dir-svc-num">
                            #{String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="siara-dir-svc-cat">
                            {category.badge}
                          </span>
                        </div>

                        <h4 className="siara-dir-svc-title">
                          <Link to={targetUrl}>{service.name}</Link>
                        </h4>

                        <p className="siara-dir-svc-desc">
                          {service.description}
                        </p>

                        <Link to={targetUrl} className="siara-dir-svc-link">
                          <span>Learn More</span>
                          <Icon name="arrow-right" />
                        </Link>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ServicesDirectory;
