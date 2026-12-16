import React, { useState, useEffect, useCallback } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../common/Icon";
import api from "../../api/axios";
import { serviceCategories } from "../../data/services";

const normalizeContactInquiry = (c) => ({
  id: c.id,
  source: c.source || "contact_page",
  sourceLabel: c.source === "home_page" ? "Home Page" : "Contact Page",
  name: c.name || "",
  email: c.email || "",
  phone: c.phone || "",
  division: c.division || "",
  service: c.service || "",
  customService: c.custom_service_requirement || "",
  message: c.message || "",
  status: c.status || "new",
  createdAt: c.created_at || "",
  date: c.created_at
    ? new Date(c.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "",
});

const normalizeBlogPost = (b) => {
  const matchedCat = serviceCategories.find(
    (c) => c.title === b.division || c.slug === b.division
  );
  return {
    id: b.id,
    title: b.title || "",
    slug: b.slug || "",
    division: b.division || matchedCat?.title || "",
    categorySlug: matchedCat?.slug || serviceCategories[0]?.slug || "",
    categoryLabel: matchedCat?.title || b.division || "",
    author: b.author || "SiaraSystems",
    image: b.cover_image || "",
    excerpt: b.short_description || "",
    status: b.status || "draft",
    published: b.status === "published",
    featured: Boolean(b.is_featured),
    createdAt: b.created_at || "",
    updatedAt: b.updated_at || "",
    date: b.created_at
      ? new Date(b.created_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "",
  };
};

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

export const AdminLayout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const verifySession = async () => {
      try {
        const { data } = await api.get("/auth/me");
        if (active && data?.success && data.admin) {
          setAuthUser(data.admin);
        } else if (active) {
          setAuthUser(null);
        }
      } catch {
        if (active) setAuthUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    };
    verifySession();
    return () => {
      active = false;
    };
  }, []);

  const [posts, setPosts] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(false);
  const [blogsError, setBlogsError] = useState("");
  const [inquiries, setInquiries] = useState([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState("");

  const refreshBlogs = useCallback(async () => {
    setBlogsLoading(true);
    setBlogsError("");
    try {
      const { data } = await api.get("/blogs");
      if (data?.success && Array.isArray(data.blogs)) {
        setPosts(data.blogs.map(normalizeBlogPost));
      } else {
        setPosts([]);
      }
    } catch (err) {
      setBlogsError(
        err.response?.data?.message || "Failed to load blogs from server."
      );
    } finally {
      setBlogsLoading(false);
    }
  }, []);

  const refreshInquiries = useCallback(async () => {
    setInquiriesLoading(true);
    setInquiriesError("");
    try {
      const { data } = await api.get("/contacts");
      if (data?.success && Array.isArray(data.contacts)) {
        setInquiries(data.contacts.map(normalizeContactInquiry));
      } else {
        setInquiries([]);
      }
    } catch (err) {
      setInquiriesError(
        err.response?.data?.message || "Failed to load inquiries from server."
      );
    } finally {
      setInquiriesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authUser) {
      refreshBlogs();
      refreshInquiries();
    }
  }, [authUser, refreshBlogs, refreshInquiries]);

  const activeNav =
    ADMIN_NAV.find((item) =>
      item.end ? pathname === item.to : pathname.startsWith(item.to)
    ) || ADMIN_NAV[0];

  useEffect(() => {
    document.title = `${activeNav.label} — Admin | Siarasystems`;
  }, [activeNav.label]);

  const handleSignOut = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // Ignore network errors on logout
    }
    setAuthUser(null);
    navigate("/login");
  };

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

  if (!authUser) {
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

        <Outlet
          context={{
            posts,
            setPosts,
            blogsLoading,
            blogsError,
            refreshBlogs,
            inquiries,
            setInquiries,
            inquiriesLoading,
            inquiriesError,
            refreshInquiries,
          }}
        />
      </main>
    </div>
  );
};

export default AdminLayout;
