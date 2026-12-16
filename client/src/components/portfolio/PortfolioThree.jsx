import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import { portfolioItems, portfolioTabs } from "../../data/portfolio";
import { Icon } from "../common/Icon";

export const PortfolioThree = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const swiperRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeTab === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.categorySlug === activeTab);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setActiveSlideIndex(0);
  };

  const swiperSettings = {
    slidesPerView: 1.12,
    spaceBetween: 20,
    speed: 700,
    grabCursor: true,
    loop: filteredItems.length > 3,
    keyboard: { enabled: true },
    a11y: { enabled: true },
    autoplay: prefersReducedMotion
      ? false
      : { delay: 3800, pauseOnMouseEnter: true, disableOnInteraction: false },
    breakpoints: {
      576: { slidesPerView: 1.4, spaceBetween: 22 },
      768: { slidesPerView: 2.1, spaceBetween: 24 },
      1200: { slidesPerView: 2.85, spaceBetween: 26 },
    },
    onSwiper: (swiper) => {
      swiperRef.current = swiper;
    },
    onSlideChange: (swiper) => {
      setActiveSlideIndex(swiper.realIndex ?? 0);
    },
  };

  return (
    <section className="siara-portfolio-section pt-130 pb-130 fix" id="portfolio">
      <div className="container">
        {/* Header Row */}
        <div className="row justify-content-between align-items-end mb-50 g-4">
          <div className="col-lg-6">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                SELECTED CASE STUDIES
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Featured{" "}
              <span className="siara-about-headline-accent">Works</span>.
            </h2>
          </div>

          <div className="col-lg-6">
            <div className="siara-portfolio-controls d-flex flex-wrap align-items-center justify-content-lg-end gap-3">
              {/* Filter Tabs */}
              <div className="siara-tabs-pill-wrap" role="tablist" aria-label="Portfolio Categories">
                {portfolioTabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`siara-showcase-tab ${isActive ? "active" : ""}`}
                      onClick={() => handleTabChange(tab.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="portfolioFilterPill"
                          className="siara-tab-bg-highlight"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="siara-tab-title">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Controls */}
              <div className="siara-carousel-nav">
                <button
                  type="button"
                  className="siara-carousel-nav-btn"
                  aria-label="Previous project"
                  onClick={() => swiperRef.current?.slidePrev()}
                >
                  <Icon name="arrow-left" />
                </button>
                <button
                  type="button"
                  className="siara-carousel-nav-btn"
                  aria-label="Next project"
                  onClick={() => swiperRef.current?.slideNext()}
                >
                  <Icon name="arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Interactive Carousel */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Swiper
            key={activeTab}
            className="siara-portfolio-swiper"
            {...swiperSettings}
          >
            {filteredItems.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <motion.article
                  className="siara-portfolio-card h-100"
                  whileHover={prefersReducedMotion ? {} : { y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link to={item.href} className="siara-portfolio-thumb">
                    <img src={item.src} alt={item.title} loading="lazy" />
                    <span className="siara-portfolio-cat-badge">
                      {item.categoryLabel}
                    </span>
                    <span className="siara-portfolio-corner-arrow" aria-hidden="true">
                      <Icon name="arrow-up-right" />
                    </span>
                  </Link>

                  <div className="siara-portfolio-body">
                    <div className="siara-portfolio-tags">
                      {item.tags
                        .filter((t) => t !== "Sample" && t !== "[Sample]")
                        .map((tag, i) => (
                          <span key={i} className="siara-portfolio-tag">
                            {tag}
                          </span>
                        ))}
                    </div>

                    <h3 className="siara-portfolio-title">
                      <Link to={item.href}>{item.title}</Link>
                    </h3>

                    <p className="siara-portfolio-desc">{item.description}</p>

                    <div className="siara-portfolio-footer">
                      <Link to={item.href} className="siara-portfolio-link">
                        <span>View Case Study</span>
                        <Icon name="arrow-right" />
                      </Link>
                      {item.placeholder && (
                        <span className="siara-portfolio-sample-inline">Sample</span>
                      )}
                    </div>
                  </div>
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Bottom Progress Dots + CTA */}
        <div className="siara-portfolio-bottom-bar mt-45">
          <div className="siara-carousel-dots" aria-hidden="true">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`siara-carousel-dot ${
                  activeSlideIndex % filteredItems.length === idx ? "is-active" : ""
                }`}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <Link to="/portfolio" className="td-btn td-btn-border">
            Explore Full Portfolio
            <Icon name="arrow-right" className="ms-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioThree;
