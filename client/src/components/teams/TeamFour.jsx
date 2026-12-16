import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { advisorsData } from "../../data/about";
import { Icon } from "../common/Icon";

export const TeamFour = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="siara-team-section pt-120 pb-120">
      <div className="container">
        {/* Header Row */}
        <div className="row justify-content-between align-items-end mb-55 g-4">
          <div className="col-lg-8">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                OUR ADVISORS · SAMPLE PROFILES
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Multidisciplinary{" "}
              <span className="siara-about-headline-accent">Advisory Board</span>.
            </h2>
          </div>

          <div className="col-lg-4 d-flex justify-content-lg-end">
            <Link to="/contact" className="td-btn td-btn-border">
              Work With Our Team
              <Icon name="arrow-right" className="ms-2" />
            </Link>
          </div>
        </div>

        {/* 4-Column Leadership & Advisory Grid */}
        <div className="row g-4">
          {advisorsData.map((advisor, index) => (
            <div key={advisor.id} className="col-xl-3 col-lg-6 col-md-6 d-flex">
              <motion.article
                className="siara-team-card w-100"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={prefersReducedMotion ? {} : { y: -6 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="siara-team-thumb">
                  <img
                    src={advisor.img}
                    alt={advisor.name}
                    loading="lazy"
                  />
                  <span className="siara-team-sample-badge">{advisor.badge}</span>

                  {/* Hover Social Overlay */}
                  <div className="siara-team-socials">
                    <a
                      href="#"
                      aria-label={`${advisor.name} LinkedIn`}
                      onClick={(e) => e.preventDefault()}
                    >
                      <Icon name="linkedin-in" />
                    </a>
                    <a
                      href="#"
                      aria-label={`${advisor.name} X`}
                      onClick={(e) => e.preventDefault()}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      aria-label={`${advisor.name} Instagram`}
                      onClick={(e) => e.preventDefault()}
                    >
                      <Icon name="instagram" />
                    </a>
                    <a
                      href="#"
                      aria-label={`${advisor.name} Facebook`}
                      onClick={(e) => e.preventDefault()}
                    >
                      <Icon name="facebook-f" />
                    </a>
                  </div>
                </div>

                <div className="siara-team-body">
                  <h3 className="siara-team-name">{advisor.name}</h3>
                  <p className="siara-team-role mb-0">{advisor.role}</p>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamFour;
