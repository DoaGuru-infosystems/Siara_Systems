import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import branchThumb1 from "../../assets/img/about/about4/bg.webp";
import branchThumb2 from "../../assets/img/about/about4/bg2.webp";
import { contactConfig } from "../../data/contact";
import { Icon } from "../common/Icon";
import { ContactForm } from "./ContactForm";

const branchThumbnails = [branchThumb1, branchThumb2];

export const ContactThree = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="siara-contact-section pt-130 pb-130" id="contact">
      <div className="container">
        {/* Header Row */}
        <div className="row justify-content-between align-items-end mb-55 g-4">
          <div className="col-lg-7">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                INQUIRY &amp; LOCATIONS
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Get a Free{" "}
              <span className="siara-about-headline-accent">Quote</span>.
            </h2>
          </div>

          <div className="col-lg-5">
            <p className="siara-contact-lead mb-0">
              Share your project scope or questions below. Our engineering, marketing, creative, and consulting leads will respond with a clear next step.
            </p>
          </div>
        </div>

        {/* 2-Column Layout: Left Branch/Contact Cards + Right Inquiry Form */}
        <div className="row g-4 g-lg-5 align-items-stretch">
          {/* Left Column: Sample Hub Cards */}
          <div className="col-lg-5 d-flex flex-column gap-4">
            {contactConfig.placeholderBranches.map((branch, index) => {
              const thumb = branchThumbnails[index % branchThumbnails.length];
              return (
                <motion.div
                  key={branch.id}
                  className="siara-contact-hub-card"
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="siara-contact-hub-thumb">
                    <img src={thumb} alt={branch.city} loading="lazy" />
                  </div>

                  <div className="siara-contact-hub-body">
                    <div className="siara-contact-hub-top">
                      <h3 className="siara-contact-hub-city">{branch.city}</h3>
                      <span className="siara-contact-sample-pill">{branch.badge}</span>
                    </div>

                    <ul className="siara-contact-hub-list">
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
                </motion.div>
              );
            })}

            {/* Working Hours Strip */}
            <div className="siara-contact-hours-card">
              <div className="siara-contact-hours-icon" aria-hidden="true">
                <Icon name="clock" />
              </div>
              <div>
                <div className="siara-contact-hours-label">Business Hours</div>
                <div className="siara-contact-hours-value">
                  {contactConfig.workingDays} · {contactConfig.workingHours}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form Card */}
          <div className="col-lg-7 d-flex">
            <motion.div
              className="siara-contact-form-card w-100"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <ContactForm variant="home" source="home_page" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactThree;
