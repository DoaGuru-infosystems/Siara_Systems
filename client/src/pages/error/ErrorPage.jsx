import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Layout } from "../../layouts/Layout";
import { serviceCategories } from "../../data/services";
import { Icon } from "../../components/common/Icon";

export const ErrorPage = () => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "404 Not Found — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "The page you are looking for could not be found. Return to the Siarasystems homepage or explore our four service divisions.";
  }, []);

  return (
    <Layout
      breadcrumbTitle={"Page Not Found"}
      breadcrumbSubtitle={"404 Error"}
      breadcrumbDescription={
        "The requested route could not be found. Return home or jump directly to one of our service divisions."
      }
    >
      <section className="siara-error-section pt-90 pb-100">
        <div className="container">
          <motion.div
            className="siara-error-card"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="siara-cat-cross-eyebrow">404 · Route Not Found</span>

            <div className="siara-error-code" aria-hidden="true">
              4<span>0</span>4
            </div>

            <h2 className="siara-error-title">
              We couldn&apos;t find that page.
            </h2>

            <p className="siara-error-desc">
              The link you followed may have moved, been mistyped, or is
              temporarily unavailable. Head back to the homepage or explore our
              four divisions below.
            </p>

            <div className="siara-error-actions">
              <Link to="/" className="siara-cat-cross-btn-primary">
                <Icon name="arrow-left" aria-hidden="true" />
                <span>Go Back Home</span>
              </Link>
              <Link to="/services" className="siara-cat-cross-btn-secondary">
                <span>Browse All Services</span>
              </Link>
              <Link to="/contact" className="siara-cat-cross-btn-secondary">
                <span>Contact Us</span>
              </Link>
            </div>

            <div className="siara-error-divisions">
              <span className="siara-error-div-label">
                Explore Our 4 Divisions
              </span>
              <div className="siara-error-div-grid">
                {serviceCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/services/${cat.slug}`}
                    className="siara-error-div-pill"
                  >
                    <span>{cat.title}</span>
                    <span className="siara-error-div-count">
                      {cat.services.length}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ErrorPage;
