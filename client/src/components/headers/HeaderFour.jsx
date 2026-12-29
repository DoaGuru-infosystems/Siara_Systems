import React from "react";
import { useHeaderSticky } from "./useHeader";
import { Navbar } from "./Navbar";
import { Link } from "react-router-dom";
import { Logo } from "../common/Logo";
import { contactConfig } from "../../data/contact";
import { Icon } from "../common/Icon";

/**
 * HeaderFour Component (Siarasystems Branding):
 * - Wordmark logo: siarasystems (lowercase, bold + regular)
 * - Refined top bar: Working hours and placeholder contact email
 * - Clean navigation with 2-column, 15-service MegaMenu
 * - Action CTA: "Let's Talk" linking to /contact
 * - Mobile drawer trigger button
 */
export const HeaderFour = () => {
  useHeaderSticky();

  const openOffCanvas = () => {
    const offCanvas = document.querySelector(".tdoffcanvas");
    const overlay = document.querySelector(".body-overlay");
    if (offCanvas) offCanvas.classList.add("opened");
    if (overlay) overlay.classList.add("apply");
    document.body.classList.add("tdoffcanvas-opened");
  };

  return (
    <header className="siara-site-header">
      <div className="td-header-area">
        {/* Top Header Bar */}
        <div className="td-header-top td-black-bg-2 d-none d-md-block">
          <div className="container-fluid container-1750">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-6">
                <div className="td-header-top-left">
                  <div className="td-header-time td-header-4-time">
                    <span className="text-white-50" style={{ fontSize: "13px" }}>
                      <Icon name="clock" className="text-white me-2" />
                      {contactConfig.workingDays}: {contactConfig.workingHours}
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6">
                <div className="td-header-right d-flex align-items-center justify-content-end">
                  <div className="td-header-4-email">
                    <a href={`mailto:${contactConfig.email}`} className="text-white-50" style={{ fontSize: "13px" }}>
                      <Icon name="envelope-open" className="text-white me-2" />
                      {contactConfig.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Sticky Navigation Bar */}
        <div
          className="td-header-bottom td-black-bg td-header-sticky-black"
          id="header-sticky"
        >
          <div className="container-fluid container-1750">
            <div className="row">
              <div className="col-12">
                <div className="td-header-mobile-space">
                  <div className="row align-items-center">
                    {/* Brand Wordmark Logo */}
                    <div className="col-xl-3 col-lg-3 col-6">
                      <div className="td-header-logo d-flex align-items-center">
                        <Logo light={true} />
                      </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="col-xl-6 col-lg-6 d-none d-lg-block">
                      <div className="td-main-menu td-main-menu-2 td-main-menu-4 text-center">
                        <Navbar />
                      </div>
                    </div>

                    {/* Right Action Area */}
                    <div className="col-xl-3 col-lg-3 col-6">
                      <div className="td-header-right d-flex align-items-center justify-content-end">
                        <div className="td-header-right-2-btn d-none d-lg-block">
                          <Link
                            className="td-btn td-btn-7 td-left-right"
                            to="/contact"
                          >
                            Let’s Talk
                            <span className="td-arrow-angle ml-10">
                              <svg
                                className="td-arrow-svg-top-right"
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="10"
                                viewBox="0 0 10.00 10.00"
                              >
                                <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                                <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                              </svg>
                            </span>
                          </Link>
                        </div>

                        {/* Mobile Menu Hamburger Trigger */}
                        <div className="td-header-bar td-header-bar-white d-block d-lg-none text-right">
                          <button
                            type="button"
                            className="td-offcanvas-open-btn td-menu-bar"
                            aria-label="Open mobile navigation menu"
                            onClick={openOffCanvas}
                          >
                            <span></span>
                            <span></span>
                            <span></span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderFour;
