import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../common/Logo";
import { contactConfig } from "../../data/contact";
import { serviceCategories, totalServiceCount } from "../../data/services";
import { FORM_DEMO_NOTICE } from "../../data/forms";
import { Icon } from "../common/Icon";

export const FooterFour = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setErrorMsg("Please enter a valid business email.");
      return;
    }
    setErrorMsg("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="siara-footer">
      <div className="container">
        {/* Top Pre-Footer CTA Strip */}
        <div className="siara-footer-cta-strip">
          <div className="siara-footer-cta-copy">
            <span className="siara-footer-cta-eyebrow">WORK WITH SIARASYSTEMS</span>
            <h2 className="siara-footer-cta-title">
              Ready to build, grow, and transform your digital presence?
            </h2>
          </div>

          <div className="siara-footer-cta-actions">
            <Link to="/contact" className="siara-footer-btn-primary">
              <span>Start a Conversation</span>
              <Icon name="arrow-right" />
            </Link>
            <Link to="/services" className="siara-footer-btn-ghost">
              <span>All {totalServiceCount} Services</span>
            </Link>
          </div>
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="siara-footer-main">
          <div className="row g-4 g-lg-5">
            {/* Brand Column */}
            <div className="col-lg-4 col-md-6">
              <div className="siara-footer-brand">
                <Logo light={true} className="mb-20 d-inline-block" />
                <p className="siara-footer-tagline">
                  <strong>We Build. We Grow. We Transform.</strong>
                </p>
                <p className="siara-footer-desc">
                  From custom software and intelligent AI systems to performance marketing, creative media, and strategic consulting—built under one unified roof.
                </p>

                <div className="siara-footer-socials">
                  {contactConfig.socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={social.name}
                      className="siara-footer-social-btn"
                    >
                      {social.name === "Twitter" || social.icon.includes("x-twitter") ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      ) : (
                        <Icon name={social.icon} />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div className="col-lg-2 col-md-6 col-sm-6">
              <div className="siara-footer-widget">
                <h3 className="siara-footer-heading">Company</h3>
                <ul className="siara-footer-links">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/services">Services</Link></li>
                  <li><Link to="/portfolio">Portfolio</Link></li>
                  <li><Link to="/careers">Careers</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </div>
            </div>

            {/* Dynamic Services Divisions (All 4 Categories) */}
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="siara-footer-widget">
                <h3 className="siara-footer-heading">Divisions</h3>
                <ul className="siara-footer-links">
                  {serviceCategories.map((cat) => (
                    <li key={cat.slug}>
                      <Link to={`/services/${cat.slug}`}>
                        <span>{cat.title}</span>
                        <span className="siara-footer-count">{cat.services.length}</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/services" className="siara-footer-all-link">
                      <span>Explore All {totalServiceCount} Services</span>
                      <Icon name="arrow-right" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact & Newsletter */}
            <div className="col-lg-3 col-md-6">
              <div className="siara-footer-widget">
                <h3 className="siara-footer-heading">Get In Touch</h3>
                <ul className="siara-footer-contact-list">
                  <li>
                    <Icon name="location-dot" aria-hidden="true" />
                    <span>{contactConfig.address}</span>
                  </li>
                  <li>
                    <Icon name="envelope" aria-hidden="true" />
                    <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
                  </li>
                  <li>
                    <Icon name="phone" aria-hidden="true" />
                    <a href={`tel:${contactConfig.phone.raw}`}>{contactConfig.phone.display}</a>
                  </li>
                </ul>

                <div className="siara-footer-newsletter">
                  <div className="siara-footer-newsletter-label">Newsletter</div>
                  {subscribed ? (
                    <div className="siara-footer-success" role="status">
                      <span>{FORM_DEMO_NOTICE}</span>
                      <button
                        type="button"
                        onClick={() => setSubscribed(false)}
                        className="siara-footer-reset-btn"
                      >
                        Reset
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} noValidate>
                      <div className="siara-footer-input-wrap">
                        <input
                          type="email"
                          placeholder="Business email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorMsg) setErrorMsg("");
                          }}
                          aria-label="Business email"
                          required
                        />
                        <button type="submit" aria-label="Subscribe to newsletter">
                          <Icon name="arrow-right" />
                        </button>
                      </div>
                      {errorMsg && (
                        <div className="siara-footer-error" role="alert">
                          {errorMsg}
                        </div>
                      )}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="siara-footer-bottom">
          <p className="siara-footer-copyright mb-0">
            © {new Date().getFullYear()} <Link to="/">Siarasystems</Link>. All rights reserved.
          </p>
          <span className="siara-footer-bottom-tagline">
            We Build. We Grow. We Transform.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default FooterFour;
