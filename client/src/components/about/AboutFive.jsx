import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import { totalServiceCount, serviceCategories } from "../../data/services";
import techAiImg from "../../assets/img/service/category-tech-ai.webp";
import aboutTechImg from "../../assets/img/about/about4/bg.webp";
import creativeMediaImg from "../../assets/img/service/category-creative-media.webp";
import aboutCreativeImg from "../../assets/img/about/about4/bg2.webp";
import { Icon } from "../common/Icon";

const divisionImages = {
  "technology-ai": techAiImg,
  "digital-marketing-growth": aboutTechImg,
  "creative-media": creativeMediaImg,
  "business-consulting": aboutCreativeImg,
};

const divisionTaglines = {
  "technology-ai": "Custom software, SaaS & AI systems",
  "digital-marketing-growth": "SEO, GEO & performance growth",
  "creative-media": "Brand identity, motion & video",
  "business-consulting": "Strategy, audits & AI adoption",
};

export const AboutFive = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const studioShowcase = serviceCategories.map((cat, idx) => ({
    id: cat.slug,
    step: String(idx + 1).padStart(2, "0"),
    division: cat.title,
    caption: divisionTaglines[cat.slug] || cat.badge,
    serviceCount: cat.services.length,
    imgSrc: divisionImages[cat.slug] || techAiImg,
    href: `/services/${cat.slug}`,
  }));

  const handleSelectSlide = (idx) => {
    setActiveIndex(idx);
    if (swiperRef.current) {
      if (typeof swiperRef.current.slideToLoop === "function") {
        swiperRef.current.slideToLoop(idx);
      } else {
        swiperRef.current.slideTo(idx);
      }
    }
  };

  const handleToggleAutoplay = () => {
    const nextPaused = !isPaused;
    setIsPaused(nextPaused);
    if (swiperRef.current?.autoplay) {
      if (nextPaused) swiperRef.current.autoplay.stop();
      else swiperRef.current.autoplay.start();
    }
  };

  const swiperSettings = {
    slidesPerView: 1.15,
    spaceBetween: 20,
    speed: 700,
    grabCursor: true,
    loop: true,
    keyboard: { enabled: true },
    a11y: { enabled: true },
    autoplay:
      prefersReducedMotion || isPaused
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
      setActiveIndex(swiper.realIndex ?? 0);
    },
  };

  return (
    <section className="siara-about5-section pt-120 pb-110 fix">
      <div className="container">
        {/* Top 2-Column Editorial Intro */}
        <div className="row justify-content-between align-items-end mb-40 g-4">
          <div className="col-lg-7">
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="siara-about-eyebrow-container mb-20">
                <span className="siara-about-eyebrow-pill">
                  ABOUT SIARASYSTEMS
                </span>
              </div>

              <h2 className="siara-about-headline mb-0">
                Built to Engineer, Market &amp;{" "}
                <span className="siara-about-headline-accent">Transform</span>.
              </h2>
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="siara-about5-lead mb-20">
                Siarasystems unites {serviceCategories.length} specialized divisions and{" "}
                {totalServiceCount} services under one roof—helping startups and enterprises
                build resilient software, scale organic and paid demand, and craft
                memorable brand experiences.
              </p>

              <Link to="/services" className="td-btn td-btn-border">
                Explore {totalServiceCount} Services
                <Icon name="arrow-right" className="ms-2" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Interactive Division Quick-Jump Bar + Controls */}
        <div className="siara-about5-toolbar mb-30">
          <div className="siara-about5-pills" role="tablist" aria-label="Jump to division">
            {studioShowcase.map((item, idx) => {
              const isActive = activeIndex % studioShowcase.length === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`siara-about5-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => handleSelectSlide(idx)}
                >
                  <span className="siara-about5-pill-step">{item.step}</span>
                  <span>{item.division}</span>
                </button>
              );
            })}
          </div>

          <div className="siara-carousel-nav">
            {!prefersReducedMotion && (
              <button
                type="button"
                className="siara-carousel-nav-btn"
                aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
                title={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
                onClick={handleToggleAutoplay}
              >
                <Icon name={isPaused ? "play" : "pause"} />
              </button>
            )}
            <button
              type="button"
              className="siara-carousel-nav-btn"
              aria-label="Previous division card"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <Icon name="arrow-left" />
            </button>
            <button
              type="button"
              className="siara-carousel-nav-btn"
              aria-label="Next division card"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>

        {/* Interactive Studio & Division Carousel */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Swiper className="siara-about5-swiper" {...swiperSettings}>
            {studioShowcase.map((item, idx) => {
              const isActive = activeIndex % studioShowcase.length === idx;
              return (
                <SwiperSlide key={item.id}>
                  <motion.div
                    whileHover={prefersReducedMotion ? {} : { y: -6 }}
                    transition={{ duration: 0.25 }}
                    onMouseEnter={() => setActiveIndex(idx)}
                  >
                    <Link
                      to={item.href}
                      className={`siara-about5-card ${isActive ? "is-active" : ""}`}
                    >
                      <img
                        src={item.imgSrc}
                        alt={item.division}
                        className="siara-about5-img"
                        loading="lazy"
                      />
                      <div className="siara-about5-overlay" aria-hidden="true"></div>
                      <div className="siara-about5-card-content">
                        <div className="siara-about5-card-top">
                          <span className="siara-about5-step">
                            {item.step} · {item.serviceCount} Services
                          </span>
                          <span className="siara-about5-arrow">
                            <Icon name="arrow-up-right" />
                          </span>
                        </div>

                        <div>
                          <h3 className="siara-about5-card-title">{item.division}</h3>
                          <p className="siara-about5-card-desc">{item.caption}</p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Bottom Progress Dots */}
          <div className="siara-carousel-dots justify-content-center mt-25" aria-hidden="true">
            {studioShowcase.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`siara-carousel-dot ${
                  activeIndex % studioShowcase.length === idx ? "is-active" : ""
                }`}
                onClick={() => handleSelectSlide(idx)}
                aria-label={`Go to ${item.division}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutFive;
