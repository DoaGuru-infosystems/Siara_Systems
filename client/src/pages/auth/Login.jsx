import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import api from "../../api/axios";
import { clearAdminCache } from "../../lib/queryClient";

export const Login = () => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | error | success
  const [errorMsg, setErrorMsg] = useState("");
  const [forgotNotice, setForgotNotice] = useState(false);

  useEffect(() => {
    document.title = "Portal Login — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = "Sign in to the Siarasystems Admin Portal.";
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (status === "error") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!formData.password.trim() || formData.password.trim().length < 6) {
      setStatus("error");
      setErrorMsg("Please enter a password (minimum 6 characters).");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const { data } = await api.post("/auth/login", {
        email: formData.email.trim(),
        password: formData.password,
        rememberMe: formData.remember,
      });

      if (!data?.success) {
        setStatus("error");
        setErrorMsg(data?.message || "Invalid email or password.");
        return;
      }

      // A new sign-in must never see data cached for a previous admin.
      await clearAdminCache();

      setStatus("success");
      setTimeout(() => {
        navigate("/admin");
      }, 350);
    } catch (err) {
      setStatus("error");
      const serverMessage = err.response?.data?.message;
      if (serverMessage) {
        setErrorMsg(serverMessage);
      } else if (!err.response || err.response.status >= 500) {
        setErrorMsg(
          "Unable to connect to the server. Make sure the backend is running on port 5000."
        );
      } else {
        setErrorMsg("Invalid email or password.");
      }
    }
  };

  return (
    <main className="siara-auth-shell">
      <div className="container">
        <div className="siara-auth-topbar">
          <Link to="/" className="siara-auth-brand">
            <span className="siara-auth-brand-bold">siara</span>
            <span className="siara-auth-brand-light">systems</span>
          </Link>

          <Link to="/" className="siara-auth-back-link">
            <Icon name="arrow-left" />
            <span>Back to Website</span>
          </Link>
        </div>

        <motion.div
          className="siara-auth-card"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="row g-0 align-items-stretch">
            {/* Left Dark Brand Panel */}
            <div className="col-lg-5 d-flex">
              <div className="siara-auth-aside w-100">
                <div>
                  <span className="siara-cat-cross-eyebrow">
                    Admin Portal
                  </span>

                  <h1 className="siara-auth-aside-title">
                    Control Center for{" "}
                    <span className="siara-cat-cross-accent">Siarasystems</span>
                  </h1>

                  <p className="siara-auth-aside-desc">
                    Manage published blog articles, service offerings, portfolio
                    case studies, and incoming client inquiries from one
                    workspace.
                  </p>

                  <ul className="siara-auth-feature-list">
                    <li>
                      <Icon name="check" />
                      <span>4 Divisions &amp; 33 Service Offerings</span>
                    </li>
                    <li>
                      <Icon name="check" />
                      <span>Blog &amp; Case Study Publishing</span>
                    </li>
                    <li>
                      <Icon name="check" />
                      <span>Client Quote &amp; Inquiry Tracking</span>
                    </li>
                  </ul>
                </div>

                {/* <div className="siara-auth-demo-box">
                  <div className="siara-auth-demo-header">
                    <span>Protected Workspace</span>
                  </div>
                  <div className="siara-auth-demo-creds">
                    Authenticated via encrypted HTTP-only JWT cookie sessions.
                    Only authorized administrators can access `/admin`.
                  </div>
                </div> */}
              </div>
            </div>

            {/* Right Login Form Panel */}
            <div className="col-lg-7 d-flex">
              <div className="siara-auth-form-pane w-100">
                <div className="mb-25">
                  <span className="siara-about-eyebrow-pill">
                    Workspace Sign In
                  </span>
                  <h2 className="siara-auth-form-title mt-2 mb-8">
                    Welcome back
                  </h2>
                  <p className="siara-auth-form-sub mb-0">
                    Enter your credentials below to access the admin dashboard.
                  </p>
                </div>

                {status === "success" ? (
                  <div className="siara-contact-success" role="status">
                    <div className="siara-contact-success-icon">
                      <Icon name="circle-check" />
                    </div>
                    <div>
                      <h4 className="siara-contact-success-title">
                        Signed In Successfully
                      </h4>
                      <p className="siara-contact-success-text mb-0">
                        Redirecting to the Admin Dashboard...
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {status === "error" && (
                      <div className="siara-contact-error mb-15" role="alert">
                        <Icon name="circle-exclamation" className="me-2" />
                        {errorMsg}
                      </div>
                    )}

                    {forgotNotice && (
                      <div className="siara-auth-info-note mb-15" role="status">
                        <Icon name="circle-info" className="me-2" />
                        <span>
                          Please contact your Siarasystems workspace
                          administrator to reset your password.
                        </span>
                      </div>
                    )}

                    <div className="siara-cat-inquiry-fields">
                      <div>
                        <label
                          htmlFor="login-email"
                          className="siara-contact-label"
                        >
                          Email Address
                        </label>
                        <input
                          id="login-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="siara-contact-input"
                          autoComplete="email"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="login-password"
                          className="siara-contact-label"
                        >
                          Password
                        </label>
                        <div className="siara-auth-pass-wrap">
                          <input
                            id="login-password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="siara-contact-input siara-auth-pass-input"
                            autoComplete="current-password"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="siara-auth-pass-toggle"
                          >
                            {showPassword ? "Hide" : "Show"}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="siara-auth-options mb-25">
                      <label className="siara-auth-remember">
                        <input
                          type="checkbox"
                          name="remember"
                          checked={formData.remember}
                          onChange={handleChange}
                        />
                        <span>Keep me signed in</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => setForgotNotice((v) => !v)}
                        className="siara-auth-forgot-btn"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="siara-contact-submit-btn w-100 justify-content-center"
                    >
                      <span>
                        {status === "submitting"
                          ? "Signing in..."
                          : "Sign In to Dashboard"}
                      </span>
                      <Icon name="arrow-right" />
                    </button>
                  </form>
                )}

                {/* <div className="siara-auth-footer-note mt-25">
                  <span>
                    Secured via HTTP-only JWT cookie session (/api/auth/login).
                  </span>
                </div> */}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Login;
