import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import { serviceCategories, totalServiceCount } from "../../data/services";
import { portfolioItems } from "../../data/portfolio";

export const AdminOverview = () => {
  const { posts, inquiries } = useOutletContext();
  const prefersReducedMotion = useReducedMotion();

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
              {serviceCategories.length}
            </strong>
            <span className="siara-admin-kpi-sub">
              {totalServiceCount} total offerings
            </span>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6">
          <div className="siara-admin-kpi-card">
            <span className="siara-admin-kpi-label">Blog Articles</span>
            <strong className="siara-admin-kpi-val">{posts.length}</strong>
            <span className="siara-admin-kpi-sub">
              {posts.filter((p) => p.published !== false).length} published
            </span>
          </div>
        </div>
        <div className="col-xl-3 col-sm-6">
          <div className="siara-admin-kpi-card">
            <span className="siara-admin-kpi-label">Case Studies</span>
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
              {inquiries.filter((i) => i.status === "new").length}
            </strong>
            <span className="siara-admin-kpi-sub">
              {inquiries.length} total inquiries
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
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center py-4 text-muted">
                        No contact inquiries yet.
                      </td>
                    </tr>
                  ) : (
                    inquiries.slice(0, 6).map((item) => (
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
              {serviceCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/services/${cat.slug}`}
                  className="siara-admin-div-row"
                >
                  <div>
                    <strong>{cat.title}</strong>
                    <span>{cat.services.length} services</span>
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
