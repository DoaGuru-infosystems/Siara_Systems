import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { clientsData } from "../../data/about";
import { Icon } from "../common/Icon";

export const BrandTwo = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="siara-brands-section pt-120 pb-120">
      <div className="container">
        {/* Header Row */}
        <div className="row justify-content-between align-items-end mb-55 g-4">
          <div className="col-lg-7">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                NETWORK &amp; PARTNERSHIPS · SAMPLE
              </span>
            </div>

            <h2 className="siara-about-headline mb-15">
              Representative{" "}
              <span className="siara-about-headline-accent">
                Partners &amp; Clients
              </span>
              .
            </h2>

            <p className="siara-brands-lead mb-0">
              Collaborating across modern technology platforms, cloud infrastructures,
              performance growth channels, and creative publishing networks.
            </p>
          </div>

          <div className="col-lg-5 d-flex justify-content-lg-end">
            <Link to="/contact" className="td-btn td-btn-border">
              Partner With Us
              <Icon name="arrow-right" className="ms-2" />
            </Link>
          </div>
        </div>

        {/* 5-Column Partner Cards Grid */}
        <div className="siara-brands-grid mb-50">
          {clientsData.map((client, idx) => (
            <motion.div
              key={client.id}
              className="siara-brand-card"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={prefersReducedMotion ? {} : { y: -5 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="siara-brand-logo-box">
                <img src={client.img} alt={client.name} loading="lazy" />
              </div>
              <span className="siara-brand-sample-pill">Sample Client</span>
            </motion.div>
          ))}
        </div>

        {/* Bottom Dark-Slate Collaboration Strip */}
        <motion.div
          className="siara-brands-cta-bar"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h3 className="siara-brands-cta-title">
              Looking for an integrated technology &amp; creative partner?
            </h3>
            <p className="siara-brands-cta-desc mb-0">
              Let&apos;s discuss how Siarasystems can support your next product, campaign, or transformation initiative.
            </p>
          </div>
          <Link to="/contact" className="siara-footer-btn-primary">
            <span>Start a Conversation</span>
            <Icon name="arrow-right" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandTwo;
