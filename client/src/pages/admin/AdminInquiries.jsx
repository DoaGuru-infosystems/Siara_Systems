import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useDebounce } from "@uidotdev/usehooks";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import { AdminPagination } from "../../components/admin/AdminPagination";
import {
  useDeleteInquiry,
  useInquiriesList,
  useUpdateInquiryStatus,
} from "../../hooks/admin/useInquiries";

const PAGE_SIZE = 5;
const EMPTY_LIST = [];
const EMPTY_PAGINATION = { page: 1, limit: PAGE_SIZE, total: 0, totalPages: 1 };
const EMPTY_COUNTS = { all: 0, new: 0, read: 0, replied: 0 };

const STATUS_OPTIONS = [
  { value: "new", label: "New", badgeClass: "is-new" },
  { value: "read", label: "Read", badgeClass: "is-in-review" },
  { value: "replied", label: "Replied", badgeClass: "is-replied" },
];

const getStatusBadgeClass = (status) =>
  STATUS_OPTIONS.find((s) => s.value === status)?.badgeClass || "is-new";

const getStatusLabel = (status) =>
  STATUS_OPTIONS.find((s) => s.value === status)?.label || status;

// Rows only re-render when their own data / selection / busy state changes.
const InquiryRow = memo(({ item, isSelected, isBusy, onSelect, onDelete }) => (
  <tr
    onClick={() => onSelect(item.id)}
    className={isSelected ? "is-selected-row" : ""}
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
      <span className="siara-admin-cell-sub">{item.sourceLabel}</span>
      <div className="siara-admin-cell-sub">{item.date}</div>
    </td>
    <td>
      <span
        className={`siara-admin-status ${getStatusBadgeClass(item.status)}`}
      >
        {getStatusLabel(item.status)}
      </span>
    </td>
    <td>
      <button
        type="button"
        disabled={isBusy}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(item.id);
        }}
        className="siara-admin-del-btn"
        aria-label={`Delete inquiry ${item.id}`}
      >
        Remove
      </button>
    </td>
  </tr>
));
InquiryRow.displayName = "InquiryRow";

export const AdminInquiries = () => {
  const prefersReducedMotion = useReducedMotion();

  const [inquiryFilter, setInquiryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  // Typing is instant; the request fires 500ms after the last keystroke.
  const debouncedSearch = useDebounce(searchQuery, 500);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useInquiriesList({
    page,
    limit: PAGE_SIZE,
    status: inquiryFilter === "All" ? "all" : inquiryFilter,
    search: debouncedSearch.trim(),
  });

  const inquiries = data?.inquiries ?? EMPTY_LIST;
  const pagination = data?.pagination ?? EMPTY_PAGINATION;
  const serverCounts = data?.counts ?? EMPTY_COUNTS;

  const counts = useMemo(
    () => ({
      All: serverCounts.all,
      new: serverCounts.new,
      read: serverCounts.read,
      replied: serverCounts.replied,
    }),
    [serverCounts]
  );

  const inquiriesError = isError
    ? error?.response?.data?.message || "Failed to load inquiries from server."
    : "";

  // Selected row: keep the user's pick if it is still on this page, else first row.
  const selectedInquiry = useMemo(
    () =>
      inquiries.find((item) => item.id === selectedId) || inquiries[0] || null,
    [inquiries, selectedId]
  );

  // After deleting the last row of a page, step back instead of showing an empty page.
  useEffect(() => {
    if (data && page > pagination.totalPages) setPage(pagination.totalPages);
  }, [data, page, pagination.totalPages]);

  const handleFilterChange = useCallback((value) => {
    setInquiryFilter(value);
    setPage(1);
  }, []);

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
    setPage(1);
  }, []);

  const { mutateAsync: updateStatusAsync } = useUpdateInquiryStatus();
  const { mutateAsync: deleteInquiryAsync } = useDeleteInquiry();

  const handleInquiryStatus = useCallback(
    async (id, nextStatus) => {
      setBusyId(id);
      setActionError("");
      try {
        await updateStatusAsync({ id, status: nextStatus });
      } catch (err) {
        setActionError(
          err.response?.data?.message || "Failed to update inquiry status."
        );
      } finally {
        setBusyId(null);
      }
    },
    [updateStatusAsync]
  );

  const handleDeleteInquiry = useCallback(
    async (id) => {
      setBusyId(id);
      setActionError("");
      try {
        await deleteInquiryAsync(id);
      } catch (err) {
        setActionError(
          err.response?.data?.message || "Failed to delete inquiry."
        );
      } finally {
        setBusyId(null);
      }
    },
    [deleteInquiryAsync]
  );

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
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Filter inquiries..."
                    aria-label="Filter inquiries"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange("")}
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
                    onClick={() => handleFilterChange(st)}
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
                {isError && !actionError && (
                  <button
                    type="button"
                    className="siara-admin-link-btn ms-2"
                    onClick={() => refetch()}
                    disabled={isFetching}
                  >
                    {isFetching ? "Retrying..." : "Try again"}
                  </button>
                )}
              </div>
            )}

            <div
              className={`siara-admin-table-wrap ${
                isPlaceholderData ? "is-refreshing" : ""
              }`}
              aria-busy={isFetching}
            >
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
                  {isLoading ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-muted">
                        Loading inquiries...
                      </td>
                    </tr>
                  ) : inquiries.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-muted">
                        No contact inquiries found.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((item) => (
                      <InquiryRow
                        key={item.id}
                        item={item}
                        isSelected={selectedInquiry?.id === item.id}
                        isBusy={busyId === item.id}
                        onSelect={setSelectedId}
                        onDelete={handleDeleteInquiry}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <AdminPagination
              pagination={pagination}
              onPageChange={setPage}
              disabled={isFetching}
            />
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
