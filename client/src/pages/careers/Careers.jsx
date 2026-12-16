import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layout } from "../../layouts/Layout";
import { Icon } from "../../components/common/Icon";
import { careerPillars, careerOpenings } from "../../data/careers";
import { serviceCategories } from "../../data/services";
import { FORM_DEMO_NOTICE } from "../../data/forms";

export const Careers = () => {
  const [activeDivision, setActiveDivision] = useState("all");
  const [applyRole, setApplyRole] = useState(null);
  const [appForm, setAppForm] = useState({
    name: "",
    email: "",
    portfolioUrl: "",
    note: "",
  });
  const [appStatus, setAppStatus] = useState("idle"); // idle | submitting | error | success
  const [appError, setAppError] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "Careers — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Explore sample career openings across Technology & AI, Digital Marketing & Growth, Creative & Media, and Business Consulting at Siarasystems.";
  }, []);

  useEffect(() => {
    if (!applyRole) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setApplyRole(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [applyRole]);

  const filterTabs = useMemo(
    () => [
      { id: "all", label: "All Divisions" },
      ...serviceCategories.map((c) => ({ id: c.slug, label: c.title })),
    ],
    []
  );

  const filteredOpenings = useMemo(() => {
    if (activeDivision === "all") return careerOpenings;
    return careerOpenings.filter((r) => r.divisionSlug === activeDivision);
  }, [activeDivision]);

  const openApplication = (roleTitle) => {
    setApplyRole(roleTitle);
    setAppStatus("idle");
    setAppError("");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!appForm.name.trim()) {
      setAppStatus("error");
      setAppError("Please enter your full name.");
      return;
    }
    if (!appForm.email.trim() || !emailRegex.test(appForm.email.trim())) {
      setAppStatus("error");
      setAppError("Please enter a valid email address.");
      return;
    }
    if (!appForm.note.trim()) {
      setAppStatus("error");
      setAppError("Please share a short note about your experience.");
      return;
    }

    setAppStatus("submitting");
    setTimeout(() => {
      setAppStatus("success");
      setAppForm({ name: "", email: "", portfolioUrl: "", note: "" });
    }, 450);
  };

  return (
    <Layout
      breadcrumbTitle={"Careers"}
      breadcrumbSubtitle={"Join Our Team"}
      breadcrumbDescription={
        "Build scalable software, AI workflows, growth systems, and creative media alongside multidisciplinary teams."
      }
    >
      {/* Section 1: Why Siarasystems */}
      <section className="siara-careers-pillars pt-90 pb-70">
        <div className="container">
          <div className="row align-items-end mb-45 g-3">
            <div className="col-lg-7">
              <span className="siara-about-eyebrow-pill">Work With Us</span>
              <h2 className="siara-about-headline mt-2 mb-0">
                Built for Builders, Strategists &amp;{" "}
                <span className="siara-about-headline-accent">Creators</span>.
              </h2>
            </div>
            <div className="col-lg-5">
              <p className="siara-port-subtitle mb-0">
                Our teams combine engineering rigor with creative craft across
                four integrated divisions.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {careerPillars.map((pillar, idx) => (
              <div key={pillar.id} className="col-lg-3 col-md-6 d-flex">
                <motion.div
                  className="siara-career-pillar-card w-100"
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <span className="siara-choose-icon-box mb-15" aria-hidden="true">
                    <Icon name={pillar.icon} />
                  </span>
                  <h3 className="siara-career-pillar-title">{pillar.title}</h3>
                  <p className="siara-career-pillar-desc mb-0">
                    {pillar.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Open Positions */}
      <section className="siara-careers-list-section pt-80 pb-100">
        <div className="container">
          <div className="siara-port-top-bar mb-40">
            <div>
              <span className="siara-about-eyebrow-pill">
                Open Roles · Sample Listings
              </span>
              <h2 className="siara-about-headline mt-2 mb-8">
                Current{" "}
                <span className="siara-about-headline-accent">
                  Opportunities
                </span>
              </h2>
              <p className="siara-port-subtitle mb-0">
                Filter roles by division or submit a general application below.
              </p>
            </div>

            <div
              className="siara-port-filter-bar"
              role="tablist"
              aria-label="Filter open roles by division"
            >
              {filterTabs.map((tab) => {
                const isActive = activeDivision === tab.id;
                const count =
                  tab.id === "all"
                    ? careerOpenings.length
                    : careerOpenings.filter((r) => r.divisionSlug === tab.id)
                        .length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDivision(tab.id)}
                    className={`siara-port-filter-btn ${
                      isActive ? "is-active" : ""
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="siara-port-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="siara-career-jobs-list">
            {filteredOpenings.map((job) => (
              <article key={job.id} className="siara-career-job-card">
                <div className="siara-career-job-main">
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-10">
                    <span className="siara-portfolio-tag">
                      {job.divisionLabel}
                    </span>
                    <span className="siara-brand-sample-pill">
                      {job.location}
                    </span>
                    <span className="siara-brand-sample-pill">{job.type}</span>
                    <span className="siara-brand-sample-pill">{job.badge}</span>
                  </div>

                  <h3 className="siara-career-job-title">{job.title}</h3>
                  <p className="siara-career-job-summary">{job.summary}</p>

                  <ul className="siara-career-req-list">
                    {job.requirements.map((req, idx) => (
                      <li key={idx}>
                        <Icon name="check" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="siara-career-job-action">
                  <button
                    type="button"
                    onClick={() => openApplication(job.title)}
                    className="siara-contact-submit-btn"
                  >
                    <span>Apply Now</span>
                    <Icon name="arrow-right" />
                  </button>
                  <Link
                    to={`/services/${job.divisionSlug}`}
                    className="siara-port-inquire-link"
                  >
                    Explore Division
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Section 3: General Application CTA */}
          <div className="siara-cat-cross-cta mt-60">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="siara-cat-cross-eyebrow">Talent Network</span>
                <h3 className="siara-cat-cross-title">
                  Don&apos;t see your exact role?{" "}
                  <span className="siara-cat-cross-accent">Say Hello.</span>
                </h3>
                <p className="siara-cat-cross-desc">
                  Share your portfolio, GitHub, or background and tell us how
                  you&apos;d contribute to Siarasystems.
                </p>
              </div>
              <div className="col-lg-4 d-flex justify-content-lg-end">
                <button
                  type="button"
                  onClick={() => openApplication("General Talent Application")}
                  className="siara-cat-cross-btn-primary border-0"
                  style={{ cursor: "pointer" }}
                >
                  <span>Send General Application</span>
                  <Icon name="arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Modal (Frontend Preview) */}
      <AnimatePresence>
        {applyRole && (
          <motion.div
            className="siara-blog-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setApplyRole(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Apply for ${applyRole}`}
          >
            <motion.div
              className="siara-career-modal"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              onClick={(e) => e.stopPropagation()}
            >
              <div className="d-flex align-items-start justify-content-between gap-3 mb-20">
                <div>
                  <span className="siara-about-eyebrow-pill">
                    Frontend Application Preview
                  </span>
                  <h3 className="mt-2 mb-4" style={{ fontSize: "1.35rem", fontWeight: 700, color: "#20282d" }}>
                    {applyRole}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyRole(null)}
                  className="siara-career-modal-close"
                  aria-label="Close application form"
                >
                  <Icon name="xmark" />
                </button>
              </div>

              {appStatus === "success" ? (
                <div className="siara-contact-success" role="status">
                  <div className="siara-contact-success-icon">
                    <Icon name="circle-check" />
                  </div>
                  <div>
                    <h4 className="siara-contact-success-title">
                      Preview Application Recorded
                    </h4>
                    <p className="siara-contact-success-text mb-15">
                      {FORM_DEMO_NOTICE}
                    </p>
                    <button
                      type="button"
                      onClick={() => setApplyRole(null)}
                      className="siara-contact-reset-btn"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate>
                  {appStatus === "error" && (
                    <div className="siara-contact-error mb-15" role="alert">
                      <Icon name="circle-exclamation" className="me-2" />
                      {appError}
                    </div>
                  )}

                  <div className="siara-cat-inquiry-fields">
                    <div>
                      <label className="siara-contact-label">Full Name *</label>
                      <input
                        type="text"
                        className="siara-contact-input"
                        placeholder="Your full name"
                        value={appForm.name}
                        onChange={(e) =>
                          setAppForm((p) => ({ ...p, name: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="siara-contact-label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        className="siara-contact-input"
                        placeholder="you@example.com"
                        value={appForm.email}
                        onChange={(e) =>
                          setAppForm((p) => ({ ...p, email: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="siara-contact-label">
                        Portfolio / LinkedIn / GitHub URL
                      </label>
                      <input
                        type="url"
                        className="siara-contact-input"
                        placeholder="https://..."
                        value={appForm.portfolioUrl}
                        onChange={(e) =>
                          setAppForm((p) => ({
                            ...p,
                            portfolioUrl: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="siara-contact-label">
                        Why You&apos;re a Great Fit *
                      </label>
                      <textarea
                        rows="3"
                        className="siara-contact-textarea"
                        placeholder="Briefly share your relevant projects and experience..."
                        value={appForm.note}
                        onChange={(e) =>
                          setAppForm((p) => ({ ...p, note: e.target.value }))
                        }
                        required
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={appStatus === "submitting"}
                    className="siara-contact-submit-btn w-100 justify-content-center"
                  >
                    <span>
                      {appStatus === "submitting"
                        ? "Submitting..."
                        : "Submit Preview Application"}
                    </span>
                    <Icon name="arrow-right" />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Careers;
