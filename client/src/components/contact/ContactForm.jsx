import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  serviceCatalog,
  divisionNames,
  CUSTOM_SERVICE,
} from "../../../../shared/serviceCatalog";
import { serviceCategories } from "../../data/services";
import { Icon } from "../common/Icon";
import { submitContact } from "../../api/contactService";

const DEFAULT_DIVISION = divisionNames[0] || "Technology & AI";

const createInitialFormData = () => ({
  name: "",
  email: "",
  phone: "",
  division: DEFAULT_DIVISION,
  service: "",
  customService: "",
  message: "",
  website: "",
});

/**
 * Shared inquiry form supporting "home" and "contact" layout variants.
 */
export const ContactForm = ({ variant = "home", source }) => {
  const isHome = variant === "home";
  const resolvedSource = source || (isHome ? "home_page" : "contact_page");
  const idPrefix = isHome ? "home-contact" : "contact";
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState(createInitialFormData);
  const [formStatus, setFormStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const divSlug = searchParams.get("division");
    if (!divSlug) return;
    const matchedCat = serviceCategories.find((c) => c.slug === divSlug);
    if (!matchedCat) return;

    const svcSlug = searchParams.get("service");
    const matchedSvc = svcSlug
      ? matchedCat.services.find((s) => s.slug === svcSlug)
      : null;

    setFormData((prev) => ({
      ...prev,
      division: matchedCat.title,
      service: matchedSvc ? matchedSvc.name : "",
      customService: "",
    }));
  }, [searchParams]);

  const activeServices = serviceCatalog[formData.division] || [];

  const clearError = () => {
    if (formStatus === "error") {
      setFormStatus("idle");
      setErrorMessage("");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "division" ? { service: "", customService: "" } : {}),
    }));
    clearError();
  };

  const handleDivisionSelect = (divisionTitle) => {
    setFormData((prev) => ({
      ...prev,
      division: divisionTitle,
      service: "",
      customService: "",
    }));
    clearError();
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      return isHome ? "Please enter your name." : "Please provide your name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      return isHome
        ? "Please enter a valid email address."
        : "Please provide a valid email address.";
    }

    const phoneRegex = /^[+]?[\d\s()-]{7,30}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone.trim())) {
      return isHome
        ? "Please enter a valid phone number."
        : "Please provide a valid phone number.";
    }

    if (!formData.service) {
      return "Please select a service or choose Custom Service.";
    }

    if (formData.service === CUSTOM_SERVICE && !formData.customService.trim()) {
      return "Please enter your custom service requirement.";
    }

    if (isHome) {
      if (!formData.message.trim() || formData.message.trim().length < 10) {
        return "Please enter a message with at least 10 characters.";
      }
    } else if (!formData.message.trim()) {
      return "Please enter a brief message describing your requirements.";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setFormStatus("error");
      setErrorMessage(validationError);
      return;
    }

    setFormStatus("submitting");
    setErrorMessage("");

    try {
      const data = await submitContact({
        source: resolvedSource,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        division: formData.division,
        service: formData.service,
        customService: formData.customService,
        message: formData.message,
        website: formData.website,
      });

      setFormStatus("success");
      setSuccessMessage(
        data?.message || "Your inquiry has been submitted successfully."
      );
      setFormData(createInitialFormData());
    } catch (err) {
      setFormStatus("error");
      setErrorMessage(
        err.response?.data?.message ||
          "Unable to submit your inquiry. Please try again."
      );
    }
  };

  const renderHoneypot = () => (
    <input
      type="text"
      name="website"
      value={formData.website || ""}
      onChange={handleChange}
      tabIndex="-1"
      autoComplete="off"
      aria-hidden="true"
      className="absolute -left-[9999px]"
      style={{ position: "absolute", left: "-9999px" }}
    />
  );

  const renderServiceOptions = () => (
    <>
      <option value="">Choose a service...</option>
      {activeServices.map((srvName) => (
        <option key={srvName} value={srvName}>
          {srvName}
        </option>
      ))}
    </>
  );

  const renderErrorAlert = (spacingClass) =>
    formStatus === "error" ? (
      <div className={`siara-contact-error ${spacingClass}`} role="alert">
        <Icon name="circle-exclamation" className="me-2" />
        {errorMessage}
      </div>
    ) : null;

  if (isHome) {
    return (
      <>
        <div className="siara-contact-form-header mb-25">
          <h3 className="siara-contact-form-title">Start Your Project</h3>
          <p className="siara-contact-form-subtitle">
            Select a division and tell us what you&apos;re looking to build.
          </p>
        </div>

        {/* Division Interest Pills */}
        <div
          className="siara-contact-division-pills mb-25"
          role="group"
          aria-label="Service division"
        >
          {divisionNames.map((divisionTitle) => {
            const isActive = formData.division === divisionTitle;
            return (
              <button
                key={divisionTitle}
                type="button"
                aria-pressed={isActive}
                className={`siara-contact-div-pill ${
                  isActive ? "is-active" : ""
                }`}
                onClick={() => handleDivisionSelect(divisionTitle)}
              >
                {divisionTitle}
              </button>
            );
          })}
        </div>

        {formStatus === "success" ? (
          <div className="siara-contact-success" role="status">
            <div className="siara-contact-success-left">
              <Icon name="circle-check" />
              <span>{successMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setFormStatus("idle")}
              className="siara-contact-reset-btn"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="siara-contact-form">
            {renderHoneypot()}
            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor={`${idPrefix}-name`} className="siara-contact-label">
                  Your Name
                </label>
                <input
                  id={`${idPrefix}-name`}
                  type="text"
                  name="name"
                  className="siara-contact-input"
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor={`${idPrefix}-email`} className="siara-contact-label">
                  Business Email
                </label>
                <input
                  id={`${idPrefix}-email`}
                  type="email"
                  name="email"
                  className="siara-contact-input"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor={`${idPrefix}-phone`} className="siara-contact-label">
                  Phone Number
                </label>
                <input
                  id={`${idPrefix}-phone`}
                  type="tel"
                  name="phone"
                  className="siara-contact-input"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label htmlFor={`${idPrefix}-service`} className="siara-contact-label">
                  Select Service ({formData.division})
                </label>
                <select
                  id={`${idPrefix}-service`}
                  name="service"
                  className="siara-contact-input"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  {renderServiceOptions()}
                </select>
              </div>

              {formData.service === CUSTOM_SERVICE && (
                <div className="col-12">
                  <label
                    htmlFor={`${idPrefix}-custom-service`}
                    className="siara-contact-label"
                  >
                    Custom Service Requirement *
                  </label>
                  <input
                    id={`${idPrefix}-custom-service`}
                    type="text"
                    name="customService"
                    className="siara-contact-input"
                    placeholder="Describe the custom service you need..."
                    value={formData.customService}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="col-12">
                <label htmlFor={`${idPrefix}-message`} className="siara-contact-label">
                  Project Scope ({formData.division})
                </label>
                <textarea
                  id={`${idPrefix}-message`}
                  name="message"
                  rows="4"
                  className="siara-contact-textarea"
                  placeholder="Briefly describe your goals, timeline, or questions..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>

            {renderErrorAlert("mt-15")}

            <div className="siara-contact-form-footer mt-25">
              <button
                type="submit"
                className="siara-contact-submit-btn"
                disabled={formStatus === "submitting"}
              >
                <span>{formStatus === "submitting" ? "Sending..." : "Send Inquiry"}</span>
                <Icon name="arrow-right" />
              </button>
              <span className="siara-contact-privacy-note">
                Protected &amp; confidential · No obligation
              </span>
            </div>
          </form>
        )}
      </>
    );
  }

  return (
    <>
      {formStatus === "success" ? (
        <div className="siara-contact-success" role="alert">
          <div className="siara-contact-success-icon">
            <Icon name="circle-check" />
          </div>
          <div>
            <h4 className="siara-contact-success-title">Inquiry Submitted</h4>
            <p className="siara-contact-success-text mb-15">{successMessage}</p>
            <button
              type="button"
              onClick={() => setFormStatus("idle")}
              className="siara-contact-reset-btn"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form id="contact-form" onSubmit={handleSubmit} noValidate>
          {renderHoneypot()}
          {renderErrorAlert("mb-15")}

          <div className="siara-cat-inquiry-fields">
            <div className="row g-3">
              <div className="col-sm-6">
                <label htmlFor={`${idPrefix}-name`} className="siara-contact-label">
                  Full Name *
                </label>
                <input
                  id={`${idPrefix}-name`}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="siara-contact-input"
                  required
                />
              </div>

              <div className="col-sm-6">
                <label htmlFor={`${idPrefix}-email`} className="siara-contact-label">
                  Email Address *
                </label>
                <input
                  id={`${idPrefix}-email`}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="siara-contact-input"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor={`${idPrefix}-phone`} className="siara-contact-label">
                Phone Number *
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="siara-contact-input"
                required
              />
            </div>

            <div>
              <label htmlFor={`${idPrefix}-division`} className="siara-contact-label">
                Service Division
              </label>
              <select
                id={`${idPrefix}-division`}
                name="division"
                value={formData.division}
                onChange={handleChange}
                className="siara-contact-input"
              >
                {divisionNames.map((divisionTitle) => (
                  <option key={divisionTitle} value={divisionTitle}>
                    {divisionTitle} Division
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${idPrefix}-service`} className="siara-contact-label">
                Select Service *
              </label>
              <select
                id={`${idPrefix}-service`}
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="siara-contact-input"
                required
              >
                {renderServiceOptions()}
              </select>
            </div>

            {formData.service === CUSTOM_SERVICE && (
              <div>
                <label
                  htmlFor={`${idPrefix}-custom-service`}
                  className="siara-contact-label"
                >
                  Custom Service Requirement *
                </label>
                <input
                  id={`${idPrefix}-custom-service`}
                  type="text"
                  name="customService"
                  value={formData.customService}
                  onChange={handleChange}
                  placeholder="Describe the custom service you need..."
                  className="siara-contact-input"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor={`${idPrefix}-message`} className="siara-contact-label">
                Project Parameters &amp; Requirements *
              </label>
              <textarea
                id={`${idPrefix}-message`}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your goals, timeline, and key deliverables..."
                rows="5"
                className="siara-contact-textarea"
                required
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            disabled={formStatus === "submitting"}
            className="siara-contact-submit-btn w-100 justify-content-center"
          >
            <span>
              {formStatus === "submitting"
                ? "Submitting..."
                : "Submit Free Quote Request"}
            </span>
            <Icon name="arrow-right" aria-hidden="true" />
          </button>
        </form>
      )}
    </>
  );
};

export default ContactForm;
