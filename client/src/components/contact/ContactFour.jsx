import React from "react";
import bgImage from "../../assets/img/contact/contact4/primary-hub.webp";
import bg2Image from "../../assets/img/contact/contact4/digital-operations.webp";
import { contactConfig } from "../../data/contact";
import { Icon } from "../common/Icon";
import { ContactForm } from "./ContactForm";

export const ContactFour = () => {
  const branchImages = [bgImage, bg2Image];

  return (
    <section
      id="contact-inquiry-section"
      className="siara-contact-page-section pt-70 pb-90"
    >
      <div className="container">
        <div className="row g-5 align-items-stretch">
          {/* Left Column: Direct Channels & Office Hubs */}
          <div className="col-xl-6 col-lg-6 d-flex flex-column">
            <div className="mb-30">
              <span className="siara-about-eyebrow-pill">Direct Channels</span>
              <h2 className="siara-about-headline mt-2 mb-10">
                Connect With Our{" "}
                <span className="siara-about-headline-accent">Teams</span>
              </h2>
              <p className="siara-port-subtitle mb-0">
                Reach out directly or share your project scope using the inquiry
                form.
              </p>
            </div>

            <div className="siara-contact-branch-list">
              {contactConfig.placeholderBranches.map((branch, index) => (
                <article key={branch.id} className="siara-contact-branch-card">
                  <div className="siara-contact-branch-thumb">
                    <img
                      src={branchImages[index % branchImages.length]}
                      alt={branch.city}
                      loading="lazy"
                    />
                    <span className="siara-contact-branch-badge">
                      {branch.badge}
                    </span>
                  </div>

                  <div className="siara-contact-branch-body">
                    <h3 className="siara-contact-branch-title">
                      {branch.city}
                    </h3>

                    <ul className="siara-contact-branch-meta">
                      <li>
                        <Icon name="envelope" aria-hidden="true" />
                        <a href={`mailto:${branch.email}`}>{branch.email}</a>
                      </li>
                      <li>
                        <Icon name="phone" aria-hidden="true" />
                        <a href={`tel:${branch.phoneRaw}`}>{branch.phone}</a>
                      </li>
                      <li>
                        <Icon name="location-dot" aria-hidden="true" />
                        <span>{branch.address}</span>
                      </li>
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="siara-contact-hours-bar mt-20 mb-20">
              <div className="siara-contact-hours-item">
                <Icon name="clock" aria-hidden="true" />
                <span>
                  <strong>Working Hours:</strong> {contactConfig.workingDays} ·{" "}
                  {contactConfig.workingHours}
                </span>
              </div>
            </div>

            <div className="siara-contact-next-card mt-20 mt-lg-auto">
              <span className="siara-cat-cross-eyebrow mb-10">
                What Happens Next
              </span>
              <div className="siara-contact-steps">
                <div className="siara-contact-step">
                  <span className="siara-contact-step-num">01</span>
                  <div>
                    <strong>Scope Review</strong>
                    <p>We review your technical, growth, or creative brief.</p>
                  </div>
                </div>
                <div className="siara-contact-step">
                  <span className="siara-contact-step-num">02</span>
                  <div>
                    <strong>Division Alignment</strong>
                    <p>Matched directly with the relevant Siarasystems lead.</p>
                  </div>
                </div>
                <div className="siara-contact-step">
                  <span className="siara-contact-step-num">03</span>
                  <div>
                    <strong>Clear Proposal</strong>
                    <p>Receive timeline, architecture, and delivery milestones.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Get a Free Quote Form */}
          <div className="col-xl-6 col-lg-6 d-flex flex-column">
            <div className="siara-contact-form-card siara-contact-form-card-accent h-100 d-flex flex-column">
              <div className="mb-25">
                <span className="siara-about-eyebrow-pill">Project Inquiry</span>
                <h2 className="siara-contact-form-title mt-2 mb-8">
                  Get a Free Quote
                </h2>
                <p className="siara-contact-form-sub mb-0">
                  Tell us about your technical goals, growth targets, creative
                  production, or advisory needs.
                </p>
              </div>

              <ContactForm variant="contact" source="contact_page" />

              <div className="siara-contact-page-footer mt-auto pt-20">
                <div className="siara-contact-form-footer-row">
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="siara-contact-form-footer-link"
                  >
                    <Icon name="envelope" aria-hidden="true" />
                    <span>{contactConfig.email}</span>
                  </a>
                  <a
                    href={`tel:${contactConfig.phone.raw}`}
                    className="siara-contact-form-footer-link"
                  >
                    <Icon name="phone" aria-hidden="true" />
                    <span>{contactConfig.phone.display}</span>
                  </a>
                </div>
                <div className="siara-contact-form-footer-note">
                  <Icon name="shield-check" aria-hidden="true" />
                  <span>
                    All 4 Siarasystems divisions covered · Demo preview mode
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
