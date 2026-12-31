import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import { Icon } from "../common/Icon";
import techAiImg from "../../assets/img/service/category-tech-ai.webp";
import aboutTechImg from "../../assets/img/about/about4/bg.webp";
import creativeMediaImg from "../../assets/img/service/category-creative-media.webp";
import aboutCreativeImg from "../../assets/img/about/about4/bg2.webp";

const divisionImages = {
  "technology-ai": techAiImg,
  "digital-marketing-growth": aboutTechImg,
  "creative-media": creativeMediaImg,
  "business-consulting": aboutCreativeImg,
};

export const AboutDivisionsCarousel = ({
  eyebrow,
  h2,
  intro,
  servicesLine,
  cta,
  divisions = [],
}) => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const total = divisions.length;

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
    slidesPerView: 1.08,
    spaceBetween: 14,
    speed: 650,
    grabCursor: true,
    loop: true,
    keyboard: { enabled: true },
    a11y: { enabled: true },
    autoplay:
      prefersReducedMotion || isPaused
        ? false
        : { delay: 3800, pauseOnMouseEnter: true, disableOnInteraction: false },
    breakpoints: {
      576: { slidesPerView: 1.6, spaceBetween: 16 },
      768: { slidesPerView: 2.15, spaceBetween: 16 },
      1200: { slidesPerView: 3, spaceBetween: 18 },
    },
    onSwiper: (swiper) => {
      swiperRef.current = swiper;
    },
    onSlideChange: (swiper) => {
      setActiveIndex(swiper.realIndex ?? 0);
    },
  };

  return (
    <section className="siara-about5-section siara-svc-section-alt pt-80 pb-80 fix">
      <div className="container">
        {/* Section Heading */}
        <div className="row justify-content-between align-items-end mb-30 g-3">
          <div className="col-lg-7">
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">{eyebrow}</span>
                </div>
              )}
              <h2 className="siara-about-headline mb-0">{h2}</h2>
            </motion.div>
          </div>

          <div className="col-lg-5">
            {intro && (
              <motion.p
                className="siara-about5-lead mb-0"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {intro}
              </motion.p>
            )}
          </div>
        </div>

        {/* Single Unified Container Holding Tabs, Controls, Compact Cards & Dots */}
        <motion.div
          className="siara-about-div-showcase"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Inner Toolbar */}
          <div className="siara-about-div-showcase-head">
            <div
              className="siara-about5-pills"
              role="tablist"
              aria-label="Jump to division"
            >
              {divisions.map((item, idx) => {
                const isActive = total > 0 && activeIndex % total === idx;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`siara-about5-pill siara-about-div-tab-sm ${
                      isActive ? "is-active" : ""
                    }`}
                    onClick={() => handleSelectSlide(idx)}
                  >
                    <span className="siara-about5-pill-step">{item.step}</span>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="siara-carousel-nav">
              {!prefersReducedMotion && (
                <button
                  type="button"
                  className="siara-carousel-nav-btn siara-about-div-nav-sm"
                  aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
                  title={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
                  onClick={handleToggleAutoplay}
                >
                  <Icon name={isPaused ? "play" : "pause"} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className="siara-carousel-nav-btn siara-about-div-nav-sm"
                aria-label="Previous division card"
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <Icon name="arrow-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="siara-carousel-nav-btn siara-about-div-nav-sm"
                aria-label="Next division card"
                onClick={() => swiperRef.current?.slideNext()}
              >
                <Icon name="arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* All Cards Inside One Carousel Track */}
          <div className="siara-about-div-showcase-track">
            <Swiper className="siara-about5-swiper" {...swiperSettings}>
              {divisions.map((item, idx) => {
                const isActive = total > 0 && activeIndex % total === idx;
                const imgSrc = divisionImages[item.slug] || techAiImg;

                return (
                  <SwiperSlide key={item.slug} className="h-auto">
                    <div
                      className={`siara-about-div-card-v2 h-100 ${
                        isActive ? "is-active" : ""
                      }`}
                      onMouseEnter={() => setActiveIndex(idx)}
                    >
                      <Link
                        to={`/services/${item.slug}`}
                        className="siara-about-div-card-v2-media"
                      >
                        <img
                          src={imgSrc}
                          alt=""
                          className="siara-about-div-card-v2-img"
                          loading="lazy"
                        />
                        <div
                          className="siara-about-div-card-v2-overlay"
                          aria-hidden="true"
                        ></div>
                        <div className="siara-about-div-card-v2-top">
                          <span className="siara-about-div-card-v2-badge">
                            {item.step} · {item.serviceCount} Services
                          </span>
                          <span
                            className="siara-about-div-card-v2-arrow"
                            aria-hidden="true"
                          >
                            <Icon name="arrow-up-right" />
                          </span>
                        </div>
                      </Link>

                      <div className="siara-about-div-card-v2-body">
                        <h3 className="siara-about-div-card-v2-title">
                          {item.title}
                        </h3>
                        <p className="siara-about-div-card-v2-desc">
                          {item.description}
                        </p>
                        <Link
                          to={`/services/${item.slug}`}
                          className="siara-about-div-card-v2-cta mt-auto align-self-start"
                        >
                          <span>{item.ctaLabel}</span>
                          <Icon name="arrow-right" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          {/* Inner Footer Dots */}
          <div className="siara-about-div-showcase-foot">
            <div className="siara-carousel-dots justify-content-center">
              {divisions.map((item, idx) => (
                <button
                  key={item.slug}
                  type="button"
                  className={`siara-carousel-dot ${
                    total > 0 && activeIndex % total === idx ? "is-active" : ""
                  }`}
                  onClick={() => handleSelectSlide(idx)}
                  aria-label={`Go to ${item.title}`}
                  aria-pressed={total > 0 && activeIndex % total === idx}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Services Summary Line & CTA */}
        {(servicesLine || cta) && (
          <div className="siara-about-div-footer mt-30">
            {servicesLine && (
              <p className="siara-svc-body-p mb-0">{servicesLine}</p>
            )}
            {cta && (
              <Link to={cta.href} className="siara-cat-detail-explore-btn">
                <span>{cta.label}</span>
                <Icon name="arrow-right" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutDivisionsCarousel;
