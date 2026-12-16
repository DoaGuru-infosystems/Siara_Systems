import React from "react";
import mapBg from "../../assets/img/brands/map.png";
import { Icon } from "../common/Icon";

export const ContactMap = () => {
  const scrollToForm = (e) => {
    e.preventDefault();
    const el = document.getElementById("contact-inquiry-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="siara-contact-map-section pt-80 pb-30">
      <div className="container">
        <div className="siara-contact-map-card">
          <img
            src={mapBg}
            alt="Global delivery network map"
            className="siara-contact-map-bg"
          />

          <div className="siara-contact-map-inner">
            <div className="siara-contact-map-icon" aria-hidden="true">
              <Icon name="location-dot" />
            </div>

            <span className="siara-cat-cross-eyebrow">Global Delivery</span>

            <h2 className="siara-contact-map-title">
              Where We{" "}
              <span className="siara-cat-cross-accent">Work</span>
            </h2>

            <p className="siara-contact-map-desc">
              Siarasystems partners with organizations worldwide through remote
              engineering sprints, dedicated creative production, and direct
              advisory engagements.
            </p>

            <a
              href="#contact-inquiry-section"
              onClick={scrollToForm}
              className="siara-cat-cross-btn-primary"
            >
              <span>Send an Inquiry</span>
              <Icon name="arrow-down" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
