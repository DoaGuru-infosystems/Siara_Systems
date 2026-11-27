import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import {
  testimonialsConfig,
  testimonialsData,
} from "../../data/testimonials";

export const TestimonialFour = () => {
  const swiper_settings = {
    slidesPerView: 1,
    speed: 1000,
    spaceBetween: 20,
    loop: true,
    a11y: false,
    navigation: {
      prevEl: ".td-testimonial-4-prev",
      nextEl: ".td-testimonial-4-next",
    },
  };

  return (
    <div className="td-testimonial-area td-black-bg-2 pt-140 pb-130">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-7">
            <div className="td-testimonial-title-wrap mb-80">
              <span className="td-section-title-pre td-white mb-10">
                {testimonialsConfig.eyebrow}
              </span>
              <h2 className="td-section-title td-white">
                {testimonialsConfig.title}
              </h2>
            </div>
          </div>

          <div className="col-lg-4 col-md-5">
            <div className="td-testimonial-4-btn d-flex justify-content-end">
              <div className="td-testimonial-4-btn-inner">
                <div
                  className="td-testimonial-4-prev"
                  aria-label="Previous testimonial"
                >
                  <i className="fa-sharp fa-regular fa-arrow-left"></i>
                </div>
                <div
                  className="td-testimonial-4-next"
                  aria-label="Next testimonial"
                >
                  <i className="fa-sharp fa-regular fa-arrow-right"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div className="td-testimonial-4-border pb-100">
              <div className="swiper-container td-testimonial-4-slider-active">
                <div className="swiper-wrapper">
                  <Swiper {...swiper_settings}>
                    {testimonialsData.map((testimonial) => (
                      <SwiperSlide key={testimonial.id}>
                        <div className="swiper-slide">
                          <div className="row">
                            <div className="col-lg-3 col-md-3">
                              <div className="td-testimonial-avater">
                                <div className="td-testimonial-avater-thumb mb-40">
                                  <img
                                    src={testimonial.src}
                                    alt={testimonial.title}
                                  />
                                </div>
                                <div className="td-testimonial-avater-info">
                                  <h5 className="td-testimonial-avater-title">
                                    {testimonial.title}
                                  </h5>
                                  <span className="td-testimonial-avater-designation">
                                    <strong
                                      style={{
                                        color: "var(--td-theme-primary)",
                                        marginRight: "6px",
                                        textTransform: "uppercase",
                                        fontSize: "11px",
                                        letterSpacing: "0.5px",
                                      }}
                                    >
                                      [{testimonial.badge}]
                                    </strong>{" "}
                                    {testimonial.designation}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="col-lg-9 col-md-9">
                              <div className="td-testimonial-4-content">
                                <span></span>
                                <img
                                  className="mb-40 d-none d-md-block"
                                  src={testimonialsConfig.patternImg}
                                  alt="pattern"
                                />
                                <p>"{testimonial.description}"</p>
                              </div>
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

        <div className="row align-items-center">
          <div className="col-lg-8 col-md-8">
            <div className="td-testimonial-4-bottom-content pt-30">
              <h4 className="td-testimonial-4-title">
                {testimonialsConfig.bottomHeadline}
              </h4>
            </div>
          </div>

          <div className="col-lg-4 col-md-4">
            <div className="td-testimonial-4-bottom-btn td-hero-4-btn d-flex justify-content-end pt-30">
              <Link
                to={testimonialsConfig.bottomBtnHref}
                className="td-btn td-btn-7 td-left-right"
              >
                {testimonialsConfig.bottomBtnText}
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
  );
};
