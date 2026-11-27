import React, { useState } from "react";
import bgImage from "../../assets/img/subscribe/bg.png";
import thumbImage from "../../assets/img/subscribe/thumb.webp";
import shapeImage from "../../assets/img/subscribe/symbol.png";
import { FORM_DEMO_NOTICE } from "../../data/forms";

export const SubscribeOne = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    // Front-end email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Please enter a valid business email address.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    /*
     * BACKEND INTEGRATION:
     * Connect newsletter/lead endpoint here (e.g. POST /api/subscribe or CRM webhook).
     * Replace the mock timeout below with real API call:
     *
     * fetch('/api/subscribe', {
     *   method: 'POST',
     *   headers: { 'Content-Type': 'application/json' },
     *   body: JSON.stringify({ email: trimmed })
     * })
     */
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 400);
  };

  return (
    <div
      className="td-subscribe-area pt-140 pb-110 bg-position"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="container">
        <div className="row">
          <div
            className="col-lg-6 wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <div className="td-subscribe-4-thumb p-relative mb-30 mr-65">
              <img
                className="w-100 p-relative z-index-11"
                src={thumbImage}
                alt="Siarasystems technology and collaboration workspace"
                width="566"
                height="404"
                loading="lazy"
              />
              <img
                className="td-subscribe-shape"
                src={shapeImage}
                alt="shape"
              />
            </div>
          </div>
          <div
            className="col-lg-6 wow fadeInUp"
            data-wow-delay=".5s"
            data-wow-duration="1s"
          >
            <div className="td-subscribe-form-wrap pt-30">
              <div className="td-subscribe-title mb-60">
                Let's build <br />
                <span>together.</span>
              </div>
              <div className="td-subscribe-form">
                {status === "success" ? (
                  <div
                    className="alert alert-info d-flex align-items-center justify-content-between p-3"
                    style={{
                      borderRadius: "6px",
                      backgroundColor: "rgba(14, 165, 233, 0.15)",
                      color: "var(--td-common-white, #ffffff)",
                      border: "1px solid rgba(14, 165, 233, 0.4)",
                    }}
                    role="status"
                  >
                    <span>
                      <i className="fa-sharp fa-regular fa-info me-2"></i>
                      {FORM_DEMO_NOTICE}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="btn btn-sm btn-link text-white text-decoration-underline p-0 ms-3"
                      style={{ fontSize: "12px" }}
                    >
                      Reset
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <input
                      type="email"
                      placeholder="Enter your business email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      aria-label="Business email"
                      required
                    />
                    <button type="submit" disabled={status === "submitting"}>
                      <i className="fa-regular fa-arrow-right-long"></i>{" "}
                      {status === "submitting" ? "Sending..." : "Send"}
                    </button>
                    {status === "error" && (
                      <div
                        className="text-danger mt-2"
                        style={{ fontSize: "13px", fontWeight: 500 }}
                      >
                        {errorMessage}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
