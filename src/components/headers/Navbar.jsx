import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { serviceCategories, totalServiceCount } from "../../data/services";

/**
 * Navbar Component with dynamic 2-Column MegaMenu:
 * - Technology & AI (8 services) & Creative & Media (7 services)
 * - Single source of truth: driven directly from data/services.js
 * - Keyboard navigable with Escape key handling & auto-close on route change
 */
export const Navbar = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const megaMenuRef = useRef(null);
  const location = useLocation();

  // Close mega menu on route change
  useEffect(() => {
    setIsMegaMenuOpen(false);
  }, [location.pathname]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const techCategory = serviceCategories.find((cat) => cat.slug === "technology-ai");
  const creativeCategory = serviceCategories.find((cat) => cat.slug === "creative-media");

  return (
    <nav className="td-main-menu-content" aria-label="Main Navigation">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        {/* Services Dropdown / Mega Menu */}
        <li
          className="has-dropdown has-megamenu"
          onMouseEnter={() => setIsMegaMenuOpen(true)}
          onMouseLeave={() => setIsMegaMenuOpen(false)}
        >
          <Link
            to="/services"
            aria-expanded={isMegaMenuOpen}
            aria-haspopup="true"
            onClick={() => setIsMegaMenuOpen(false)}
          >
            Services <i className="fa-light fa-angle-down ms-1" style={{ fontSize: "11px" }}></i>
          </Link>

          {/* 2-Column MegaMenu Panel */}
          <div
            ref={megaMenuRef}
            className={`siara-megamenu-panel ${isMegaMenuOpen ? "is-open" : ""}`}
            role="region"
            aria-label="Services Mega Menu"
          >
            <div className="siara-megamenu-grid">
              {/* Column 1: Technology & AI */}
              {techCategory && (
                <div className="siara-megamenu-col">
                  <Link
                    to={`/services/${techCategory.slug}`}
                    className="siara-category-heading"
                    onClick={() => setIsMegaMenuOpen(false)}
                  >
                    <span>
                      <i className={`${techCategory.categoryIcon} me-2 text-primary`}></i>
                      {techCategory.title}
                    </span>
                    <span className="badge bg-light text-dark fw-normal rounded-pill px-2 py-1" style={{ fontSize: "11px" }}>
                      {techCategory.services.length} Services
                    </span>
                  </Link>

                  <ul className="siara-service-list">
                    {techCategory.services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/services/${techCategory.slug}#${service.slug}`}
                          className="siara-service-link"
                          onClick={() => setIsMegaMenuOpen(false)}
                        >
                          <i className={service.icon}></i>
                          <span>{service.menuLabel}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Column 2: Creative & Media */}
              {creativeCategory && (
                <div className="siara-megamenu-col">
                  <Link
                    to={`/services/${creativeCategory.slug}`}
                    className="siara-category-heading"
                    onClick={() => setIsMegaMenuOpen(false)}
                  >
                    <span>
                      <i className={`${creativeCategory.categoryIcon} me-2 text-primary`}></i>
                      {creativeCategory.title}
                    </span>
                    <span className="badge bg-light text-dark fw-normal rounded-pill px-2 py-1" style={{ fontSize: "11px" }}>
                      {creativeCategory.services.length} Services
                    </span>
                  </Link>

                  <ul className="siara-service-list">
                    {creativeCategory.services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/services/${creativeCategory.slug}#${service.slug}`}
                          className="siara-service-link"
                          onClick={() => setIsMegaMenuOpen(false)}
                        >
                          <i className={service.icon}></i>
                          <span>{service.menuLabel}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Bottom Action Strip */}
            <div className="siara-megamenu-footer">
              <Link
                to="/services"
                className="siara-megamenu-footer-link"
                onClick={() => setIsMegaMenuOpen(false)}
              >
                <span>View all {totalServiceCount} services</span>
                <i className="fa-light fa-arrow-right-long"></i>
              </Link>
              <Link
                to="/contact"
                className="siara-megamenu-footer-link"
                onClick={() => setIsMegaMenuOpen(false)}
              >
                <span>Need a custom solution? Let's Talk</span>
                <i className="fa-light fa-arrow-right-long"></i>
              </Link>
            </div>
          </div>
        </li>

        <li>
          <Link to="/portfolio">Portfolio</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
