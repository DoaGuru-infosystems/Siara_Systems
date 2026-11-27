import React, { useState } from "react";
import branchThumb1 from "../../assets/img/contact/contact4/bg.png";
import branchThumb2 from "../../assets/img/contact/contact4/bg2.png";
import { contactConfig } from "../../data/contact";
import { FORM_DEMO_NOTICE } from "../../data/forms";

// Images mapped for placeholder branch cards
const branchThumbnails = [branchThumb1, branchThumb2];

export const ContactThree = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus === "error") {
      setFormStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Front-end validation
    if (!formData.name.trim()) {
      setFormStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setFormStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setFormStatus("error");
      setErrorMessage("Please enter a message with at least 10 characters.");
      return;
    }

    setFormStatus("submitting");

    /**
     * TODO [Backend Integration]:
     * Connect this handler to your CRM, Contact Form API, or email endpoint
     * Example:
     *   await fetch('/api/quote-request', {
     *     method: 'POST',
     *     headers: { 'Content-Type': 'application/json' },
     *     body: JSON.stringify(formData)
     *   });
     */
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 400);
  };

  return (
    <div className="td-contact-area pt-70 pb-110">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="td-contact-4-transparent ml-85">
              <h2 className="td-contact-4-transparent-title">Locations</h2>
            </div>
          </div>
          <div className="col-12">
            <div className="row">
              {/* Branch Cards from contactConfig */}
              <div className="col-xl-6 col-lg-7">
                <div className="row">
                  {contactConfig.placeholderBranches.map((branch, index) => {
                    const thumb =
                      branchThumbnails[index % branchThumbnails.length];
                    return (
                      <div key={branch.id} className="col-12 mb-40">
                        <div className="row align-items-center">
                          <div className="col-xl-7 col-lg-6 col-md-6 col-sm-5">
                            <div className="td-contact-4-thumb">
                              <img
                                className="w-100"
                                src={thumb}
                                alt={branch.city}
                              />
                            </div>
                          </div>
                          <div className="col-xl-5 col-lg-6 col-md-6 col-sm-7">
                            <div className="td-contact-4-content">
                              <div className="d-flex align-items-center gap-2 mb-20">
                                <h3 className="td-contact-4-title mb-0">
                                  {branch.city}
                                </h3>
                                <span
                                  className="badge"
                                  style={{
                                    fontSize: "0.75rem",
                                    padding: "3px 8px",
                                    backgroundColor: "rgba(100, 116, 139, 0.2)",
                                    color: "#94a3b8",
                                    borderRadius: "4px",
                                    fontWeight: 500,
                                  }}
                                >
                                  [{branch.badge}]
                                </span>
                              </div>
                              <ul>
                                <li>
                                  <a
                                    className="td-contact-4-email"
                                    href={`mailto:${branch.email}`}
                                  >
                                    {branch.email}
                                  </a>
                                </li>
                                <li className="mb-10">
                                  <a
                                    className="td-contact-4-phone"
                                    href={`tel:${branch.phoneRaw}`}
                                  >
                                    {branch.phone}
                                  </a>
                                </li>
                                <li>
                                  <a
                                    className="td-contact-4-addres"
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    {branch.address}
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Get a Free Quote Form */}
              <div className="col-xl-6 col-lg-5">
                <div className="td-contact-4-form ml-100">
                  <div className="td-chose-title-wrap mb-40">
                    <span className="td-section-title-pre mb-10">Inquiry</span>
                    <h2 className="td-section-title">Get a free quote.</h2>
                  </div>
                  <div className="td-contact-form-wrap-2">
                    <div className="td-contact-form">
                      {formStatus === "success" ? (
                        <div
                          className="alert alert-info p-3 rounded"
                          style={{
                            backgroundColor: "rgba(14, 165, 233, 0.12)",
                            color: "#0369a1",
                            border: "1px solid rgba(14, 165, 233, 0.3)",
                          }}
                        >
                          <h5 className="mb-2" style={{ color: "#0369a1" }}>
                            Preview Submission
                          </h5>
                          <p className="mb-3" style={{ fontSize: "0.95rem" }}>
                            {FORM_DEMO_NOTICE}
                          </p>
                          <button
                            type="button"
                            onClick={() => setFormStatus("idle")}
                            className="btn btn-sm btn-outline-primary"
                          >
                            Reset form
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} noValidate>
                          {formStatus === "error" && (
                            <div
                              className="alert alert-danger py-2 px-3 mb-3"
                              style={{
                                fontSize: "0.85rem",
                                backgroundColor: "rgba(239, 68, 68, 0.12)",
                                color: "#ef4444",
                                border: "1px solid rgba(239, 68, 68, 0.3)",
                              }}
                            >
                              {errorMessage}
                            </div>
                          )}
                          <input
                            className="mb-10"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            aria-label="Your name"
                          />
                          <input
                            className="mb-10"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Your email"
                            aria-label="Your email"
                          />
                          <textarea
                            className="mb-30"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your project..."
                            aria-label="Project details"
                          ></textarea>
                          <button
                            type="submit"
                            disabled={formStatus === "submitting"}
                          >
                            {formStatus === "submitting"
                              ? "Sending..."
                              : "Send Message"}
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactThree;
