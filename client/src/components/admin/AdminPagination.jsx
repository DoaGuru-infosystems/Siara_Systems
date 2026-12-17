import { memo } from "react";

/**
 * Compact pager: "Showing 11–20 of 42" + Previous / Next.
 * Hidden when everything fits on one page.
 */
const AdminPaginationBase = ({ pagination, onPageChange, disabled = false }) => {
  const { page, limit, total, totalPages } = pagination;
  if (!total || totalPages <= 1) return null;

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <nav className="siara-admin-pager" aria-label="Pagination">
      <span className="siara-admin-pager-info">
        Showing {from}–{to} of {total}
      </span>
      <div className="siara-admin-pager-actions">
        <button
          type="button"
          className="siara-dir-tab"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>
        <span className="siara-admin-pager-page" aria-current="page">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className="siara-dir-tab"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </nav>
  );
};

export const AdminPagination = memo(AdminPaginationBase);
