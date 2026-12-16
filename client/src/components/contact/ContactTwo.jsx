import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { serviceCategories } from "../../data/services";
import { contactConfig } from "../../data/contact";
import { Icon } from "../common/Icon";

export const ContactTwo = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="siara-contact-section pt-120 pb-120">
      <div className="container">
        {/* Header Row */}
        <div className="row justify-content-between align-items-end mb-50 g-4">
          <div className="col-lg-7">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                DIRECT INQUIRIES
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Start a Project{" "}
              <span className="siara-about-headline-accent">Conversation</span>.
            </h2>
          </div>

          <div className="col-lg-5">
            <p className="siara-contact-lead mb-0">
              Discuss your engineering roadmap, AI integration, growth
              campaigns, creative production, or consulting needs directly with
              our team.
            </p>
          </div>
        </div>

        {/* 2-Column Contact CTA + Engagement Model */}
        <div className="row g-4 g-lg-5 align-items-stretch">
          {/* Left Column: Navigate to Contact Page */}
          <div className="col-lg-7 d-flex">
            <motion.div
              className="siara-contact-form-card w-100 d-flex flex-column justify-content-between"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <span className="siara-about-eyebrow-pill">
                  Project Consultation
                </span>
                <h3
                  className="siara-contact-form-title"
                  style={{ marginTop: "14px", marginBottom: "10px" }}
                >
                  Ready to scope your next initiative?
                </h3>
                <p
                  className="siara-contact-form-subtitle"
                  style={{ marginBottom: "24px" }}
                >
                  Head to our Contact page to choose your division, pick a
                  specific service (or describe a custom requirement), and get a
                  tailored response within 1 business day.
                </p>

                {/* 2x2 Division Overview Grid */}
                <div className="row g-3" style={{ marginBottom: "24px" }}>
                  {serviceCategories.map((cat) => (
                    <div key={cat.slug} className="col-sm-6">
                      <Link
                        to="/contact"
                        className="d-flex align-items-center justify-content-between p-3 rounded-3 text-decoration-none h-100"
                        style={{
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                          transition: "border-color 0.2s ease, background 0.2s ease",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: "14px",
                              fontWeight: 700,
                              color: "#20282d",
                            }}
                          >
                            {cat.title}
                          </div>
                          <div
                            style={{
                              fontSize: "12.5px",
                              color: "#64748b",
                              marginTop: "2px",
                            }}
                          >
                            {cat.services.length} specialized services
                          </div>
                        </div>
                        <span
                          style={{
                            color: "#0b8a7b",
                            fontSize: "14px",
                            display: "inline-flex",
                          }}
                        >
                          <Icon name="arrow-up-right" />
                        </span>
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Quick Process Strip */}
                <div className="siara-cat-info-box mb-25">
                  <div className="siara-cat-info-label">
                    How Consultation Works
                  </div>
                  <div className="siara-cat-info-text">
                    1. Select your division &amp; service · 2. Share your goals
                    &amp; timeline · 3. Receive a clear scope &amp; next steps
                    within 1 business day.
                  </div>
                </div>
              </div>

              <div className="siara-contact-form-footer pt-10">
                <Link
                  to="/contact"
                  className="siara-contact-submit-btn text-decoration-none"
                >
                  <span>Start Project Inquiry</span>
                  <Icon name="arrow-right" />
                </Link>
                <span className="siara-contact-privacy-note">
                  Protected &amp; confidential · No obligation
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Engagement Model Card */}
          <div className="col-lg-5 d-flex">
            <motion.div
              className="siara-choose-spotlight w-100"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="siara-choose-spot-meta">
                <span className="siara-choose-spot-tag">ENGAGEMENT MODEL</span>
              </div>

              <h3 className="siara-choose-spot-title">
                Disciplined Project Execution
              </h3>
              <p className="siara-choose-spot-desc">
                Every engagement is structured around clarity, technical rigor,
                and measurable milestones from discovery through launch.
              </p>

              <ul className="siara-choose-spot-list">
                <li>
                  <Icon name="check" />
                  <span>
                    Direct scoping with senior engineering &amp; creative leads
                  </span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>
                    Transparent milestone deliverables &amp; documentation
                  </span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>
                    Enterprise-grade security practices &amp; NDA coverage
                  </span>
                </li>
                <li>
                  <Icon name="check" />
                  <span>Modern CI/CD, analytics, and post-launch support</span>
                </li>
              </ul>

              <div className="siara-choose-spot-footer flex-wrap">
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="siara-choose-spot-cta"
                >
                  <Icon name="envelope" />
                  <span>{contactConfig.email}</span>
                </a>
                <a
                  href={`tel:${contactConfig.phone.raw}`}
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <Icon
                    name="phone"
                    className="me-2"
                    style={{ color: "#5eead4" }}
                  />
                  {contactConfig.phone.display}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactTwo;
