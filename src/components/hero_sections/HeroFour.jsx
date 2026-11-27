import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import {
  heroConfig,
  heroSlides,
  heroNavThumbs,
  heroSocialLinks,
} from "../../data/hero";

export const HeroFour = () => {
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
    slidesPerColumn: 1,
    loop: true,
    effect: "fade",
    autoplay: prefersReducedMotion
      ? false
      : {
          delay: 5000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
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
    navigation: {
      prevEl: ".td-hero-4-navigation-next, .slider-button-8-next",
      nextEl: ".td-hero-4-navigation-prev, .slider-button-8-prev",
    },
    keyboard: { enabled: true },
    a11y: { enabled: true },
  };

  const swiper_settings_small = {
    spaceBetween: 0,
    slidesPerView: 1,
    loop: true,
    freeMode: false,
    watchSlidesProgress: true,
    effect: "fade",
    allowTouchMove: false,
    navigation: {
      nextEl: ".slider-8-button-next",
      prevEl: ".slider-8-button-prev",
    },
    breakpoints: {
      576: {
        slidesPerView: 1,
      },
      0: {
        slidesPerView: 1,
      },
    },
  };

  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="td-hero-4-area fix p-relative">
      {/* High priority preload for first hero slide */}
      <link rel="preload" as="image" href={heroSlides[0].bgImage} fetchPriority="high" />

      {/* slider */}
      <div className="swiper-container td-hero-4-slider-active">
        <div className="swiper-wrapper">
          <Swiper {...swiper_settings_big} thumbs={{ swiper: thumbsSwiper }}>
            {heroSlides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="swiper-slide">
                  <div className="td-hero-4-singles pt-175 pb-165">
                    <div
                      className="td-hero-4-bg-home bg-position"
                      style={{ backgroundImage: `url(${slide.bgImage})` }}
                    ></div>
                    <div className="container">
                      <div className="row justify-content-center">
                        <div className="col-lg-3 d-none d-lg-block">
                          <div className="td-hero-4-big-text p-relative">
                            <img
                              className="td-hero-4-badge"
                              src={heroConfig.badgeImg}
                              alt={slide.badgeAlt}
                            />
                            <h2>{slide.letter}</h2>
                          </div>
                        </div>
                        <div className="col-lg-7">
                          <div className="td-hero-4-content mt-60">
                            {slide.eyebrow && (
                              <span
                                className="td-section-title-pre td-white mb-20"
                                style={{
                                  letterSpacing: "2px",
                                  textTransform: "uppercase",
                                  fontSize: "13px",
                                  fontWeight: 600,
                                }}
                              >
                                {slide.eyebrow}
                              </span>
                            )}
                            <h3 className="td-hero-4-title mb-55">
                              {slide.titlePrefix}
                              <Link to={slide.highlightHref}>
                                {slide.highlightWord}
                              </Link>
                              {slide.titleSuffix}
                            </h3>
                            <div className="td-hero-4-btn">
                              <Link
                                className="td-btn td-btn-7 td-left-right"
                                to={slide.btnHref}
                              >
                                {slide.btnText}
                                <span className="td-arrow-angle ml-10">
                                  <svg
                                    className="td-arrow-svg-top-right"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="10"
                                    height="10"
                                    viewBox="0 0 10.00 10.00"
                                  >
                                    <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                                    <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                                  </svg>
                                </span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className="td-hero-4-dot d-sm-flex"></div>

      <div className="td-hero-4-nav-slider">
        <div className="td-hero-4-nav-slider-inner p-relative">
          {/* High priority preload for first hero slide */}
      <link rel="preload" as="image" href={heroSlides[0].bgImage} fetchPriority="high" />

      {/* slider */}
          <div className="td-hero-4-nav-active swiper-container">
            <div className="swiper-wrapper">
              <Swiper
                {...swiper_settings_small}
                watchSlidesProgress
                onSwiper={setThumbsSwiper}
              >
                {heroNavThumbs.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="td-hero-4-nav-item d-flex align-items-center swiper-slide">
                      <div className="td-hero-4-nav-content">
                        <span>{item.number}</span>
                        <h3 className="td-hero-4-nav-title">{item.title}</h3>
                      </div>
                      <div className="td-hero-4-nav-thumb">
                        <img src={item.thumb} alt={item.thumbAlt} width="190" height="118" loading="lazy" />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* buttons */}
          <div className="td-hero-4-navigation-wrapper d-flex justify-content-between">
            <button
              className="td-hero-4-navigation-next"
              aria-label="Previous slide"
            >
              <i className="fa-light fa-arrow-left-long"></i>
            </button>
            <button
              className="td-hero-4-navigation-prev"
              aria-label="Next slide"
            >
              <i className="fa-light fa-arrow-right-long"></i>
            </button>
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
                  <i className={social.icon}></i>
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
