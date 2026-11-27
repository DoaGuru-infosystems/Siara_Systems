import React from "react";
import { Link } from "react-router-dom";
import { serviceCategories, totalServiceCount } from "../../data/services";

export const ServicesDirectory = () => {
  return (
    <div className="td-service-area pt-120 pb-80">
      <div className="container">
        {/* Section Header: 2 Core Categories Overview */}
        <div className="row justify-content-center mb-60">
          <div className="col-xl-8 col-lg-10 text-center">
            <span
              className="td-section-title-pre mb-15"
              style={{ letterSpacing: "1.5px", textTransform: "uppercase" }}
            >
              Enterprise Capabilities
            </span>
            <h2 className="td-section-title mb-20">
              Two Specialized Divisions. One Integrated Delivery.
            </h2>
            <p className="td-service-intro-para" style={{ fontSize: "1.1rem", color: "#64748b" }}>
              Explore our complete directory of {totalServiceCount} end-to-end services
              across Technology & AI engineering and Creative & Media production.
            </p>
          </div>
        </div>

        {/* 2 High-Level Category Blocks */}
        <div className="row mb-90">
          {serviceCategories.map((category) => (
            <div key={category.slug} className="col-lg-6 mb-30">
              <div
                className="td-service-category-card p-4 p-md-5 h-100 rounded-3"
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                  transition: "all 0.3s ease",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-25">
                    <span
                      className="badge px-3 py-2"
                      style={{
                        backgroundColor: "rgba(32, 40, 45, 0.08)",
                        color: "#20282d",
                        fontWeight: 600,
                        fontSize: "0.85rem",
                        borderRadius: "20px",
                      }}
                    >
                      {category.badge}
                    </span>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        color: "#64748b",
                      }}
                    >
                      {category.services.length} Services
                    </span>
                  </div>

                  <div className="d-flex align-items-center gap-3 mb-20">
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "12px",
                        backgroundColor: "#20282d",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#ffffff",
                        fontSize: "1.5rem",
                        flexShrink: 0,
                      }}
                    >
                      <i className={category.categoryIcon}></i>
                    </div>
                    <h3 className="mb-0" style={{ fontSize: "1.75rem", fontWeight: 700 }}>
                      <Link to={`/services/${category.slug}`} style={{ color: "#20282d" }}>
                        {category.title}
                      </Link>
                    </h3>
                  </div>

                  <p style={{ color: "#475569", lineHeight: "1.7", fontSize: "1rem" }}>
                    {category.description}
                  </p>
                </div>

                <div className="pt-25 mt-20" style={{ borderTop: "1px solid #f1f5f9" }}>
                  <Link
                    to={`/services/${category.slug}`}
                    className="td-btn td-left-right w-100 text-center"
                    style={{ padding: "14px 24px" }}
                  >
                    View All {category.title} Services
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
            </div>
          ))}
        </div>

        {/* Full 15-Service Directory Grouped by Category */}
        {serviceCategories.map((category, catIdx) => (
          <div
            key={category.slug}
            id={`group-${category.slug}`}
            className="td-service-directory-group mb-80"
          >
            {/* Category Division Divider */}
            <div
              className="d-flex flex-wrap align-items-center justify-content-between pb-25 mb-45"
              style={{ borderBottom: "2px solid #20282d" }}
            >
              <div>
                <span
                  className="td-section-title-pre mb-5 d-block"
                  style={{ fontSize: "0.85rem" }}
                >
                  Division 0{catIdx + 1} • {category.services.length} Specialized Offerings
                </span>
                <h3 className="td-section-title mb-0" style={{ fontSize: "2rem" }}>
                  {category.title} Directory
                </h3>
              </div>
              <div className="mt-3 mt-md-0">
                <Link
                  to={`/services/${category.slug}`}
                  className="td-btn td-btn-sm"
                  style={{
                    backgroundColor: "transparent",
                    color: "#20282d",
                    border: "1px solid #20282d",
                    padding: "10px 20px",
                  }}
                >
                  Explore Details Page &rarr;
                </Link>
              </div>
            </div>

            {/* Service Grid for this Category */}
            <div className="row">
              {category.services.map((service, index) => {
                const targetUrl = `/services/${category.slug}#${service.slug}`;
                const marginClass = index % 2 === 0 ? "mr-30" : "ml-30";

                return (
                  <div key={service.slug} className="col-lg-6 mb-40">
                    <div
                      className={`td-service-6-item ${marginClass} h-100 p-4 rounded-2`}
                      style={{
                        backgroundColor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "20px",
                      }}
                    >
                      <div
                        className="td-service-6-icon flex-shrink-0"
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "10px",
                          backgroundColor: "#ffffff",
                          border: "1px solid #cbd5e1",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#20282d",
                          fontSize: "1.5rem",
                        }}
                      >
                        <i className={service.icon}></i>
                      </div>

                      <div className="td-service-6-content flex-grow-1">
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            letterSpacing: "1px",
                            color: "#94a3b8",
                            textTransform: "uppercase",
                          }}
                        >
                          #{String(index + 1).padStart(2, "0")} • {category.title}
                        </span>
                        <h4 className="td-service-6-title mt-1 mb-15" style={{ fontSize: "1.25rem" }}>
                          <Link to={targetUrl} style={{ color: "#20282d" }}>
                            {service.name}
                          </Link>
                        </h4>
                        <p className="mb-20" style={{ color: "#475569", fontSize: "0.95rem" }}>
                          {service.description}
                        </p>
                        <Link
                          to={targetUrl}
                          className="d-inline-flex align-items-center gap-1"
                          style={{
                            color: "#20282d",
                            fontWeight: 600,
                            fontSize: "0.9rem",
                            textDecoration: "none",
                          }}
                        >
                          Learn more
                          <svg
                            width="11"
                            height="11"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesDirectory;
