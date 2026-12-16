import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import thumbImage from "../../assets/img/subscribe/thumb.webp";
import { FORM_DEMO_NOTICE } from "../../data/forms";
import { Icon } from "../common/Icon";

export const SubscribeOne = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Please enter a valid business email address.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    /*
     * BACKEND INTEGRATION:
     * Connect newsletter/lead endpoint here (e.g. POST /api/subscribe or CRM webhook).
     */
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 400);
  };

  return (
    <section className="siara-subscribe-section pt-100 pb-100">
      <div className="container">
        <motion.div
          className="siara-subscribe-card"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="siara-subscribe-glow" aria-hidden="true"></div>

          <div className="row align-items-center g-4 g-lg-5 position-relative z-1">
            {/* Left Visual Column */}
            <div className="col-lg-5">
              <div className="siara-subscribe-media">
                <img
                  src={thumbImage}
                  alt="Siarasystems technology and collaboration workspace"
                  width="566"
                  height="404"
                  loading="lazy"
                />
                <div className="siara-subscribe-media-badge">
                  <span className="siara-reel-badge-dot"></span>
                  <span>Strategy · Engineering · Growth</span>
                </div>
              </div>
            </div>

            {/* Right Form & Copy Column */}
            <div className="col-lg-7">
              <div className="siara-subscribe-content">
                <div className="siara-subscribe-eyebrow mb-15">
                  <span className="siara-subscribe-eyebrow-pill">
                    START A CONVERSATION
                  </span>
                </div>

                <h2 className="siara-subscribe-title mb-15">
                  Let&apos;s build{" "}
                  <span className="siara-subscribe-title-accent">together.</span>
                </h2>

                <p className="siara-subscribe-desc mb-30">
                  Share your business email to receive our capabilities deck, project scoping guide,
                  or schedule an introductory call with our team.
                </p>

                {status === "success" ? (
                  <div className="siara-subscribe-success" role="status">
                    <div className="siara-subscribe-success-msg">
                      <Icon name="circle-info" />
                      <span>{FORM_DEMO_NOTICE}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="siara-subscribe-reset-btn"
                    >
                      Reset
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="siara-subscribe-form">
                    <div className="siara-subscribe-input-group">
                      <span className="siara-subscribe-input-icon" aria-hidden="true">
                        <Icon name="envelope" />
                      </span>
                      <input
                        type="email"
                        placeholder="Enter your business email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status === "error") setStatus("idle");
                        }}
                        aria-label="Business email"
                        required
                      />
                      <button
                        type="submit"
                        className="siara-subscribe-submit-btn"
                        disabled={status === "submitting"}
                      >
                        <span>{status === "submitting" ? "Sending..." : "Get Started"}</span>
                        <Icon name="arrow-right" />
                      </button>
                    </div>

                    {status === "error" && (
                      <div className="siara-subscribe-error" role="alert">
                        <Icon name="circle-exclamation" className="me-1" />
                        {errorMessage}
                      </div>
                    )}
                  </form>
                )}

                <div className="siara-subscribe-meta mt-25">
                  <span>
                    <Icon name="check" /> No spam, ever
                  </span>
                  <span>
                    <Icon name="check" /> Direct team response
                  </span>
                  <Link to="/contact" className="siara-subscribe-contact-link">
                    Or open full contact form <Icon name="arrow-up-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SubscribeOne;
