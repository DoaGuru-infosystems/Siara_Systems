import React, { useState } from "react";
import bgImage from "../../assets/img/contact/contact4/bg.png";
import bg2Image from "../../assets/img/contact/contact4/bg2.png";
import { contactConfig } from "../../data/contact";
import { FORM_DEMO_NOTICE } from "../../data/forms";

export const ContactFour = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "Technology & AI",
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
      setErrorMessage("Please provide your name.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setFormStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }
    if (!formData.message.trim()) {
      setFormStatus("error");
      setErrorMessage("Please enter a brief message describing your requirements.");
      return;
    }

    setFormStatus("submitting");

    /**
     * BACKEND INTEGRATION NOTE:
     * Connect your backend endpoint here (e.g. fetch('/api/quote', { method: 'POST', body: JSON.stringify(formData) })).
     * Currently running client-side simulated submission for preview.
     */
    setTimeout(() => {
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        category: "Technology & AI",
        message: "",
      });
    }, 800);
  };

  const branchImages = [bgImage, bg2Image];

  return (
    <div className="td-contact-area pt-140 pb-105">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="row">
              {/* Left Column: Office Cards */}
              <div className="col-xl-6 col-lg-7">
                <div className="row">
                  {contactConfig.placeholderBranches.map((branch, index) => (
                    <div key={branch.id} className="col-12 mb-40">
                      <div className="row align-items-center">
                        <div className="col-xl-7 col-lg-6 col-md-6 col-sm-5">
                          <div className="td-contact-4-thumb p-relative">
                            <img
                              className="w-100 rounded-3"
                              src={branchImages[index % branchImages.length]}
                              alt={branch.city}
                            />
                            <span
                              className="badge position-absolute top-0 start-0 m-3 px-2 py-1"
                              style={{
                                backgroundColor: "#20282d",
                                color: "#ffffff",
                                fontSize: "0.75rem",
                              }}
                            >
                              [{branch.badge}]
                            </span>
                          </div>
                        </div>

                        <div className="col-xl-5 col-lg-6 col-md-6 col-sm-7">
                          <div className="td-contact-4-content">
                            <h3 className="td-contact-4-title mb-20">
                              {branch.city}
                            </h3>
                            <ul>
                              <li className="mb-10">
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
                                <span className="td-contact-4-addres d-block text-muted">
                                  {branch.address}
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: "Get a free quote" Form */}
              <div className="col-xl-6 col-lg-5">
                <div className="td-contact-4-form ml-lg-60">
                  <div className="td-chose-title-wrap mb-40">
                    <span className="td-section-title-pre mb-10">Inquiry</span>
                    <h2 className="td-section-title">Get a free quote.</h2>
                    <p className="text-muted mt-15">
                      Tell us about your technical goals or creative production requirements.
                    </p>
                  </div>

                  <div className="td-contact-form-wrap-2">
                    <div className="td-contact-form">
                      {formStatus === "success" ? (
                        <div
                          className="alert alert-info p-4 rounded-3 text-center"
                          role="alert"
                          style={{
                            backgroundColor: "rgba(14, 165, 233, 0.12)",
                            color: "#0369a1",
                            border: "1px solid rgba(14, 165, 233, 0.3)",
                          }}
                        >
                          <i
                            className="fa-light fa-info fa-2x mb-2 d-block"
                            style={{ color: "#0284c7" }}
                          ></i>
                          <h5 className="alert-heading fw-bold mb-1" style={{ color: "#0369a1" }}>
                            Preview Submission
                          </h5>
                          <p className="mb-0 text-muted" style={{ fontSize: "0.9rem" }}>
                            {FORM_DEMO_NOTICE}
                          </p>
                          <button
                            type="button"
                            onClick={() => setFormStatus("idle")}
                            className="btn btn-sm btn-outline-primary mt-3"
                          >
                            Reset form
                          </button>
                        </div>
                      ) : (
                        <form id="contact-form" onSubmit={handleSubmit}>
                          {formStatus === "error" && (
                            <div className="alert alert-danger py-2 px-3 mb-15" style={{ fontSize: "0.85rem" }}>
                              {errorMessage}
                            </div>
                          )}

                          <input
                            className="mb-15"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name *"
                            aria-label="Your full name"
                            required
                          />
                          <input
                            className="mb-15"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Your email address *"
                            aria-label="Your email address"
                            required
                          />
                          <div className="mb-15">
                            <select
                              className="form-select"
                              name="category"
                              value={formData.category}
                              onChange={handleChange}
                              aria-label="Select service division"
                              style={{
                                height: "55px",
                                padding: "10px 20px",
                                borderColor: "#e2e8f0",
                                fontSize: "0.95rem",
                                color: "#475569",
                              }}
                            >
                              <option value="Technology & AI">Technology & AI Division</option>
                              <option value="Creative & Media">Creative & Media Division</option>
                              <option value="Both Divisions">Integrated Engagement (Both Divisions)</option>
                            </select>
                          </div>
                          <textarea
                            className="mb-25"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Project parameters & requirements *"
                            aria-label="Project parameters and requirements"
                            rows="4"
                            required
                          ></textarea>
                          <button
                            type="submit"
                            disabled={formStatus === "submitting"}
                            className="td-btn td-btn-7 w-100"
                          >
                            {formStatus === "submitting"
                              ? "Submitting..."
                              : "Submit Free Quote Request"}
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
