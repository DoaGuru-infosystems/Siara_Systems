import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import { marqueeItems } from "../../data/marquee";

export const TextSliderOne = () => {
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

  const swiper_settings = {
    loop: true,
    speed: 400000,
    allowTouchMove: false,
    slidesPerView: "auto",
    slidesPerGroup: 10,
    spaceBetween: 0,
    autoplay: prefersReducedMotion ? false : { delay: 0, disableOnInteraction: false },
  };

  return (
    <div className="td-text-slider fix">
      <div className="container-fluid p-0">
        <div className="row">
          <div className="col-12">
            <div className="swiper-container pb-185 td-hero-text-slider-active td-hero-4-text-slider">
              <div className="swiper-wrapper slide-transtion">
                <Swiper {...swiper_settings}>
                  {marqueeItems.map((item) => (
                    <SwiperSlide key={item.id}>
                      <div className="swiper-slide">
                        <div className="td-hero-text-slider-content text-center">
                          <h4
                            className={
                              item.outline
                                ? "td-testimonial-slider-title-tr"
                                : "td-testimonial-slider-title"
                            }
                          >
                            {item.text}
                          </h4>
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
    </div>
  );
};
