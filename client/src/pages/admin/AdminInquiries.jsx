import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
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
const DEFAULT_COUNTRY_CODE = "91";
const CUSTOM_SERVICE_LABEL = "Other / Custom Service (Not listed above)";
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

const buildWhatsAppNumber = (phone) => {
  if (!phone) return null;
  const cleaned = String(phone).replace(/[\s().-]/g, "");
  if (!cleaned) return null;

  if (cleaned.startsWith("+")) {
    const digits = cleaned.slice(1);
    return /^\d{8,15}$/.test(digits) ? digits : null;
  }

  if (cleaned.startsWith("00")) {
    const digits = cleaned.slice(2);
    return /^\d{8,15}$/.test(digits) ? digits : null;
  }

  if (/^\d{10}$/.test(cleaned)) {
    return `${DEFAULT_COUNTRY_CODE}${cleaned}`;
  }

  if (/^0\d{10}$/.test(cleaned)) {
    return `${DEFAULT_COUNTRY_CODE}${cleaned.slice(1)}`;
  }

  return null;
};

const formatWhatsAppDisplay = (digits) => {
  if (!digits) return "";
  if (digits.startsWith(DEFAULT_COUNTRY_CODE) && digits.length === 12) {
    return `+${DEFAULT_COUNTRY_CODE} ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
};

const formatRelativeTime = (dateInput) => {
  if (!dateInput) return "";
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "";

  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return "Just now";

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min ago`;

  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} ${diffHr === 1 ? "hour" : "hours"} ago`;

  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return "Yesterday";
  if (diffDay < 7) return `${diffDay} days ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const formatFullDateTime = (dateInput) => {
  if (!dateInput) return "";
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const getInquirySummary = (item) => {
  if (item.service === CUSTOM_SERVICE_LABEL && item.customService) {
    return item.customService;
  }
  return item.customService || item.service || "";
};

// Rows only re-render when their own data / selection changes.
const InquiryRow = memo(({ item, isSelected, onSelect }) => {
  const isUnread = item.status === "new";
  const serviceText = getInquirySummary(item);
  const sourceShort = item.source === "home_page" ? "Home" : "Contact";
  const relativeTime = formatRelativeTime(item.createdAt) || item.date;
  const fullDateTime = formatFullDateTime(item.createdAt) || item.date;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(item);
    }
  };

  return (
    <tr
      tabIndex={0}
      aria-selected={isSelected}
      onClick={() => onSelect(item)}
      onKeyDown={handleKeyDown}
      className={`siara-inq-row ${isSelected ? "is-selected-row" : ""} ${
        isUnread ? "is-unread-row" : ""
      }`}
    >
      <td>
        <div className="siara-inq-client-name">
          {isUnread && <span className="siara-inq-unread-dot" aria-hidden="true" />}
          <span className={isUnread ? "siara-inq-name-bold" : "siara-inq-name-normal"}>
            {item.name}
          </span>
        </div>
        <div className="siara-admin-cell-sub siara-inq-truncate" title={item.email}>
          {item.email}
        </div>
      </td>

      <td>
        <div className="siara-inq-division siara-inq-truncate" title={item.division}>
          {item.division}
        </div>
        <div className="siara-admin-cell-sub siara-inq-truncate" title={serviceText}>
          {serviceText}
        </div>
        <div className="siara-inq-row-meta">
          <span className="siara-inq-source-tag">{sourceShort}</span>
          {relativeTime && (
            <span className="siara-inq-rel-time" title={fullDateTime}>
              {relativeTime}
            </span>
          )}
        </div>
      </td>

      <td>
        <span
          className={`siara-admin-status ${getStatusBadgeClass(item.status)}`}
        >
          {getStatusLabel(item.status)}
        </span>
      </td>
    </tr>
  );
});
InquiryRow.displayName = "InquiryRow";

export const AdminInquiries = () => {
  const prefersReducedMotion = useReducedMotion();

  const [inquiryFilter, setInquiryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [copiedEmailId, setCopiedEmailId] = useState(null);

  const autoMarkedIdsRef = useRef(new Set());
  const manualNewIdsRef = useRef(new Set());
  const copyTimerRef = useRef(null);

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

  // Reset inline delete confirmation when switching selected inquiry.
  useEffect(() => {
    setConfirmDelete(false);
  }, [selectedInquiry?.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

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

  const { mutateAsync: updateStatusAsync, isPending: isStatusPending } =
    useUpdateInquiryStatus();
  const { mutateAsync: deleteInquiryAsync, isPending: isDeletePending } =
    useDeleteInquiry();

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

  const handleManualStatusChange = useCallback(
    (id, nextStatus) => {
      if (nextStatus === "new") {
        manualNewIdsRef.current.add(id);
      } else {
        manualNewIdsRef.current.delete(id);
      }
      handleInquiryStatus(id, nextStatus);
    },
    [handleInquiryStatus]
  );

  const handleSelectRow = useCallback(
    (item) => {
      setSelectedId(item.id);
      setConfirmDelete(false);

      if (
        item.status === "new" &&
        !autoMarkedIdsRef.current.has(item.id) &&
        !manualNewIdsRef.current.has(item.id) &&
        busyId !== item.id
      ) {
        autoMarkedIdsRef.current.add(item.id);
        handleInquiryStatus(item.id, "read");
      }
    },
    [busyId, handleInquiryStatus]
  );

  const handleConfirmDelete = useCallback(
    async (id) => {
      const idx = inquiries.findIndex((item) => item.id === id);
      const nextCandidate =
        inquiries[idx + 1]?.id || inquiries[idx - 1]?.id || null;

      setBusyId(id);
      setActionError("");
      try {
        await deleteInquiryAsync(id);
        setConfirmDelete(false);
        setSelectedId(nextCandidate);
      } catch (err) {
        setActionError(
          err.response?.data?.message || "Failed to delete inquiry."
        );
      } finally {
        setBusyId(null);
      }
    },
    [deleteInquiryAsync, inquiries]
  );

  const handleCopyEmail = useCallback(async (id, email) => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmailId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedEmailId(null);
      }, 1500);
    } catch {
      setActionError("Unable to copy email to clipboard.");
    }
  }, []);

  const isSelectedBusy =
    selectedInquiry &&
    (busyId === selectedInquiry.id || isStatusPending || isDeletePending);

  const selectedTopic = selectedInquiry
    ? selectedInquiry.service === CUSTOM_SERVICE_LABEL &&
      selectedInquiry.customService
      ? selectedInquiry.customService
      : selectedInquiry.service || selectedInquiry.division
    : "";

  const mailtoHref = selectedInquiry
    ? `mailto:${selectedInquiry.email}?subject=${encodeURIComponent(
        `Re: ${selectedTopic} inquiry`
      )}`
    : "";

  const waDigits = selectedInquiry
    ? buildWhatsAppNumber(selectedInquiry.phone)
    : null;
  const waDisplay = formatWhatsAppDisplay(waDigits);
  const waHref =
    selectedInquiry && waDigits
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
          `Hello ${selectedInquiry.name}, thank you for contacting Siara Systems regarding ${selectedTopic}.`
        )}`
      : null;

  const fullDetailDate = selectedInquiry
    ? formatFullDateTime(selectedInquiry.createdAt) || selectedInquiry.date
    : "";

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="row g-4 align-items-start">
        <div className="col-lg-7">
          <div className="siara-admin-panel">
            <div className="siara-admin-panel-head flex-wrap gap-3">
              <div className="siara-dir-search siara-inq-search">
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
                    aria-label="Clear search"
                  >
                    <Icon name="xmark" />
                  </button>
                )}
              </div>

              <div
                className="d-flex flex-wrap gap-2"
                role="group"
                aria-label="Filter inquiries by status"
              >
                {["All", "new", "read", "replied"].map((st) => {
                  const label = st === "All" ? "All" : getStatusLabel(st);
                  const countVal = counts[st] ?? 0;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleFilterChange(st)}
                      aria-pressed={inquiryFilter === st}
                      className={`siara-dir-tab siara-inq-tab-btn ${
                        inquiryFilter === st ? "is-active" : ""
                      }`}
                    >
                      <span>{label}</span>
                      <span className="siara-inq-tab-count">{countVal}</span>
                    </button>
                  );
                })}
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
              <table className="siara-admin-table siara-inq-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Inquiry</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan="3" className="text-center py-4 text-muted">
                        Loading inquiries...
                      </td>
                    </tr>
                  ) : inquiries.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center py-4 text-muted">
                        No contact inquiries found.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((item) => (
                      <InquiryRow
                        key={item.id}
                        item={item}
                        isSelected={selectedInquiry?.id === item.id}
                        onSelect={handleSelectRow}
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

        <div className="col-lg-5 siara-inq-detail-col">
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

              <div className="siara-inq-detail-meta">
                <div className="siara-inq-detail-name">
                  {selectedInquiry.name}
                </div>
                <div className="siara-inq-detail-contact">
                  <span>{selectedInquiry.email}</span>
                  {selectedInquiry.phone && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{selectedInquiry.phone}</span>
                    </>
                  )}
                </div>
                <div className="siara-inq-detail-origin">
                  Source: {selectedInquiry.sourceLabel}
                  {fullDetailDate ? ` · ${fullDetailDate}` : ""}
                </div>
              </div>

              {/* Client Message */}
              <div className="siara-inq-message-box">
                <div className="siara-inq-section-label">Message</div>
                <div className="siara-inq-message-text">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Division, Service & Custom Requirement */}
              <div className="siara-cat-info-box siara-inq-service-box">
                <div className="siara-inq-service-row">
                  <span className="siara-inq-service-key">Division:</span>
                  <span>{selectedInquiry.division}</span>
                </div>
                <div className="siara-inq-service-row">
                  <span className="siara-inq-service-key">Service:</span>
                  <span>{selectedInquiry.service}</span>
                </div>
                {selectedInquiry.customService && (
                  <div className="siara-inq-service-row">
                    <span className="siara-inq-service-key">
                      Custom Requirement:
                    </span>
                    <span>{selectedInquiry.customService}</span>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="siara-inq-actions-row">
                <a
                  href={mailtoHref}
                  className="siara-dir-tab siara-inq-action-btn"
                  aria-label={`Email ${selectedInquiry.email}`}
                >
                  <Icon name="envelope" />
                  <span>Email</span>
                </a>

                {selectedInquiry.phone && (
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="siara-dir-tab siara-inq-action-btn"
                    aria-label={`Call ${selectedInquiry.phone}`}
                  >
                    <Icon name="phone" />
                    <span>Call</span>
                  </a>
                )}

                {waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open WhatsApp: ${waDisplay}`}
                    className="siara-dir-tab siara-inq-action-btn"
                    aria-label={`Open WhatsApp: ${waDisplay}`}
                  >
                    <Icon name="whatsapp" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Valid phone number not available"
                    className="siara-dir-tab siara-inq-action-btn"
                  >
                    <Icon name="whatsapp" />
                    <span>WhatsApp</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    handleCopyEmail(selectedInquiry.id, selectedInquiry.email)
                  }
                  className="siara-dir-tab siara-inq-action-btn"
                  aria-label={`Copy ${selectedInquiry.email} to clipboard`}
                >
                  <Icon
                    name={copiedEmailId === selectedInquiry.id ? "check" : "copy"}
                  />
                  <span>
                    {copiedEmailId === selectedInquiry.id ? "Copied" : "Copy"}
                  </span>
                </button>
              </div>

              {/* Segmented Status Control + Delete Trigger */}
              <div className="siara-inq-footer-controls">
                <div className="siara-inq-status-control">
                  <span className="siara-inq-section-label">Status</span>
                  <div
                    className="siara-inq-segmented"
                    role="group"
                    aria-label="Status"
                  >
                    {STATUS_OPTIONS.map((st) => {
                      const isCurrent = selectedInquiry.status === st.value;
                      return (
                        <button
                          key={st.value}
                          type="button"
                          disabled={isSelectedBusy}
                          aria-pressed={isCurrent}
                          onClick={() =>
                            handleManualStatusChange(
                              selectedInquiry.id,
                              st.value
                            )
                          }
                          className={`siara-inq-seg-btn ${
                            isCurrent ? "is-active" : ""
                          }`}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!confirmDelete && (
                  <button
                    type="button"
                    disabled={isSelectedBusy}
                    onClick={() => setConfirmDelete(true)}
                    className="siara-admin-del-btn siara-inq-delete-btn"
                    aria-label={`Delete inquiry ${selectedInquiry.id}`}
                  >
                    <Icon name="trash" />
                    <span>Delete</span>
                  </button>
                )}
              </div>

              {/* Inline Delete Confirmation */}
              {confirmDelete && (
                <div
                  className="siara-inq-delete-confirm"
                  role="alert"
                  aria-live="polite"
                >
                  <p className="siara-inq-delete-confirm-text">
                    Delete this inquiry? This cannot be undone.
                  </p>
                  <div className="siara-inq-delete-confirm-actions">
                    <button
                      type="button"
                      disabled={isSelectedBusy}
                      onClick={() => handleConfirmDelete(selectedInquiry.id)}
                      className="siara-admin-del-btn siara-inq-confirm-yes"
                    >
                      {isDeletePending ? "Deleting..." : "Yes, delete"}
                    </button>
                    <button
                      type="button"
                      disabled={isSelectedBusy}
                      onClick={() => setConfirmDelete(false)}
                      className="siara-dir-tab siara-inq-confirm-cancel"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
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
