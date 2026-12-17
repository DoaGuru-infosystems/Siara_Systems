import React, { useCallback, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Icon } from "../common/Icon";
import api, { AUTH_EXPIRED_EVENT } from "../../api/axios";
import { clearAdminCache, queryClient } from "../../lib/queryClient";
import { useAdminSession } from "../../hooks/admin/useAdminSession";

const ADMIN_NAV = [
  { to: "/admin", end: true, label: "Overview", icon: "chart-mixed" },
  { to: "/admin/blog", end: false, label: "Blog Posts", icon: "file-lines" },
  { to: "/admin/inquiries", end: false, label: "Inquiries", icon: "envelope" },
  {
    to: "/admin/services",
    end: false,
    label: "Divisions & Services",
    icon: "layer-group",
  },
];

const AdminShell = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // The only request AdminLayout makes: verify the cookie (cached for 5 min).
  // Page data (blogs, inquiries, dashboard...) is loaded by each page itself.
  const [sessionExpired, setSessionExpired] = useState(false);
  const { data: authUser = null, isLoading: authLoading } = useAdminSession({
    enabled: !sessionExpired,
  });

  // An admin API answered 401 -> the cookie expired. Drop every cached admin
  // response and show the sign-in gate.
  useEffect(() => {
    const handleExpired = () => {
      setSessionExpired(true);
      clearAdminCache();
    };
    window.addEventListener(AUTH_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handleExpired);
  }, []);

  const activeNav =
    ADMIN_NAV.find((item) =>
      item.end ? pathname === item.to : pathname.startsWith(item.to)
    ) || ADMIN_NAV[0];

  useEffect(() => {
    document.title = `${activeNav.label} — Admin | Siarasystems`;
  }, [activeNav.label]);

  const handleSignOut = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // Ignore network errors on logout
    }
    // Never leave admin data in memory after sign-out.
    await clearAdminCache();
    navigate("/login", { replace: true });
  }, [navigate]);

  if (authLoading) {
    return (
      <main className="siara-auth-shell">
        <div className="container text-center">
          <div
            className="spinner-border text-dark"
            role="status"
            style={{ width: "2.5rem", height: "2.5rem" }}
          >
            <span className="visually-hidden">Verifying session...</span>
          </div>
          <p className="text-muted mt-3" style={{ fontSize: "14px" }}>
            Verifying admin session...
          </p>
        </div>
      </main>
    );
  }

  if (sessionExpired || !authUser) {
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

          <div className="siara-admin-gate-card">
            <span className="siara-cat-cross-eyebrow">
              Authentication Required
            </span>
            <h1 className="siara-admin-gate-title">
              Sign in to open the{" "}
              <span className="siara-cat-cross-accent">Admin Dashboard</span>
            </h1>
            <p className="siara-admin-gate-desc">
              Your session is not active or has expired. Please sign in with
              your administrator credentials.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/login" className="siara-cat-cross-btn-primary">
                <span>Go to Login Page</span>
                <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="siara-admin-layout">
      {/* Left Sidebar */}
      <aside className="siara-admin-sidebar">
        <div className="siara-admin-sidebar-top">
          <Link to="/" className="siara-admin-brand">
            <span className="siara-admin-brand-bold">siara</span>
            <span className="siara-admin-brand-light">systems</span>
          </Link>
          <span className="siara-admin-preview-badge">Admin Portal</span>
        </div>

        <nav className="siara-admin-nav" aria-label="Admin sections">
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `siara-admin-nav-btn text-decoration-none ${
                  isActive ? "is-active" : ""
                }`
              }
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="siara-admin-sidebar-footer">
          <div className="siara-admin-user-box">
            <div className="siara-admin-avatar" aria-hidden="true">
              {authUser.email?.[0]?.toUpperCase() || "A"}
            </div>
            <div className="siara-admin-user-meta">
              <strong title={authUser.email}>{authUser.email}</strong>
              <span>{authUser.role || "Administrator"}</span>
            </div>
          </div>

          <div className="siara-admin-footer-actions">
            <Link to="/" className="siara-admin-site-link">
              <span>Live Site</span>
              <Icon name="arrow-up-right" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="siara-admin-logout-btn"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="siara-admin-main">
        <header className="siara-admin-header">
          <div>
            <span className="siara-about-eyebrow-pill">
              Admin Workspace
            </span>
            <h1 className="siara-admin-page-title mt-2 mb-0">
              {activeNav.label}
            </h1>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <Link to="/blog" className="siara-admin-ghost-btn">
              <span>View Blog</span>
              <Icon name="arrow-up-right" />
            </Link>
            <Link to="/services" className="siara-admin-ghost-btn">
              <span>View Services</span>
              <Icon name="arrow-up-right" />
            </Link>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
};

export const AdminLayout = () => (
  <QueryClientProvider client={queryClient}>
    <AdminShell />
  </QueryClientProvider>
);

export default AdminLayout;
