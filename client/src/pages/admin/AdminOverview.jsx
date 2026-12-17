import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import { portfolioItems } from "../../data/portfolio";
import { useDashboardSummary } from "../../hooks/admin/useDashboard";
import { resolveDivisionSlug } from "../../lib/adminNormalizers";

export const AdminOverview = () => {
  const prefersReducedMotion = useReducedMotion();
  // One request: all KPI numbers, 4 recent inquiries and division counts.
  const { data: summary, isLoading, isError, error, refetch, isFetching } =
    useDashboardSummary();

  if (isLoading) {
    return (
      <div className="siara-admin-panel text-center py-5 text-muted" role="status">
        Loading dashboard...
      </div>
    );
  }

  if (isError || !summary) {
    return (
      <div className="siara-admin-panel">
        <div className="siara-contact-error mb-15" role="alert">
          <Icon name="circle-exclamation" className="me-2" />
          {error?.response?.data?.message || "Failed to load dashboard summary."}
        </div>
        <button
          type="button"
          className="siara-dir-tab"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "Retrying..." : "Try again"}
        </button>
      </div>
    );
  }

  const { divisions, blogs, inquiries } = summary;

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="row g-3 mb-25">
        <div className="col-xl-3 col-sm-6">
          <div className="siara-admin-kpi-card">
            <span className="siara-admin-kpi-label">Service Divisions</span>
            <strong className="siara-admin-kpi-val">
              {divisions.total}
            </strong>
            <span className="siara-admin-kpi-sub">
              {divisions.totalServices} total offerings
            </span>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6">
          <div className="siara-admin-kpi-card">
            <span className="siara-admin-kpi-label">Blog Articles</span>
            <strong className="siara-admin-kpi-val">{blogs.total}</strong>
            <span className="siara-admin-kpi-sub">
              {blogs.published} published
            </span>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6">
          <div className="siara-admin-kpi-card">
            <span className="siara-admin-kpi-label">Case Studies</span>
            {/* No case-study API yet: count comes from the static portfolio data. */}
            <strong className="siara-admin-kpi-val">
              {portfolioItems.length}
            </strong>
            <span className="siara-admin-kpi-sub">Sample portfolio items</span>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6">
          <div className="siara-admin-kpi-card">
            <span className="siara-admin-kpi-label">Open Inquiries</span>
            <strong className="siara-admin-kpi-val">
              {inquiries.open}
            </strong>
            <span className="siara-admin-kpi-sub">
              {inquiries.total} total inquiries
            </span>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="siara-admin-panel">
            <div className="siara-admin-panel-head">
              <h3>Recent Inquiries</h3>
              <Link to="/admin/inquiries" className="siara-admin-link-btn">
                Open Inbox →
              </Link>
            </div>
            <div className="siara-admin-table-wrap">
              <table className="siara-admin-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Division</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.recent.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center py-4 text-muted">
                        No contact inquiries yet.
                      </td>
                    </tr>
                  ) : (
                    inquiries.recent.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.name}</strong>
                          <div className="siara-admin-cell-sub">
                            {item.customService || item.service}
                          </div>
                        </td>
                        <td>{item.division}</td>
                        <td>
                          <span
                            className={`siara-admin-status ${
                              item.status === "read"
                                ? "is-in-review"
                                : item.status === "replied"
                                ? "is-replied"
                                : "is-new"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="siara-admin-panel">
            <div className="siara-admin-panel-head">
              <h3>Service Divisions</h3>
              <Link to="/admin/services" className="siara-admin-link-btn">
                View All →
              </Link>
            </div>
            <div className="siara-admin-div-list">
              {divisions.items.map((division) => (
                <Link
                  key={division.slug}
                  to={`/services/${resolveDivisionSlug(division)}`}
                  className="siara-admin-div-row"
                >
                  <div>
                    <strong>{division.name}</strong>
                    <span>{division.serviceCount} services</span>
                  </div>
                  <Icon name="arrow-up-right" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminOverview;
