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
    slidesPerView: 1.05,
    spaceBetween: 18,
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
      576: { slidesPerView: 1.25, spaceBetween: 20 },
      768: { slidesPerView: 2.05, spaceBetween: 22 },
      1200: { slidesPerView: 2.65, spaceBetween: 24 },
    },
    onSwiper: (swiper) => {
      swiperRef.current = swiper;
    },
    onSlideChange: (swiper) => {
      setActiveIndex(swiper.realIndex ?? 0);
    },
  };

  return (
    <section className="siara-about5-section siara-svc-section-alt pt-90 pb-90 fix">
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
              {eyebrow && (
                <div className="siara-about-eyebrow-container mb-20">
                  <span className="siara-about-eyebrow-pill">{eyebrow}</span>
                </div>
              )}

              <h2 className="siara-about-headline mb-0">{h2}</h2>
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {intro && <p className="siara-about5-lead mb-0">{intro}</p>}
            </motion.div>
          </div>
        </div>

        {/* Interactive Division Quick-Jump Bar + Controls */}
        <div className="siara-about5-toolbar mb-30">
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
                  className={`siara-about5-pill ${isActive ? "is-active" : ""}`}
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
                className="siara-carousel-nav-btn"
                aria-label={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
                title={isPaused ? "Resume auto-slide" : "Pause auto-slide"}
                onClick={handleToggleAutoplay}
              >
                <Icon name={isPaused ? "play" : "pause"} aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              className="siara-carousel-nav-btn"
              aria-label="Previous division card"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <Icon name="arrow-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="siara-carousel-nav-btn"
              aria-label="Next division card"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <Icon name="arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Photo Carousel with Always-Visible Description & CTA */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Swiper className="siara-about5-swiper" {...swiperSettings}>
            {divisions.map((item, idx) => {
              const isActive = total > 0 && activeIndex % total === idx;
              const imgSrc = divisionImages[item.slug] || techAiImg;

              return (
                <SwiperSlide key={item.slug} className="h-auto">
                  <div
                    className={`siara-about-div-slide-card h-100 ${
                      isActive ? "is-active" : ""
                    }`}
                    onMouseEnter={() => setActiveIndex(idx)}
                  >
                    <Link
                      to={`/services/${item.slug}`}
                      className="siara-about-div-slide-media"
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        className="siara-about5-img"
                        loading="lazy"
                      />
                      <div className="siara-about5-overlay" aria-hidden="true"></div>
                      <div className="siara-about5-card-content">
                        <div className="siara-about5-card-top">
                          <span className="siara-about5-step">
                            {item.step} · {item.serviceCount} Services
                          </span>
                          <span className="siara-about5-arrow" aria-hidden="true">
                            <Icon name="arrow-up-right" />
                          </span>
                        </div>
                        <h3 className="siara-about5-card-title mb-0">
                          {item.title}
                        </h3>
                      </div>
                    </Link>

                    <div className="siara-about-div-slide-body">
                      <p className="siara-about-div-slide-desc">
                        {item.description}
                      </p>
                      <Link
                        to={`/services/${item.slug}`}
                        className="siara-cat-detail-explore-btn mt-auto align-self-start"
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

          {/* Bottom Progress Dots */}
          <div className="siara-carousel-dots justify-content-center mt-25">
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
        </motion.div>

        {(servicesLine || cta) && (
          <div className="siara-about-div-footer mt-35">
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
