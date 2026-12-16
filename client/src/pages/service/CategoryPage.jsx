import React, { useState, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layout } from "../../layouts/Layout";
import { serviceCategories, totalServiceCount } from "../../data/services";
import { servicesDetailsData } from "../../data/serviceDetailsData";
import { categoryFaqsData } from "../../data/categoryFaqs";
import { ErrorPage } from "../error/ErrorPage";
import { FORM_DEMO_NOTICE } from "../../data/forms";
import categoryTechAiImg from "../../assets/img/service/category-tech-ai.webp";
import categoryCreativeMediaImg from "../../assets/img/service/category-creative-media.webp";
import { Icon } from "../../components/common/Icon";

export const CategoryPage = ({ categorySlug: propSlug }) => {
  const params = useParams();
  const slug = propSlug || params.categorySlug || "technology-ai";

  // Enforce slug validation against defined serviceCategories
  const matchedCategory = serviceCategories.find((c) => c.slug === slug);
  if (!matchedCategory) {
    return <ErrorPage />;
  }

  const category = matchedCategory;
  const otherCategories = serviceCategories.filter((c) => c.slug !== slug);

  const categoryImg =
    slug === "technology-ai" || slug === "business-consulting"
      ? categoryTechAiImg
      : categoryCreativeMediaImg;

  const faqs = categoryFaqsData[slug] || [];
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id || null);
  const prefersReducedMotion = useReducedMotion();

  // Active service in sidebar tracked via IntersectionObserver
  const [activeServiceSlug, setActiveServiceSlug] = useState(
    category.services[0]?.slug || ""
  );
  const [highlightedServiceSlug, setHighlightedServiceSlug] = useState(null);
  const highlightTimerRef = useRef(null);
  const scrollLockTimerRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);

  // Sync active sidebar item & first open FAQ when switching categories
  useEffect(() => {
    setActiveServiceSlug(category.services[0]?.slug || "");
    setHighlightedServiceSlug(null);
    setOpenFaqId((categoryFaqsData[slug] || [])[0]?.id || null);
  }, [slug, category]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    };
  }, []);

  // Compact sidebar form state
  const [sidebarForm, setSidebarForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Unique document title and meta description per category (strictly only real services)
  useEffect(() => {
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }

    document.title = `${category.title} Services — Siarasystems`;
    metaDesc.content = `Explore Siarasystems ${category.title} services: ${category.services
      .map((s) => s.name)
      .join(", ")}.`;
  }, [slug, category]);

  // Scroll to hash target on initial mount or category change
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.replace("#", "");
      const scrollToEl = () => {
        const el = document.getElementById(targetId);
        if (el) {
          const header = document.querySelector(".header-sticky, #header-sticky, .tg-header__area");
          let headerHeight = header ? header.getBoundingClientRect().height : 90;
          if (headerHeight < 70) headerHeight = 90;
          const targetOffset = headerHeight + 24;
          const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: Math.max(0, elementPosition - targetOffset),
            behavior: "instant",
          });
        }
      };
      scrollToEl();
      const t1 = setTimeout(scrollToEl, 80);
      const t2 = setTimeout(scrollToEl, 250);
      const t3 = setTimeout(scrollToEl, 500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [slug]);

  // IntersectionObserver to sync active state with section in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveServiceSlug(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-120px 0px -55% 0px",
        threshold: 0.1,
      }
    );

    category.services.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [category.slug]);

  const handleSidebarClick = (e, targetSlug) => {
    e.preventDefault();
    const el = document.getElementById(targetSlug);
    if (el) {
      const header = document.querySelector(".header-sticky, #header-sticky, .tg-header__area");
      let headerHeight = header ? header.getBoundingClientRect().height : 90;
      if (headerHeight < 70) headerHeight = 90;
      const targetOffset = headerHeight + 24;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;

      isProgrammaticScrollRef.current = true;
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
      scrollLockTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 750);

      window.scrollTo({
        top: Math.max(0, elementPosition - targetOffset),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });

      window.history.pushState(null, "", `#${targetSlug}`);
      setActiveServiceSlug(targetSlug);

      // Trigger arrival highlight animation on the target left-side card
      setHighlightedServiceSlug(null);
      requestAnimationFrame(() => {
        setHighlightedServiceSlug(targetSlug);
      });
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = setTimeout(() => {
        setHighlightedServiceSlug(null);
      }, 1300);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setSidebarForm((prev) => ({ ...prev, [name]: value }));
    if (formStatus === "error") {
      setFormStatus("idle");
      setErrorMessage("");
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!sidebarForm.name.trim()) {
      setFormStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!sidebarForm.email.trim() || !emailRegex.test(sidebarForm.email.trim())) {
      setFormStatus("error");
      setErrorMessage("Please enter a valid email.");
      return;
    }
    if (!sidebarForm.message.trim() || sidebarForm.message.trim().length < 8) {
      setFormStatus("error");
      setErrorMessage("Message should be at least 8 characters.");
      return;
    }

    setFormStatus("submitting");
    /**
     * TODO [Backend Integration]:
     * Connect this compact sidebar inquiry handler to your backend endpoint or CRM
     */
    setTimeout(() => {
      setFormStatus("success");
      setSidebarForm({ name: "", email: "", message: "" });
    }, 400);
  };

  return (
    <Layout
      header={4}
      footer={4}
      breadcrumbTitle={category.title}
      breadcrumbSubtitle="Services"
      breadcrumbDescription={category.description}
      breadcrumbBottomText={category.title}
    >
      <div className="siara-cat-page-area pt-110 pb-110">
        <div className="container">
          <div className="row g-4 g-lg-5">
            {/* Main Column (Order 1 on mobile, left column on desktop) */}
            <div className="col-lg-8 order-1">
              {/* Section 1: Category Overview Block */}
              <motion.div
                className="siara-cat-overview-card mb-50"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="siara-cat-overview-thumb mb-25">
                  <img
                    src={categoryImg}
                    alt={`${category.title} overview`}
                    width="870"
                    height="500"
                    loading="lazy"
                  />
                  <span className="siara-cat-overview-badge">
                    {category.badge} · {category.services.length} Offerings
                  </span>
                </div>

                <div className="siara-cat-overview-body">
                  <div className="siara-about-eyebrow-container mb-15">
                    <span className="siara-about-eyebrow-pill">
                      DIVISION OVERVIEW
                    </span>
                  </div>

                  <h2 className="siara-about-headline mb-15" style={{ fontSize: "clamp(26px, 2.8vw, 36px)" }}>
                    {category.title}{" "}
                    <span className="siara-about-headline-accent">Capabilities</span>.
                  </h2>

                  <p className="siara-cat-overview-desc mb-0">
                    {category.description}
                  </p>
                </div>
              </motion.div>

              {/* Section 2: One Redesigned Card Per Service */}
              <div className="siara-cat-detail-list">
                {category.services.map((service, index) => {
                  const details = servicesDetailsData[service.slug] || {
                    summary: service.description,
                    whatItIs: service.description,
                    whoItIsFor: "Businesses requiring specialized delivery.",
                    included: ["Service scoping", "Direct execution", "Quality review"],
                  };
                  const isActive = activeServiceSlug === service.slug;
                  const isHighlighted = highlightedServiceSlug === service.slug;
                  const num = String(index + 1).padStart(2, "0");

                  return (
                    <motion.section
                      key={service.slug}
                      id={service.slug}
                      className={`siara-cat-detail-card ${isActive ? "is-active" : ""} ${isHighlighted ? "is-just-selected" : ""
                        }`}
                      initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {/* Service Header */}
                      <div className="siara-cat-detail-header">
                        <div className="siara-cat-detail-title-group">
                          <span className="siara-cat-detail-num">{num}</span>
                          <div>
                            <span className="siara-cat-detail-kicker">
                              Offering #{num} · {category.title}
                            </span>
                            <h3 className="siara-cat-detail-title mb-0">
                              {service.name}
                            </h3>
                          </div>
                        </div>

                        <Link to="/contact" className="siara-cat-detail-inquire">
                          <span>Inquire</span>
                          <Icon name="arrow-up-right" />
                        </Link>
                      </div>

                      {/* Summary */}
                      <p className="siara-cat-detail-summary">{details.summary}</p>

                      {/* 2-Column Info Grid: What It Is + Who It Is For */}
                      <div className="row g-3 mb-20">
                        <div className="col-md-6 d-flex">
                          <div className="siara-cat-info-box w-100">
                            <h4 className="siara-cat-info-label">What It Is</h4>
                            <p className="siara-cat-info-text mb-0">{details.whatItIs}</p>
                          </div>
                        </div>

                        <div className="col-md-6 d-flex">
                          <div className="siara-cat-info-box w-100">
                            <h4 className="siara-cat-info-label">Who It Is For</h4>
                            <p className="siara-cat-info-text mb-0">{details.whoItIsFor}</p>
                          </div>
                        </div>
                      </div>

                      {/* What Is Included */}
                      <div className="siara-cat-included-box">
                        <h4 className="siara-cat-included-title">What Is Included</h4>
                        <ul className="siara-cat-included-list">
                          {details.included.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Icon name="check" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.section>
                  );
                })}
              </div>

              {/* Section 3: Division FAQ Accordion */}
              <div className="siara-cat-faq-wrap mt-65">
                <div className="mb-35">
                  <div className="siara-about-eyebrow-container mb-15">
                    <span className="siara-about-eyebrow-pill">
                      DIVISION INQUIRIES
                    </span>
                  </div>
                  <h3 className="siara-about-headline mb-0" style={{ fontSize: "clamp(26px, 2.6vw, 34px)" }}>
                    Frequently Asked{" "}
                    <span className="siara-about-headline-accent">Questions</span>.
                  </h3>
                </div>

                <div className="siara-faq-list">
                  {faqs.map((faq, fIdx) => {
                    const isOpen = openFaqId === faq.id;
                    const num = String(fIdx + 1).padStart(2, "0");

                    return (
                      <div
                        key={faq.id}
                        className={`siara-faq-item ${isOpen ? "is-open" : ""}`}
                      >
                        <h4 className="siara-faq-item-heading">
                          <button
                            type="button"
                            className="siara-faq-trigger"
                            aria-expanded={isOpen}
                            aria-controls={`collapse_${faq.id}`}
                            onClick={() =>
                              setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                            }
                          >
                            <span className="siara-faq-num">{num}</span>
                            <span className="siara-faq-question">{faq.question}</span>
                            <span className="siara-faq-toggle-icon" aria-hidden="true">
                              <Icon name={isOpen ? "minus" : "plus"} />
                            </span>
                          </button>
                        </h4>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`collapse_${faq.id}`}
                              key="content"
                              initial={
                                prefersReducedMotion
                                  ? { opacity: 1 }
                                  : { height: 0, opacity: 0 }
                              }
                              animate={{ height: "auto", opacity: 1 }}
                              exit={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { height: 0, opacity: 0 }
                              }
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              style={{ overflow: "hidden" }}
                            >
                              <div className="siara-faq-answer">
                                <p>{faq.answer}</p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Section 4: Cross-Category Bottom CTA */}
              <div className="siara-cat-cross-cta mt-70">
                <div className="siara-cat-cross-header">
                  <span className="siara-cat-cross-eyebrow">
                    Explore Other Capabilities
                  </span>
                  <h3 className="siara-cat-cross-title">
                    More Divisions from{" "}
                    <span className="siara-cat-cross-accent">Siarasystems</span>
                  </h3>
                  <p className="siara-cat-cross-desc">
                    Pair {category.title} with our other specialized divisions for
                    end-to-end delivery across all {totalServiceCount} services.
                  </p>
                </div>

                <div className="siara-cat-cross-grid">
                  {otherCategories.map((div) => (
                    <Link
                      key={div.slug}
                      to={`/services/${div.slug}`}
                      className="siara-cat-cross-card"
                    >
                      <div className="siara-cat-cross-card-top">
                        <span className="siara-cat-cross-count">
                          {div.services.length} Services
                        </span>
                        <span className="siara-cat-cross-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </div>
                      <h4 className="siara-cat-cross-card-title">{div.title}</h4>
                      <p className="siara-cat-cross-card-desc">
                        {div.description}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="siara-cat-cross-actions">
                  <Link to="/services" className="siara-cat-cross-btn-primary">
                    <span>View All {totalServiceCount} Services</span>
                    <Icon name="arrow-right" aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className="siara-cat-cross-btn-secondary">
                    <span>Discuss a Multi-Division Project</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar Column (Order 2 on mobile: naturally appears below content on mobile!) */}
            <div className="col-lg-4 order-2">
              <div className="siara-cat-sidebar">
                {/* Category Services List Widget */}
                <div className="siara-cat-widget mb-30">
                  <div className="siara-cat-widget-header">
                    <h4 className="siara-cat-widget-title">{category.title}</h4>
                    <span className="siara-cat-widget-count">
                      {category.services.length} items
                    </span>
                  </div>

                  <ul className="siara-cat-nav-list">
                    {category.services.map((s, idx) => {
                      const isActive = activeServiceSlug === s.slug;
                      return (
                        <li key={s.slug}>
                          <a
                            href={`#${s.slug}`}
                            onClick={(e) => handleSidebarClick(e, s.slug)}
                            className={`siara-cat-nav-link ${isActive ? "is-active" : ""}`}
                          >
                            <span className="siara-cat-nav-left">
                              <span className="siara-cat-nav-num">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span>{s.menuLabel || s.name}</span>
                            </span>
                            <Icon name="angle-right" aria-hidden="true" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="siara-cat-widget-footer">
                    <Link to="/services" className="siara-cat-back-link">
                      <Icon name="arrow-left" className="me-2" />
                      <span>View All {totalServiceCount} Services</span>
                    </Link>
                  </div>
                </div>

                {/* Compact Direct Inquiry Widget (commented out)
                <div className="siara-cat-widget siara-cat-inquiry-widget">
                  <h4 className="siara-cat-widget-title mb-10">Direct Inquiry</h4>
                  <p className="siara-cat-inquiry-sub">
                    Have questions about {category.title} services? Send us a brief message.
                  </p>

                  {formStatus === "success" ? (
                    <div className="siara-contact-success" role="status">
                      <div className="siara-contact-success-left">
                        <Icon name="circle-info" />
                        <span>{FORM_DEMO_NOTICE}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFormStatus("idle")}
                        className="siara-contact-reset-btn"
                      >
                        Reset
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate>
                      {formStatus === "error" && (
                        <div className="siara-contact-error mb-15" role="alert">
                          <Icon name="circle-exclamation" className="me-1" />
                          {errorMessage}
                        </div>
                      )}
                      <div className="siara-cat-inquiry-fields">
                        <input
                          type="text"
                          name="name"
                          value={sidebarForm.name}
                          onChange={handleFormChange}
                          placeholder="Your name"
                          aria-label="Your name"
                          className="siara-contact-input"
                        />
                        <input
                          type="email"
                          name="email"
                          value={sidebarForm.email}
                          onChange={handleFormChange}
                          placeholder="Your email"
                          aria-label="Your email"
                          className="siara-contact-input"
                        />
                        <textarea
                          name="message"
                          value={sidebarForm.message}
                          onChange={handleFormChange}
                          placeholder="Project notes..."
                          aria-label="Project notes"
                          rows="3"
                          className="siara-contact-textarea"
                          style={{ minHeight: "96px" }}
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="siara-contact-submit-btn w-100 justify-content-center"
                      >
                        <span>{formStatus === "submitting" ? "Sending..." : "Submit Question"}</span>
                        <Icon name="arrow-right" />
                      </button>
                    </form>
                  )}
                </div>
                */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CategoryPage;
