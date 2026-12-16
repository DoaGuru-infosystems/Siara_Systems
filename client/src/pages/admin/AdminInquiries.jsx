import React, { useState, useMemo, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import api from "../../api/axios";

const STATUS_OPTIONS = [
  { value: "new", label: "New", badgeClass: "is-new" },
  { value: "read", label: "Read", badgeClass: "is-in-review" },
  { value: "replied", label: "Replied", badgeClass: "is-replied" },
];

const getStatusBadgeClass = (status) =>
  STATUS_OPTIONS.find((s) => s.value === status)?.badgeClass || "is-new";

const getStatusLabel = (status) =>
  STATUS_OPTIONS.find((s) => s.value === status)?.label || status;

export const AdminInquiries = () => {
  const { inquiries, inquiriesLoading, inquiriesError, refreshInquiries } =
    useOutletContext();
  const prefersReducedMotion = useReducedMotion();

  const [inquiryFilter, setInquiryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    if (!inquiries.length) {
      setSelectedInquiry(null);
      return;
    }
    setSelectedInquiry((prev) => {
      if (prev) {
        const updated = inquiries.find((item) => item.id === prev.id);
        if (updated) return updated;
      }
      return inquiries[0];
    });
  }, [inquiries]);

  const counts = useMemo(() => {
    const c = { All: inquiries.length, new: 0, read: 0, replied: 0 };
    inquiries.forEach((item) => {
      if (c[item.status] !== undefined) c[item.status] += 1;
    });
    return c;
  }, [inquiries]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus =
        inquiryFilter === "All" || item.status === inquiryFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.division.toLowerCase().includes(q) ||
        item.service.toLowerCase().includes(q) ||
        item.customService.toLowerCase().includes(q) ||
        item.sourceLabel.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [inquiries, inquiryFilter, searchQuery]);

  const handleInquiryStatus = async (id, nextStatus) => {
    setBusyId(id);
    setActionError("");
    try {
      await api.patch(`/contacts/${id}/status`, { status: nextStatus });
      await refreshInquiries();
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Failed to update inquiry status."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteInquiry = async (id) => {
    setBusyId(id);
    setActionError("");
    try {
      await api.delete(`/contacts/${id}`);
      await refreshInquiries();
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Failed to delete inquiry."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="siara-admin-panel">
            <div className="siara-admin-panel-head flex-wrap gap-3">
              <div className="d-flex flex-wrap align-items-center gap-3">
                <div className="siara-dir-search" style={{ minWidth: "220px" }}>
                  <Icon name="magnifying-glass" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter inquiries..."
                    aria-label="Filter inquiries"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="siara-dir-search-clear"
                      aria-label="Clear filter"
                    >
                      <Icon name="xmark" />
                    </button>
                  )}
                </div>

                <div className="d-flex flex-wrap align-items-center gap-2">
                  <span className="siara-admin-status is-new">
                    Total: {counts.All}
                  </span>
                  <span className="siara-admin-status is-new">
                    New: {counts.new}
                  </span>
                  <span className="siara-admin-status is-in-review">
                    Read: {counts.read}
                  </span>
                  <span className="siara-admin-status is-replied">
                    Replied: {counts.replied}
                  </span>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {["All", "new", "read", "replied"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setInquiryFilter(st)}
                    className={`siara-dir-tab ${
                      inquiryFilter === st ? "is-active" : ""
                    }`}
                  >
                    {st === "All" ? "All" : getStatusLabel(st)}
                  </button>
                ))}
              </div>
            </div>

            {(inquiriesError || actionError) && (
              <div className="siara-contact-error mb-15" role="alert">
                <Icon name="circle-exclamation" className="me-2" />
                {actionError || inquiriesError}
              </div>
            )}

            <div className="siara-admin-table-wrap">
              <table className="siara-admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Client</th>
                    <th>Division &amp; Service</th>
                    <th>Source</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiriesLoading ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-muted">
                        Loading inquiries...
                      </td>
                    </tr>
                  ) : filteredInquiries.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-muted">
                        No contact inquiries found.
                      </td>
                    </tr>
                  ) : (
                    filteredInquiries.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => setSelectedInquiry(item)}
                        className={
                          selectedInquiry?.id === item.id
                            ? "is-selected-row"
                            : ""
                        }
                        style={{ cursor: "pointer" }}
                      >
                        <td>#{item.id}</td>
                        <td>
                          <strong>{item.name}</strong>
                          <div className="siara-admin-cell-sub">
                            {item.email} · {item.phone}
                          </div>
                        </td>
                        <td>
                          <strong>{item.division}</strong>
                          <div className="siara-admin-cell-sub">
                            {item.customService || item.service}
                          </div>
                        </td>
                        <td>
                          <span className="siara-admin-cell-sub">
                            {item.sourceLabel}
                          </span>
                          <div className="siara-admin-cell-sub">
                            {item.date}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`siara-admin-status ${getStatusBadgeClass(
                              item.status
                            )}`}
                          >
                            {getStatusLabel(item.status)}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteInquiry(item.id);
                            }}
                            className="siara-admin-del-btn"
                            aria-label={`Delete inquiry ${item.id}`}
                          >
                            Remove
                          </button>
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
          {selectedInquiry ? (
            <div className="siara-admin-panel">
              <div className="siara-admin-panel-head">
                <h3>Inquiry #{selectedInquiry.id}</h3>
                <span
                  className={`siara-admin-status ${getStatusBadgeClass(
                    selectedInquiry.status
                  )}`}
                >
                  {getStatusLabel(selectedInquiry.status)}
                </span>
              </div>

              <h4 className="mb-6" style={{ fontSize: "17px" }}>
                {selectedInquiry.service}
              </h4>
              <p className="text-muted mb-15" style={{ fontSize: "13px" }}>
                <strong>{selectedInquiry.name}</strong> ·{" "}
                {selectedInquiry.email} · {selectedInquiry.phone}
                <br />
                Source: {selectedInquiry.sourceLabel} · {selectedInquiry.date}
              </p>

              <div className="siara-cat-info-box mb-20">
                <div className="siara-cat-info-label">
                  Division: {selectedInquiry.division}
                </div>
                {selectedInquiry.customService && (
                  <div className="mb-2" style={{ fontSize: "13.5px" }}>
                    <strong>Custom Requirement:</strong>{" "}
                    {selectedInquiry.customService}
                  </div>
                )}
                <div className="siara-cat-info-text">
                  {selectedInquiry.message}
                </div>
              </div>

              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div className="d-flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((st) => (
                    <button
                      key={st.value}
                      type="button"
                      disabled={busyId === selectedInquiry.id}
                      onClick={() =>
                        handleInquiryStatus(selectedInquiry.id, st.value)
                      }
                      className={`siara-dir-tab ${
                        selectedInquiry.status === st.value ? "is-active" : ""
                      }`}
                    >
                      Mark {st.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={busyId === selectedInquiry.id}
                  onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                  className="siara-admin-del-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="siara-admin-panel text-center py-5 text-muted">
              Select an inquiry row to view full details.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default AdminInquiries;
