import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../common/Logo";
import { serviceCategories } from "../../data/services";
import { contactConfig } from "../../data/contact";

/**
 * MobileNavbar Component:
 * - Off-canvas mobile navigation drawer
 * - 2-level accordion for Services: Categories -> Individual Services
 * - Scrollable internally so all 15 services remain accessible
 * - Closes smoothly when a link is clicked
 */
export const MobileNavbar = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState("technology-ai");

  const closeOffCanvas = () => {
    const offCanvas = document.querySelector(".tdoffcanvas");
    const overlay = document.querySelector(".body-overlay");
    if (offCanvas) offCanvas.classList.remove("opened");
    if (overlay) overlay.classList.remove("apply");
    document.body.classList.remove("tdoffcanvas-opened");
  };

  const toggleCategory = (slug) => {
    setOpenCategory((prev) => (prev === slug ? null : slug));
  };

  return (
    <>
      <div className="tdoffcanvas-area">
        <div className="tdoffcanvas">
          {/* Close button */}
          <div className="tdoffcanvas__close-btn">
            <button className="close-btn" onClick={closeOffCanvas} aria-label="Close navigation menu">
              <i className="fal fa-times"></i>
            </button>
          </div>

          {/* Logo */}
          <div className="tdoffcanvas__logo mb-25">
            <Logo light={false} />
          </div>

          {/* Mobile Navigation List with internal scrolling */}
          <div className="siara-mobile-menu-wrap mb-30">
            <ul className="siara-mobile-nav-list">
              <li className="siara-mobile-nav-item">
                <Link to="/" className="siara-mobile-nav-link" onClick={closeOffCanvas}>
                  Home
                </Link>
              </li>

              <li className="siara-mobile-nav-item">
                <Link to="/about" className="siara-mobile-nav-link" onClick={closeOffCanvas}>
                  About
                </Link>
              </li>

              {/* Services Accordion Item */}
              <li className="siara-mobile-nav-item">
                <div className="d-flex align-items-center justify-content-between">
                  <Link to="/services" className="siara-mobile-nav-link" onClick={closeOffCanvas}>
                    Services (15)
                  </Link>
                  <button
                    type="button"
                    className={`siara-mobile-accordion-toggle ${isServicesOpen ? "open" : ""}`}
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    aria-label="Toggle services list"
                  >
                    <i className="fal fa-angle-right"></i>
                  </button>
                </div>

                {isServicesOpen && (
                  <div className="siara-mobile-subnav">
                    {serviceCategories.map((category) => (
                      <div key={category.slug} className="siara-mobile-cat-block">
                        <div
                          className="d-flex align-items-center justify-content-between py-1 cursor-pointer"
                          onClick={() => toggleCategory(category.slug)}
                          style={{ cursor: "pointer" }}
                        >
                          <span className="siara-mobile-cat-title">
                            <i className={`${category.categoryIcon} me-2`}></i>
                            {category.title} ({category.services.length})
                          </span>
                          <i
                            className={`fal fa-angle-${openCategory === category.slug ? "down" : "right"} text-muted`}
                            style={{ fontSize: "12px" }}
                          ></i>
                        </div>

                        {openCategory === category.slug && (
                          <div className="ps-2 pt-1 pb-2">
                            {category.services.map((service) => (
                              <Link
                                key={service.slug}
                                to={`/services/${category.slug}#${service.slug}`}
                                className="siara-mobile-service-item"
                                onClick={closeOffCanvas}
                              >
                                <i className={service.icon}></i>
                                <span>{service.name}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </li>

              <li className="siara-mobile-nav-item">
                <Link to="/portfolio" className="siara-mobile-nav-link" onClick={closeOffCanvas}>
                  Portfolio
                </Link>
              </li>

              <li className="siara-mobile-nav-item">
                <Link to="/contact" className="siara-mobile-nav-link" onClick={closeOffCanvas}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Action CTA Button */}
          <div className="mb-30">
            <Link
              to="/contact"
              className="td-btn td-btn-7 w-100 text-center py-2.5"
              onClick={closeOffCanvas}
            >
              Let’s Talk
            </Link>
          </div>

          {/* Contact Details */}
          <div className="tdoffcanvas__contact-info mb-25">
            <div className="tdoffcanvas__contact-title mb-15">
              <h5 style={{ fontSize: "15px" }}>Get In Touch</h5>
            </div>
            <ul className="list-unstyled mb-0" style={{ fontSize: "13px" }}>
              <li className="mb-2">
                <a href={`mailto:${contactConfig.email}`} className="text-muted text-decoration-none">
                  <i className="fa-regular fa-envelope me-2"></i> {contactConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${contactConfig.phone.raw}`} className="text-muted text-decoration-none">
                  <i className="fa-regular fa-phone me-2"></i> {contactConfig.phone.display}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Channels */}
          <div className="tdoffcanvas__social">
            <div className="social-icon">
              {contactConfig.socialLinks.map((social) => (
                <a key={social.name} href={social.href} aria-label={social.name}>
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="body-overlay" onClick={closeOffCanvas}></div>
    </>
  );
};

export default MobileNavbar;
