import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import { Icon } from "../common/Icon";
import {
  heroConfig,
  heroSlides,
  heroNavThumbs,
  heroSocialLinks,
} from "../../data/hero";

export const HeroFour = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mainSwiper, setMainSwiper] = useState(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    return typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  const swiper_settings_big = {
    slidesPerView: 1,
    loop: true,
    speed: 800,
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },
    onSlideChange: (swiper) => {
      setActiveSlide(swiper.realIndex);
    },
    autoplay: prefersReducedMotion
      ? false
      : {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      },
    pagination: {
      el: ".main-slider-dot, .td-hero-4-dot",
      clickable: true,
      renderBullet: function (index, className) {
        const bulletNumber = index < 9 ? `0${index + 1}` : `${index + 1}`;
        return `
          <span class="${className}">
            <button>${bulletNumber}</button>
          </span>
        `;
      },
    },
    keyboard: { enabled: true },
    a11y: { enabled: true },
  };

  return (
    <div className="td-hero-4-area fix p-relative">
      {/* High priority preload for first hero slide */}
      <link rel="preload" as="image" href={heroSlides[0].bgImage} fetchPriority="high" />

      {/* slider */}
      <div className="swiper-container td-hero-4-slider-active">
        <div className="swiper-wrapper">
          <Swiper
            {...swiper_settings_big}
            onSwiper={setMainSwiper}
          >
            {heroSlides.map((slide, index) => {
              const isCurrent = activeSlide === index;
              return (
                <SwiperSlide key={slide.id}>
                  <div className="swiper-slide">
                    <div className="td-hero-4-singles">
                      {/* Background photo */}
                      <div
                        className="td-hero-4-bg-home bg-position"
                        style={{ backgroundImage: `url(${slide.bgImage})` }}
                      ></div>
                      {/* Cinematic dark gradient overlay for optimal readability & contrast */}
                      <div className="siara-hero-overlay"></div>

                      <div className="container">
                        <div className="row justify-content-center">
                          {/* Big letter "S" & Badge */}
                          {/* <div className="col-lg-3 d-none d-lg-block">
                            <div className="td-hero-4-big-text p-relative">
                              <motion.div
                                animate={
                                  prefersReducedMotion
                                    ? {}
                                    : {
                                      y: [0, -6, 0],
                                    }
                                }
                                transition={{
                                  duration: 4,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                              >
                                <img
                                  className="td-hero-4-badge"
                                  src={heroConfig.badgeImg}
                                  alt={slide.badgeAlt}
                                />
                              </motion.div>
                              <h2>{slide.letter}</h2>
                            </div>
                          </div> */}

                          {/* Main Slide Content */}
                          <div className="col-lg-7">
                            <div className="td-hero-4-content mt-60">
                              {/* Eyebrow Pill Badge */}
                              {slide.eyebrow && (
                                <motion.div
                                  initial={prefersReducedMotion ? {} : { opacity: 0, y: -12 }}
                                  animate={
                                    isCurrent || prefersReducedMotion
                                      ? { opacity: 1, y: 0 }
                                      : { opacity: 0, y: -12 }
                                  }
                                  transition={{ duration: 0.5, delay: 0.1 }}
                                  className="siara-hero-eyebrow"
                                >
                                  {/* <span className="siara-hero-pulse-dot"></span> */}
                                  <span>{slide.eyebrow}</span>
                                </motion.div>
                              )}

                              {/* Hero Title */}
                              <motion.h3
                                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                                animate={
                                  isCurrent || prefersReducedMotion
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 20 }
                                }
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="siara-hero-title mb-20"
                              >
                                {slide.titlePrefix}
                                <Link to={slide.highlightHref}>
                                  {slide.highlightWord}
                                </Link>
                                {slide.titleSuffix}
                              </motion.h3>

                              {/* Supporting Subtitle / Description */}
                              {slide.description && (
                                <motion.p
                                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
                                  animate={
                                    isCurrent || prefersReducedMotion
                                      ? { opacity: 1, y: 0 }
                                      : { opacity: 0, y: 16 }
                                  }
                                  transition={{ duration: 0.55, delay: 0.3 }}
                                  className="siara-hero-description"
                                >
                                  {slide.description}
                                </motion.p>
                              )}

                              {/* Dual Action CTAs */}
                              <motion.div
                                initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
                                animate={
                                  isCurrent || prefersReducedMotion
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 16 }
                                }
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="siara-hero-actions"
                              >
                                <Link
                                  className="siara-hero-primary-btn"
                                  to={slide.btnHref}
                                >
                                  <span>{slide.btnText}</span>
                                  <span className="siara-hero-btn-arrow ml-10">
                                    <svg
                                      className="td-arrow-svg-top-right"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="11"
                                      height="11"
                                      viewBox="0 0 10.00 10.00"
                                    >
                                      <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                                    </svg>
                                  </span>
                                </Link>

                                {slide.secondaryBtnText && (
                                  <Link
                                    className="siara-hero-ghost-btn"
                                    to={slide.secondaryBtnHref}
                                  >
                                    <span>{slide.secondaryBtnText}</span>
                                    <span className="siara-hero-ghost-arrow">
                                      <Icon name="arrow-right" />
                                    </span>
                                  </Link>
                                )}
                              </motion.div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>

      <div className="td-hero-4-dot d-sm-flex"></div>

      {/* Sleek Integrated Hero Navigation Card */}
      <div className="siara-hero-nav-card d-none d-md-block">
        <div className="siara-hero-nav-card-inner">
          {/* Top Control Bar inside the card */}
          <div className="siara-hero-nav-header">
            <div className="siara-hero-nav-badge">
              {/* <span className="siara-hero-pulse-dot"></span> */}
              <span>SLIDE 0{activeSlide + 1} / 0{heroSlides.length}</span>
            </div>
            <div className="siara-hero-nav-controls">
              <button
                type="button"
                className="siara-hero-nav-btn"
                onClick={() => mainSwiper?.slidePrev()}
                aria-label="Previous slide"
              >
                <Icon name="arrow-left" />
              </button>
              <button
                type="button"
                className="siara-hero-nav-btn"
                onClick={() => mainSwiper?.slideNext()}
                aria-label="Next slide"
              >
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>

          {/* Main Content & Thumbnail Preview */}
          <div
            className="siara-hero-nav-body"
            onClick={() => mainSwiper?.slideNext()}
            title="Next slide"
          >
            <div className="siara-hero-nav-info">
              <span className="siara-hero-nav-category">
                {heroSlides[activeSlide]?.categoryTag || "Capability"}
              </span>
              <h4 className="siara-hero-nav-heading">
                {heroNavThumbs[activeSlide]?.title}
              </h4>
            </div>
            <div className="siara-hero-nav-preview">
              <img
                src={heroNavThumbs[activeSlide]?.thumb}
                alt={heroNavThumbs[activeSlide]?.thumbAlt}
                width="140"
                height="90"
                loading="lazy"
              />
              <span className="siara-hero-nav-peek-overlay">
                <Icon name="arrow-right" />
              </span>
            </div>
          </div>

          {/* Dynamic Progress Line */}
          <div className="siara-hero-nav-progress-bar">
            <div
              className="siara-hero-nav-progress-fill"
              style={{
                width: `${((activeSlide + 1) / heroSlides.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className="td-hero-4-social d-none d-lg-block">
        <ul>
          {heroSocialLinks.map((social) => (
            <li key={social.name}>
              <a href={social.href} aria-label={social.name}>
                {social.isXSvg ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                  </svg>
                ) : (
                  <Icon name={social.icon} />
                )}
              </a>
            </li>
          ))}
        </ul>
        <span>Follow Us:</span>
      </div>
    </div>
  );
};
