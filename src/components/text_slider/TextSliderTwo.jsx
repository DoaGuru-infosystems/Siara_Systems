import React from "react";
import { Swiper, SwiperSlide } from "../swiper/SwiperRoot";
import { marqueeItems } from "../../data/marquee";

export const TextSliderTwo = () => {
  const swiper_settings = {
    loop: true,
    speed: 35000,
    allowTouchMove: false,
    slidesPerView: "auto",
    slidesPerGroup: 1,
    spaceBetween: 30,
    autoplay: { delay: 0, disableOnInteraction: false },
  };

  // Duplicate items for continuous seamless loop
  const displayItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="td-text-slider fix pb-40">
      <div className="container-fluid p-0">
        <div className="row">
          <div className="col-12">
            <div className="swiper-container pb-60 td-hero-text-slider-active td-hero-4-text-slider">
              <div className="swiper-wrapper slide-transtion">
                <Swiper {...swiper_settings}>
                  {displayItems.map((item, idx) => (
                    <SwiperSlide key={`${item.id}-${idx}`}>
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

export default TextSliderTwo;
