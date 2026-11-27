import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Layout } from "../../layouts/Layout";
import { serviceCategories } from "../../data/services";
import { servicesDetailsData } from "../../data/serviceDetailsData";
import { categoryFaqsData } from "../../data/categoryFaqs";
import { ErrorPage } from "../error/ErrorPage";
import { FORM_DEMO_NOTICE } from "../../data/forms";
import categoryTechAiImg from "../../assets/img/service/category-tech-ai.webp";
import categoryCreativeMediaImg from "../../assets/img/service/category-creative-media.webp";

export const CategoryPage = ({ categorySlug: propSlug }) => {
  const params = useParams();
  const slug = propSlug || params.categorySlug || "technology-ai";

  // Enforce slug validation: only "technology-ai" and "creative-media" are permitted
  if (slug !== "technology-ai" && slug !== "creative-media") {
    return <ErrorPage />;
  }

  const category =
    serviceCategories.find((c) => c.slug === slug) || serviceCategories[0];
  const otherCategory =
    serviceCategories.find((c) => c.slug !== slug) || serviceCategories[1];

  const categoryImg =
    slug === "technology-ai" ? categoryTechAiImg : categoryCreativeMediaImg;

  const faqs = categoryFaqsData[slug] || [];

  // Active service in sidebar tracked via IntersectionObserver
  const [activeServiceSlug, setActiveServiceSlug] = useState(
    category.services[0]?.slug || ""
  );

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

    if (slug === "technology-ai") {
      document.title = "Technology & AI Services — Siarasystems";
      metaDesc.content =
        "Explore Siarasystems Technology & AI services: Artificial Intelligence Solutions, Business Process Automation, Custom Software Development, SaaS & Product Development, Web & Mobile App Development, Data Analytics & Business Intelligence, Cloud & DevOps Solutions, and UI/UX & Digital Product Design.";
    } else {
      document.title = "Creative & Media Services — Siarasystems";
      metaDesc.content =
        "Explore Siarasystems Creative & Media services: Graphic Design, Video Editing, Motion Graphics & Animation, Branding & Visual Identity, AI Creative Production, Photography & Video Production, and Advertising Creative Design.";
    }
  }, [slug]);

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
      window.scrollTo({
        top: Math.max(0, elementPosition - targetOffset),
        behavior: "instant",
      });
      window.history.pushState(null, "", `#${targetSlug}`);
      setActiveServiceSlug(targetSlug);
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
      breadcrumbBottomText={category.title}
    >
      <div className="td-seervice-details-area pt-120 pb-100">
        <div className="container">
          <div className="row">
            {/* Main Column (Order 1 on mobile, left column on desktop) */}
            <div className="col-lg-8 order-1 mb-60">
              {/* Category Overview Block */}
              <div
                className="td-service-category-intro mb-60 p-4 p-md-5 rounded-3"
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div
                  className="td-service-category-thumb mb-30 overflow-hidden rounded-3"
                  style={{ maxHeight: "380px" }}
                >
                  <img
                    className="w-100"
                    src={categoryImg}
                    alt={`${category.title} overview`}
                    width="870"
                    height="500"
                    loading="lazy"
                    style={{ objectFit: "cover", width: "100%", height: "100%", display: "block" }}
                  />
                </div>

                <div className="d-flex align-items-center justify-content-between mb-20">
                  <span
                    className="badge px-3 py-2"
                    style={{
                      backgroundColor: "rgba(32, 40, 45, 0.08)",
                      color: "#20282d",
                      fontWeight: 600,
                      borderRadius: "20px",
                    }}
                  >
                    {category.badge}
                  </span>
                  <span
                    style={{
                      fontWeight: 700,
                      color: "#64748b",
                      fontSize: "0.9rem",
                    }}
                  >
                    {category.services.length} Specialized Offerings
                  </span>
                </div>
                <h2
                  className="td-section-title mb-20"
                  style={{ fontSize: "2.2rem" }}
                >
                  {category.title}
                </h2>
                <p
                  style={{
                    color: "#475569",
                    fontSize: "1.05rem",
                    lineHeight: "1.7",
                    marginBottom: 0,
                  }}
                >
                  {category.description}
                </p>
              </div>

              {/* One Section Per Service */}
              <div className="td-services-detail-list">
                {category.services.map((service, index) => {
                  const details = servicesDetailsData[service.slug] || {
                    summary: service.description,
                    whatItIs: service.description,
                    whoItIsFor: "Businesses requiring specialized delivery.",
                    included: ["Service scoping", "Direct execution", "Quality review"],
                  };

                  return (
                    <section
                      key={service.slug}
                      id={service.slug}
                      className="td-service-detail-card mb-60 p-4 p-md-5 rounded-3 bg-white"
                      style={{
                        scrollMarginTop: "130px",
                        border: "1px solid #e2e8f0",
                        boxShadow: "0 2px 14px rgba(0,0,0,0.03)",
                      }}
                    >
                      {/* Service Header */}
                      <div className="d-flex align-items-center justify-content-between pb-20 mb-30 border-bottom">
                        <div className="d-flex align-items-center gap-3">
                          <div
                            style={{
                              width: "52px",
                              height: "52px",
                              borderRadius: "10px",
                              backgroundColor: "#20282d",
                              color: "#ffffff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "1.3rem",
                              flexShrink: 0,
                            }}
                          >
                            <i className={service.icon}></i>
                          </div>
                          <div>
                            <span
                              style={{
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                letterSpacing: "1px",
                                color: "#94a3b8",
                                textTransform: "uppercase",
                              }}
                            >
                              Offering #{String(index + 1).padStart(2, "0")} • {category.title}
                            </span>
                            <h3
                              className="td-service-details-title mt-1 mb-0"
                              style={{ fontSize: "1.6rem" }}
                            >
                              {service.name}
                            </h3>
                          </div>
                        </div>
                      </div>

                      {/* Summary */}
                      <p
                        className="mb-30"
                        style={{
                          fontSize: "1.05rem",
                          color: "#334155",
                          fontWeight: 500,
                          lineHeight: "1.7",
                        }}
                      >
                        {details.summary}
                      </p>

                      {/* What It Is */}
                      <div className="mb-25">
                        <h4
                          style={{
                            fontSize: "1.05rem",
                            fontWeight: 700,
                            color: "#0f172a",
                            marginBottom: "8px",
                          }}
                        >
                          What It Is
                        </h4>
                        <p style={{ color: "#475569", lineHeight: "1.65" }}>
                          {details.whatItIs}
                        </p>
                      </div>

                      {/* Who It Is For */}
                      <div className="mb-30">
                        <h4
                          style={{
                            fontSize: "1.05rem",
                            fontWeight: 700,
                            color: "#0f172a",
                            marginBottom: "8px",
                          }}
                        >
                          Who It Is For
                        </h4>
                        <p style={{ color: "#475569", lineHeight: "1.65" }}>
                          {details.whoItIsFor}
                        </p>
                      </div>

                      {/* What Is Included */}
                      <div className="p-4 rounded-2" style={{ backgroundColor: "#f8fafc" }}>
                        <h4
                          style={{
                            fontSize: "0.95rem",
                            fontWeight: 700,
                            color: "#1e293b",
                            marginBottom: "14px",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                          }}
                        >
                          What Is Included
                        </h4>
                        <ul className="list-unstyled mb-0 row">
                          {details.included.map((item, itemIdx) => (
                            <li
                              key={itemIdx}
                              className="col-md-6 mb-2 d-flex align-items-center gap-2"
                              style={{ color: "#334155", fontSize: "0.92rem" }}
                            >
                              <i
                                className="fa-solid fa-circle-check"
                                style={{ color: "#22c55e", fontSize: "0.9rem" }}
                              ></i>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </section>
                  );
                })}
              </div>

              {/* FAQ Accordion Section */}
              <div className="td-category-faq-wrap mt-70">
                <div className="td-chose-title-wrap mb-40">
                  <span className="td-section-title-pre mb-10">Division Inquiries</span>
                  <h3 className="td-section-title" style={{ fontSize: "1.8rem" }}>
                    Frequently Asked Questions
                  </h3>
                </div>

                <div className="accordion td-faq-4-accordion" id="category_faq_accordion">
                  {faqs.map((faq, fIdx) => (
                    <div
                      key={faq.id}
                      className={`accordion-item td-faq-4-item ${fIdx === 0 ? "td-faq-active" : ""}`}
                    >
                      <h2 className="accordion-header" id={`heading_${faq.id}`}>
                        <button
                          className={`accordion-button td-faq-btn-2 td-faq-4-btn ${
                            fIdx === 0 ? "" : "collapsed"
                          }`}
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#collapse_${faq.id}`}
                          aria-expanded={fIdx === 0 ? "true" : "false"}
                          aria-controls={`collapse_${faq.id}`}
                        >
                          {faq.question}
                          <span className="accordion-btn">
                            <b className="td-btn-group p-relative">
                              <i className="fa-solid fa-arrow-up-long fa-fw td-up"></i>
                              <i className="fa-solid fa-arrow-down-long fa-fw td-down"></i>
                            </b>
                          </span>
                        </button>
                      </h2>
                      <div
                        id={`collapse_${faq.id}`}
                        className={`accordion-collapse collapse ${fIdx === 0 ? "show" : ""}`}
                        aria-labelledby={`heading_${faq.id}`}
                        data-bs-parent="#category_faq_accordion"
                      >
                        <div className="accordion-body td-faq-para">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cross-Category Bottom Link */}
              <div
                className="td-cross-category-cta p-4 p-md-5 rounded-3 mt-70 text-center"
                style={{
                  backgroundColor: "#20282d",
                  color: "#ffffff",
                }}
              >
                <span
                  style={{
                    fontSize: "0.8rem",
                    letterSpacing: "1.5px",
                    color: "#94a3b8",
                    textTransform: "uppercase",
                    fontWeight: 600,
                  }}
                >
                  Explore Other Capabilities
                </span>
                <h3 className="text-white mt-2 mb-15" style={{ fontSize: "1.75rem" }}>
                  Looking for {otherCategory.title}?
                </h3>
                <p
                  className="mb-30 mx-auto"
                  style={{
                    maxWidth: "560px",
                    color: "#cbd5e1",
                    fontSize: "0.95rem",
                    lineHeight: "1.6",
                  }}
                >
                  {otherCategory.description}
                </p>
                <Link
                  to={`/services/${otherCategory.slug}`}
                  className="td-btn"
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#20282d",
                    padding: "14px 28px",
                  }}
                >
                  Explore {otherCategory.title} ({otherCategory.services.length} Services)
                  <span className="td-arrow-angle ms-2">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 12L12 1M12 1H3M12 1V10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>

            {/* Sidebar Column (Order 2 on mobile: naturally appears below content on mobile!) */}
            <div className="col-lg-4 order-2 mb-60">
              <div
                className="td-service-details-right ml-lg-30"
                style={{
                  position: "sticky",
                  top: "120px",
                }}
              >
                {/* Category Services List Widget */}
                <div
                  className="td-service-widget-item mb-30 p-4 rounded-3"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
                  }}
                >
                  <div className="d-flex align-items-center justify-content-between mb-20 pb-15 border-bottom">
                    <h4 className="mb-0" style={{ fontSize: "1.2rem", fontWeight: 700 }}>
                      {category.title}
                    </h4>
                    <span
                      className="badge px-2 py-1"
                      style={{
                        backgroundColor: "#f1f5f9",
                        color: "#475569",
                        fontSize: "0.75rem",
                      }}
                    >
                      {category.services.length} items
                    </span>
                  </div>

                  <ul className="list-unstyled mb-0">
                    {category.services.map((s) => {
                      const isActive = activeServiceSlug === s.slug;
                      return (
                        <li key={s.slug} className="mb-2">
                          <a
                            href={`#${s.slug}`}
                            onClick={(e) => handleSidebarClick(e, s.slug)}
                            className="d-flex align-items-center justify-content-between p-2 rounded-2 text-decoration-none"
                            style={{
                              backgroundColor: isActive ? "#20282d" : "transparent",
                              color: isActive ? "#ffffff" : "#334155",
                              fontWeight: isActive ? 600 : 500,
                              fontSize: "0.9rem",
                              transition: "all 0.2s ease",
                            }}
                          >
                            <span className="d-flex align-items-center gap-2">
                              <i
                                className={s.icon}
                                style={{
                                  fontSize: "0.9rem",
                                  color: isActive ? "#ffffff" : "#64748b",
                                }}
                              ></i>
                              <span>{s.menuLabel || s.name}</span>
                            </span>
                            <i
                              className="fa-solid fa-angle-right"
                              style={{
                                fontSize: "0.8rem",
                                color: isActive ? "#ffffff" : "#94a3b8",
                              }}
                            ></i>
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="pt-3 mt-3 border-top text-center">
                    <Link
                      to="/services"
                      style={{
                        fontSize: "0.85rem",
                        color: "#64748b",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      &larr; View All 15 Services
                    </Link>
                  </div>
                </div>

                {/* Compact Help / Inquiry Form */}
                <div
                  className="td-service-widget-item mb-30 p-4 rounded-3"
                  style={{
                    backgroundColor: "#f8fafc",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <h4
                    className="mb-10"
                    style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a" }}
                  >
                    Direct Inquiry
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "16px" }}>
                    Have questions about {category.title} services? Send us a brief message.
                  </p>

                  {formStatus === "success" ? (
                    <div
                      className="alert alert-info p-3 rounded-2"
                      style={{ fontSize: "0.85rem", backgroundColor: "rgba(14, 165, 233, 0.12)", color: "#0369a1", border: "1px solid rgba(14, 165, 233, 0.3)" }}
                    >
                      <strong>Preview Mode:</strong> {FORM_DEMO_NOTICE}
                      <button
                        type="button"
                        className="btn btn-sm btn-link p-0 d-block mt-2 text-decoration-underline"
                        style={{ color: "#0369a1" }}
                        onClick={() => setFormStatus("idle")}
                      >
                        Reset form
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate>
                      {formStatus === "error" && (
                        <div
                          className="alert alert-danger py-1 px-2 mb-2 rounded-1"
                          style={{ fontSize: "0.8rem" }}
                        >
                          {errorMessage}
                        </div>
                      )}
                      <div className="mb-2">
                        <input
                          type="text"
                          name="name"
                          value={sidebarForm.name}
                          onChange={handleFormChange}
                          placeholder="Your name"
                          aria-label="Your name"
                          className="form-control form-control-sm"
                          style={{ fontSize: "0.85rem", padding: "8px 12px" }}
                        />
                      </div>
                      <div className="mb-2">
                        <input
                          type="email"
                          name="email"
                          value={sidebarForm.email}
                          onChange={handleFormChange}
                          placeholder="Your email"
                          aria-label="Your email"
                          className="form-control form-control-sm"
                          style={{ fontSize: "0.85rem", padding: "8px 12px" }}
                        />
                      </div>
                      <div className="mb-3">
                        <textarea
                          name="message"
                          value={sidebarForm.message}
                          onChange={handleFormChange}
                          placeholder="Project notes..."
                          aria-label="Project notes"
                          rows="3"
                          className="form-control form-control-sm"
                          style={{ fontSize: "0.85rem", padding: "8px 12px" }}
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        disabled={formStatus === "submitting"}
                        className="btn btn-sm w-100"
                        style={{
                          backgroundColor: "#20282d",
                          color: "#ffffff",
                          fontWeight: 600,
                          padding: "10px",
                        }}
                      >
                        {formStatus === "submitting" ? "Sending..." : "Submit Question"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CategoryPage;
