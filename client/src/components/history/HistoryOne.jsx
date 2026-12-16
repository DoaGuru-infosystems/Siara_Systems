import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { aboutConfig, historyTimeline } from "../../data/about";
import { Icon } from "../common/Icon";

export const HistoryOne = () => {
  const [activeId, setActiveId] = useState(historyTimeline[0]?.id || "1");
  const prefersReducedMotion = useReducedMotion();

  const handleSelectPhase = (id) => {
    setActiveId(id);
    const el = document.getElementById(`history-${id}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 120;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <section className="siara-history-section pt-120 pb-120">
      <div className="container">
        <div className="row g-5 align-items-start">
          {/* Left Sticky Narrative & Phase Quick-Jump */}
          <div className="col-lg-5">
            <div className="siara-history-sticky">
              <div className="siara-about-eyebrow-container mb-20">
                <span className="siara-about-eyebrow-pill">
                  {aboutConfig.eyebrow}
                </span>
              </div>

              <h2 className="siara-about-headline mb-20">
                Integrated Digital Engineering &amp;{" "}
                <span className="siara-about-headline-accent">
                  Creative Production
                </span>
                .
              </h2>

              <p className="siara-history-lead mb-30">
                {aboutConfig.description}
              </p>

              {/* Interactive Phase Stepper */}
              <div className="siara-history-stepper mb-35" role="tablist" aria-label="Capability phases">
                {historyTimeline.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`siara-history-step-btn ${isActive ? "is-active" : ""}`}
                      onClick={() => handleSelectPhase(item.id)}
                    >
                      <span className="siara-history-step-num">0{item.id}</span>
                      <span className="siara-history-step-label">{item.phase}</span>
                    </button>
                  );
                })}
              </div>

              <Link to="/services" className="td-btn td-btn-border">
                Explore Our Capabilities
                <Icon name="arrow-right" className="ms-2" />
              </Link>
            </div>
          </div>

          {/* Right Vertical Timeline Cards */}
          <div className="col-lg-7">
            <div className="siara-history-timeline">
              {historyTimeline.map((item, index) => {
                const isActive = activeId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    id={`history-${item.id}`}
                    className={`siara-history-card ${isActive ? "is-active" : ""}`}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className="siara-history-node" aria-hidden="true">
                      <span>0{item.id}</span>
                    </span>

                    <div className="siara-history-card-top">
                      <span className="siara-history-phase">{item.phase}</span>
                      <span className="siara-history-sample">{item.badge}</span>
                    </div>

                    <h3 className="siara-history-card-title">{item.title}</h3>
                    <p className="siara-history-card-desc">{item.description}</p>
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

export default HistoryOne;
