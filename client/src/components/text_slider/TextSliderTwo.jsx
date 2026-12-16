import React from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { marqueeItems, marqueePills } from "../../data/marquee";
import { Icon } from "../common/Icon";

export const TextSliderTwo = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="siara-marquee-section" aria-label="Services Capabilities Ticker">
      {/* Primary Dark Slate Marquee Track */}
      <div className="siara-marquee-band siara-marquee-dark">
        <div
          className={`siara-marquee-track ${prefersReducedMotion ? "is-reduced" : ""}`}
        >
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="siara-marquee-group"
              aria-hidden={dupIndex === 1}
            >
              {marqueeItems.map((item) => (
                <div key={`${dupIndex}-${item.id}`} className="siara-marquee-item">
                  <span
                    className={`siara-marquee-word ${
                      item.outline ? "is-outline" : "is-solid"
                    }`}
                  >
                    {item.text}
                  </span>
                  <span className="siara-marquee-sep" aria-hidden="true">
                    <Icon name="diamond" />
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Secondary Light Capabilities Pill Strip (Reverse Direction) */}
      <div className="siara-marquee-band siara-marquee-light">
        <div
          className={`siara-marquee-track is-reverse ${
            prefersReducedMotion ? "is-reduced" : ""
          }`}
        >
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="siara-marquee-group siara-marquee-pills-group"
              aria-hidden={dupIndex === 1}
            >
              {marqueePills.map((pill) => (
                <Link
                  key={`${dupIndex}-${pill.id}`}
                  to={pill.to}
                  tabIndex={dupIndex === 1 ? -1 : 0}
                  className="siara-marquee-pill"
                >
                  <span className="siara-marquee-pill-dot" aria-hidden="true"></span>
                  <span>{pill.label}</span>
                  <Icon name="arrow-up-right" aria-hidden="true" />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TextSliderTwo;
