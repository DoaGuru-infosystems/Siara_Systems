import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../common/Logo";
import { contactConfig } from "../../data/contact";
import { serviceCategories } from "../../data/services";
import { FORM_DEMO_NOTICE } from "../../data/forms";

/**
 * FooterFour Component (Siarasystems Branding):
 * - Wordmark logo & brand tagline
 * - Dynamic Service category links
 * - Main navigation links
 * - Contact information from contactConfig
 * - Newsletter subscription form with front-end validation
 * - Copyright statement
 */
export const FooterFour = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
      // NOTE: Connect newsletter backend API endpoint here
    }
  };

  return (
    <footer>
      <div className="td-footer-area td-black-bg-2 pt-100">
        <div className="td-footer-3-top pb-60">
          <div className="container">
            <div className="row">
              {/* Brand Col */}
              <div className="col-lg-4 col-md-6 col-sm-12 mb-40">
                <div className="td-footer-3-logo mb-30">
                  <Logo light={true} className="mb-20 d-block" />
                  <p className="td-footer-4-para" style={{ fontSize: "14px", lineHeight: "1.7", color: "rgba(255,255,255,0.7)" }}>
                    <strong>We Build. We Grow. We Transform.</strong>
                    <br />
                    From powerful software solutions to creative media that stands out, we help businesses turn ambitious ideas into meaningful digital growth.
                  </p>
                </div>
              </div>

              {/* Quick Links Col */}
              <div className="col-lg-2 col-md-6 col-sm-6 mb-40">
                <div className="td-footer-3-widget td-footer-4-widget mb-30">
                  <h2 className="td-footer-3-widget-title mb-25" style={{ fontSize: "18px" }}>Company</h2>
                  <ul className="list-unstyled mb-0">
                    <li className="mb-2"><Link to="/">Home</Link></li>
                    <li className="mb-2"><Link to="/about">About Us</Link></li>
                    <li className="mb-2"><Link to="/services">Services</Link></li>
                    <li className="mb-2"><Link to="/portfolio">Portfolio</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                  </ul>
                </div>
              </div>

              {/* Services Col */}
              <div className="col-lg-3 col-md-6 col-sm-6 mb-40">
                <div className="td-footer-4-widget mb-30">
                  <h2 className="td-footer-3-widget-title mb-25" style={{ fontSize: "18px" }}>Services</h2>
                  <ul className="list-unstyled mb-0">
                    {serviceCategories.map((cat) => (
                      <li key={cat.slug} className="mb-2">
                        <Link to={`/services/${cat.slug}`}>
                          {cat.title} ({cat.services.length})
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link to="/services" className="text-white-50">
                        View All 15 Services →
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Newsletter & Contact Col */}
              <div className="col-lg-3 col-md-6 col-sm-12 mb-40">
                <div className="td-footer-3-widget td-footer-4-widget mb-30">
                  <h2 className="td-footer-3-widget-title mb-25" style={{ fontSize: "18px" }}>Get In Touch</h2>
                  <div className="td-footer-4-link mb-25">
                    <p className="text-white-50 mb-2" style={{ fontSize: "13px" }}>
                      <i className="fa-sharp fa-regular fa-location-dot me-2 text-white"></i>
                      {contactConfig.address}
                    </p>
                    <p className="mb-2">
                      <a href={`mailto:${contactConfig.email}`} className="text-white-50" style={{ fontSize: "13px" }}>
                        <i className="fa-regular fa-envelope me-2 text-white"></i>
                        {contactConfig.email}
                      </a>
                    </p>
                    <p className="mb-0">
                      <a href={`tel:${contactConfig.phone.raw}`} className="text-white-50" style={{ fontSize: "13px" }}>
                        <i className="fa-regular fa-phone me-2 text-white"></i>
                        {contactConfig.phone.display}
                      </a>
                    </p>
                  </div>

                  {/* Newsletter */}
                  <div className="td-footer-4-form mb-20">
                    {subscribed ? (
                      <div className="alert alert-info py-2 px-3 mb-0" style={{ fontSize: "12px", backgroundColor: "rgba(14, 165, 233, 0.15)", color: "#ffffff", border: "1px solid rgba(14, 165, 233, 0.4)" }} role="status">
                        {FORM_DEMO_NOTICE}
                      </div>
                    ) : (
                      <form onSubmit={handleSubscribe}>
                        <div className="td-footer-4-form-input p-relative mb-10">
                          <input
                            type="email"
                            placeholder="Business email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-label="Business email"
                            required
                          />
                          <button className="td-footer-4-form-button" type="submit" aria-label="Subscribe to newsletter">
                            <i className="fa-light fa-arrow-right"></i>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Social Channels */}
                  <div className="td-footer-4-social td-footer-3-bottom-social">
                    <ul className="d-flex align-items-center gap-2 list-unstyled mb-0">
                      {contactConfig.socialLinks.map((social) => (
                        <li key={social.name}>
                          <a href={social.href} aria-label={social.name}>
                            <i className={social.icon}></i>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="td-footer-bottom">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-12">
                <div className="td-footer-3-bottom-border td-footer-4-bottom-spacing py-3 border-top border-secondary border-opacity-25">
                  <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start">
                      <div className="td-footer-3-bottom-copyright">
                        <p className="mb-0 text-white-50" style={{ fontSize: "13px" }}>
                          © {new Date().getFullYear()} <Link to="/" className="text-white">Siarasystems</Link>. All rights reserved.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
                      <span className="text-white-50" style={{ fontSize: "12px" }}>
                        We Build. We Grow. We Transform.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterFour;
