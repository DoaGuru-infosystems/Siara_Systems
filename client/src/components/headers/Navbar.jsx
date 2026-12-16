import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { serviceCategories } from "../../data/services";
import { Icon } from "../common/Icon";

/**
 * Navbar Component with dynamic 4-Column MegaMenu:
 * - Technology & AI (8), Digital Marketing & Growth (10), Creative & Media (7), Business Consulting (8)
 * - Driven directly from data/services.js
 * - Customized to Siarasystems dark-slate & teal theme
 */
export const Navbar = () => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const megaMenuRef = useRef(null);
  const location = useLocation();

  // Close mega menu on route change
  useEffect(() => {
    setIsMegaMenuOpen(false);
  }, [location.pathname, location.hash]);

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

  return (
    <nav className="td-main-menu-content" aria-label="Main Navigation">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        {/* Services Dropdown / 4-Column Mega Menu */}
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
            Services <Icon name="angle-down" className="ms-1" style={{ fontSize: "11px" }} />
          </Link>

          {/* 4-Column MegaMenu Panel */}
          <div
            ref={megaMenuRef}
            className={`siara-megamenu-panel ${isMegaMenuOpen ? "is-open" : ""}`}
            role="region"
            aria-label="Services Mega Menu"
          >
            <div className="siara-megamenu-top-indicator" aria-hidden="true"></div>

            <div className="siara-megamenu-grid">
              {serviceCategories.map((category) => (
                <div key={category.slug} className="siara-megamenu-col">
                  <Link
                    to={`/services/${category.slug}`}
                    className="siara-category-heading"
                    onClick={() => setIsMegaMenuOpen(false)}
                  >
                    <span
                      className="siara-cat-icon-box"
                      style={{
                        backgroundColor: category.accentBg || "rgba(11, 138, 123, 0.1)",
                        color: category.accentColor || "#0b8a7b",
                      }}
                    >
                      <Icon name={category.categoryIcon} />
                    </span>
                    <span className="siara-cat-title-wrap">
                      <span className="siara-cat-title-text">{category.title}</span>
                      <span
                        className="siara-cat-underline"
                        style={{ backgroundColor: category.accentColor || "#0b8a7b" }}
                      ></span>
                    </span>
                  </Link>

                  <ul className="siara-service-list">
                    {category.services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/services/${category.slug}#${service.slug}`}
                          className="siara-service-link"
                          onClick={() => setIsMegaMenuOpen(false)}
                        >
                          <span className="siara-service-label">{service.menuLabel}</span>
                          <Icon name="angle-right" className="siara-service-chevron" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom End-to-End Digital Solutions Banner */}
            <div className="siara-megamenu-banner">
              <div className="siara-banner-left">
                <div className="siara-banner-icon" aria-hidden="true">
                  <Icon name="rocket-launch" />
                </div>
                <div className="siara-banner-copy">
                  <div className="siara-banner-title">End-to-End Digital Solutions</div>
                  <div className="siara-banner-subtitle">
                    From strategy to success, we help you innovate, grow and lead in the digital era.
                  </div>
                </div>
              </div>

              <Link
                to="/services"
                className="siara-banner-cta"
                onClick={() => setIsMegaMenuOpen(false)}
              >
                <span>Explore Our Services</span>
                <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
        </li>

        <li>
          <Link to="/portfolio">Portfolio</Link>
        </li>

        <li>
          <Link to="/blog">Blog</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
