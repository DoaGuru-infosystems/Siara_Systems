import React, { useState, useEffect } from "react";
import { Layout } from "../../layouts/Layout";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { portfolioConfig, portfolioTabs, portfolioItems } from "../../data/portfolio";
import { Icon } from "../../components/common/Icon";

export const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("all");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "Portfolio — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Explore sample case studies and projects across Technology & AI and Creative & Media.";
  }, []);

  const filteredItems =
    activeTab === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.categorySlug === activeTab);

  const getTabCount = (tabId) =>
    tabId === "all"
      ? portfolioItems.length
      : portfolioItems.filter((item) => item.categorySlug === tabId).length;

  return (
    <Layout
      breadcrumbTitle={"Case Studies"}
      breadcrumbSubtitle={"Portfolio"}
      breadcrumbDescription={
        "Sample engagements across Technology & AI and Creative & Media demonstrating our end-to-end delivery."
      }
    >
      {/* Section 1: Filterable Case Studies Showcase */}
      <section className="siara-portfolio-section pt-100 pb-90">
        <div className="container">
          {/* Header + Filter Pills */}
          <div className="siara-port-top-bar mb-45">
            <div>
              <span className="siara-about-eyebrow-pill">
                {portfolioConfig.eyebrow}
              </span>
              <h2 className="siara-about-headline mt-2 mb-10">
                Featured{" "}
                <span className="siara-about-headline-accent">Works</span>
              </h2>
              <p className="siara-port-subtitle mb-0">
                Browse sample project architectures, design systems, and
                production workflows across our core divisions.
              </p>
            </div>

            <div
              className="siara-port-filter-bar"
              role="tablist"
              aria-label="Filter portfolio case studies"
            >
              {portfolioTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`siara-port-filter-btn ${
                      isActive ? "is-active" : ""
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="siara-port-filter-count">
                      {getTabCount(tab.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Case Study Grid */}
          <motion.div layout={!prefersReducedMotion} className="row g-4">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{
                    duration: 0.32,
                    delay: prefersReducedMotion ? 0 : (index % 2) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="col-lg-6 col-md-6"
                >
                  <article className="siara-portfolio-card h-100">
                    <Link
                      to={`/services/${item.categorySlug}`}
                      className="siara-portfolio-thumb"
                    >
                      <img src={item.src} alt={item.title} loading="lazy" />
                      <span className="siara-portfolio-cat-badge">
                        {item.categoryLabel}
                      </span>
                      {item.placeholder && (
                        <span className="siara-portfolio-sample-badge">
                          Sample
                        </span>
                      )}
                    </Link>

                    <div className="siara-portfolio-body">
                      <div className="siara-portfolio-tags">
                        {item.tags
                          .filter((tag) => tag.toLowerCase() !== "sample")
                          .map((tag, tIdx) => (
                            <span key={tIdx} className="siara-portfolio-tag">
                              {tag}
                            </span>
                          ))}
                      </div>

                      <h3 className="siara-portfolio-title">
                        <Link to={`/services/${item.categorySlug}`}>
                          {item.title}
                        </Link>
                      </h3>

                      <p className="siara-portfolio-desc">{item.description}</p>

                      <div className="siara-portfolio-footer d-flex align-items-center justify-content-between">
                        <Link
                          to={`/services/${item.categorySlug}`}
                          className="siara-portfolio-link"
                        >
                          <span>Explore {item.categoryLabel}</span>
                          <Icon name="arrow-right" aria-hidden="true" />
                        </Link>
                        <Link to="/contact" className="siara-port-inquire-link">
                          Request Similar Scope
                        </Link>
                      </div>
                    </div>
                  </article>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;
