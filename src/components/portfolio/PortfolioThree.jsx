import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import { portfolioConfig, portfolioItems } from "../../data/portfolio";

export const PortfolioThree = () => {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const swiper_settings = {
    slidesPerView: 1,
    spaceBetween: 80,
    loop: true,
    speed: 3000,
    autoplay: prefersReducedMotion
      ? false
      : { delay: 3000, pauseOnMouseEnter: true, disableOnInteraction: false },
    keyboard: { enabled: true },
    a11y: { enabled: true },
    breakpoints: {
      992: {
        spaceBetween: 60,
      },
      768: {
        spaceBetween: 40,
      },
      576: {
        spaceBetween: 30,
      },
      0: {
        spaceBetween: 20,
      },
    },
  };

  return (
    <div className="td-portfolio-area td-grey-bg fix pt-140 pb-125">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="td-portfolio-title-wrap text-center mb-60">
              <span className="td-section-title-pre mb-10">
                {portfolioConfig.eyebrow}
              </span>
              <h2 className="td-section-title">{portfolioConfig.title}</h2>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-7">
              <Swiper
                className="td-portfolio-4-slider-active"
                {...swiper_settings}
              >
                {portfolioItems.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="swiper-slide">
                      <div className="td-portfolio-4-item">
                        <div className="td-portfolio-4-thumb mb-40">
                          <Link to={item.href}>
                            <img className="w-100" src={item.src} alt={item.title} />
                          </Link>
                        </div>
                        <div className="td-portfolio-4-content">
                          <div className="td-portfolio-4-tag mb-20">
                            {item.tags.map((tag, tagIndex) => (
                              <Link to={item.href} key={tagIndex}>
                                {tag}
                              </Link>
                            ))}
                          </div>
                          <h4 className="td-portfolio-4-title">
                            <Link to={item.href}>{item.title}</Link>
                          </h4>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
