import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { faqsData } from "../../data/faqs";
import { Icon } from "../common/Icon";

export const FaqTwo = () => {
  const initialOpen = faqsData.find((f) => f.expanded)?.id || faqsData[0]?.id || null;
  const [openId, setOpenId] = useState(initialOpen);
  const prefersReducedMotion = useReducedMotion();

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="siara-faq-section pt-130 pb-130" id="faq">
      <div className="container">
        <div className="row g-5 align-items-start">
          {/* Left Sticky Header & Quick-Help Card */}
          <div className="col-lg-5">
            <div className="siara-faq-sticky">
              <div className="siara-about-eyebrow-container mb-20">
                <span className="siara-about-eyebrow-pill">
                  COMMON INQUIRIES
                </span>
              </div>

              <h2 className="siara-about-headline mb-20">
                Frequently Asked{" "}
                <span className="siara-about-headline-accent">Questions</span>.
              </h2>

              <p className="siara-faq-lead mb-35">
                Clear answers about our engineering, AI, digital marketing, creative media, and consulting workflows.
              </p>

              <div className="siara-faq-help-card">
                <div className="siara-faq-help-icon" aria-hidden="true">
                  <Icon name="comments" />
                </div>
                <h3 className="siara-faq-help-title">Still have questions?</h3>
                <p className="siara-faq-help-desc">
                  Share your project requirements with our team for a practical scope and technical walkthrough.
                </p>
                <Link to="/contact" className="siara-faq-help-cta">
                  <span>Contact Our Team</span>
                  <Icon name="arrow-right" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Interactive Framer Motion Accordion */}
          <div className="col-lg-7">
            <div className="siara-faq-list">
              {faqsData.map((faq, index) => {
                const isOpen = openId === faq.id;
                const num = String(index + 1).padStart(2, "0");

                return (
                  <motion.div
                    key={faq.id}
                    className={`siara-faq-item ${isOpen ? "is-open" : ""}`}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: prefersReducedMotion ? 0 : index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <h3 className="siara-faq-item-heading">
                      <button
                        type="button"
                        className="siara-faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={faq.targetId}
                        onClick={() => handleToggle(faq.id)}
                      >
                        <span className="siara-faq-num">{num}</span>
                        <span className="siara-faq-question">{faq.question}</span>
                        <span className="siara-faq-toggle-icon" aria-hidden="true">
                          <Icon name={isOpen ? "minus" : "plus"} />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={faq.targetId}
                          key="content"
                          initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: "hidden" }}
                        >
                          <div className="siara-faq-answer">
                            <p>{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqTwo;
