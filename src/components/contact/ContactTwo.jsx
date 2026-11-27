import React, { useState } from "react";
import userIcon from "../../assets/img/contact/user.png";
import envelopeIcon from "../../assets/img/contact/envelope-open.png";
import penIcon from "../../assets/img/contact/pen.png";
import { FORM_DEMO_NOTICE } from "../../data/forms";

export const ContactTwo = () => {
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
     * Connect this form handler to your CRM, Contact Form API, or email service
     * e.g. await fetch('/api/service-inquiry', { method: 'POST', body: JSON.stringify(formData) });
     */
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 400);
  };

  return (
    <div className="td-contact-3-area pt-120 pb-100">
      <div className="container">
        <div className="row align-items-end">
          <div className="col-lg-8 mb-40">
            <div className="td-contact-3-content mb-50">
              <span className="td-section-title-pre mb-10">Direct Inquiries</span>
              <h2 className="td-section-title mb-20">Start a Project Conversation</h2>
              <p style={{ color: "#64748b", fontSize: "1.05rem", lineHeight: "1.7" }}>
                Discuss your engineering roadmap, AI integration scope, or brand media
                production directly with our technical team.
              </p>
            </div>

            {formStatus === "success" ? (
              <div
                className="alert alert-info p-4 rounded-3"
                style={{
                  backgroundColor: "rgba(14, 165, 233, 0.12)",
                  border: "1px solid rgba(14, 165, 233, 0.3)",
                  color: "#0369a1",
                }}
              >
                <h5 style={{ color: "#0369a1", fontWeight: 700 }}>Preview Submission</h5>
                <p className="mb-3" style={{ color: "#0369a1" }}>
                  {FORM_DEMO_NOTICE}
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => setFormStatus("idle")}
                >
                  Reset form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {formStatus === "error" && (
                  <div
                    className="alert alert-danger py-2 px-3 mb-3 rounded-2"
                    style={{
                      fontSize: "0.875rem",
                      backgroundColor: "rgba(239, 68, 68, 0.1)",
                      color: "#ef4444",
                      border: "1px solid rgba(239, 68, 68, 0.3)",
                    }}
                  >
                    {errorMessage}
                  </div>
                )}
                <div className="td-contact-3-form-wrap">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="td-contact-form td-contact-3-input">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          aria-label="Your name"
                        />
                        <img src={userIcon} alt="user icon" />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="td-contact-form td-contact-3-input">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Your email"
                          aria-label="Your email"
                        />
                        <img src={envelopeIcon} alt="envelope icon" />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="td-contact-form td-contact-3-input">
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Describe your project scope or objectives..."
                          aria-label="Project details"
                        ></textarea>
                        <img className="envelope" src={penIcon} alt="pen icon" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="td-contact-3-btn mt-30">
                  <button
                    className="td-btn"
                    type="submit"
                    disabled={formStatus === "submitting"}
                    style={{ padding: "16px 36px" }}
                  >
                    {formStatus === "submitting" ? "Sending..." : "Submit Inquiry"}
                    <span className="td-arrow-angle ms-2">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 13 13"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 12L12 1M12 1H3M12 1V10"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="col-lg-4 mb-40">
            <div
              className="p-4 rounded-3 h-100"
              style={{
                backgroundColor: "#20282d",
                color: "#ffffff",
                border: "1px solid #334155",
              }}
            >
              <span
                style={{
                  fontSize: "0.8rem",
                  letterSpacing: "1px",
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Engagement Model
              </span>
              <h4 className="text-white mt-2 mb-20" style={{ fontSize: "1.3rem" }}>
                Disciplined Project Execution
              </h4>
              <ul className="list-unstyled mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.9" }}>
                <li className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-check text-success"></i> Direct scoping with senior engineers
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-check text-success"></i> Transparent milestone deliverables
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-check text-success"></i> Enterprise-grade security & NDA
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-check text-success"></i> Modern CI/CD and deployment standards
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactTwo;
