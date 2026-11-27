import React, { useState, useEffect } from "react";
import { Layout } from "../../layouts/Layout";
import { Link } from "react-router-dom";
import { portfolioTabs, portfolioItems } from "../../data/portfolio";

export const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    document.title = "Portfolio — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Explore sample case studies and projects across Technology & AI and Creative & Media.";
  }, []);

  const filteredItems =
    activeTab === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.categorySlug === activeTab);

  return (
    <Layout breadcrumbTitle={"Case Studies"} breadcrumbSubtitle={"Portfolio"}>
      <div className="td-portfolio-area td-portfolio-space fix pt-140 pb-60">
        <div className="container">
          {/* Section Heading & Category Filter Tabs */}
          <div className="row">
            <div className="col-lg-12 pb-45">
              <div
                className="nav td-portfolio-tab-btn-list d-flex justify-content-center gap-2"
                role="tablist"
              >
                {portfolioTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`td-portfolio-tab-btn nav-link mb-10 ${
                      activeTab === tab.id ? "active" : ""
                    }`}
                    type="button"
                    role="tab"
                    style={{
                      cursor: "pointer",
                      padding: "10px 24px",
                      borderRadius: "30px",
                      fontWeight: 600,
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="row">
            <div className="col-lg-12">
              <div className="row">
                {filteredItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="col-lg-6 col-md-6 mb-70 wow fadeInUp"
                    data-wow-delay={`${0.2 + (index % 2) * 0.15}s`}
                    data-wow-duration="1s"
                  >
                    <div
                      className={`td-portfolio-wrap ${
                        index % 2 === 0 ? "mr-lg-30" : "ml-lg-30"
                      }`}
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        padding: "24px",
                        boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
                      }}
                    >
                      <div className="td-poerfolio-thumb mb-30 p-relative overflow-hidden rounded-2">
                        <img
                          className="w-100"
                          src={item.src}
                          alt={item.title}
                          style={{ maxHeight: "320px", objectFit: "cover" }}
                        />
                        <span
                          className="position-absolute top-0 start-0 m-3 badge"
                          style={{
                            backgroundColor: "#20282d",
                            color: "#ffffff",
                            fontSize: "0.75rem",
                            padding: "6px 12px",
                          }}
                        >
                          [Sample]
                        </span>
                      </div>

                      <div className="td-portfolio-cetagory mb-15 d-flex gap-2">
                        <span
                          className="badge px-2 py-1"
                          style={{
                            backgroundColor: "#f1f5f9",
                            color: "#475569",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                          }}
                        >
                          {item.categoryLabel}
                        </span>
                      </div>

                      <h3
                        className="td-portfolio-title mb-15"
                        style={{ fontSize: "1.35rem", fontWeight: 700 }}
                      >
                        <Link to="/portfolio" style={{ color: "#20282d" }}>
                          {item.title}
                        </Link>
                      </h3>

                      <p
                        className="text-muted mb-20"
                        style={{ fontSize: "0.95rem", lineHeight: "1.6" }}
                      >
                        {item.description}
                      </p>

                      <div className="d-flex align-items-center justify-content-between pt-15 border-top">
                        <div className="d-flex gap-2 flex-wrap">
                          {item.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              style={{
                                fontSize: "0.75rem",
                                color: "#64748b",
                                backgroundColor: "#f8fafc",
                                border: "1px solid #e2e8f0",
                                padding: "2px 8px",
                                borderRadius: "4px",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Portfolio;
