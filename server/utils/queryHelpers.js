// Shared helpers for paginated admin list endpoints.

const toPositiveInt = (value, fallback) => {
    const n = Number.parseInt(value, 10);
    return Number.isInteger(n) && n > 0 ? n : fallback;
};

/**
 * Parse ?page & ?limit safely.
 * LIMIT / OFFSET are returned as validated integers so they can be
 * interpolated into SQL (prepared statements reject numeric LIMIT params
 * on some MySQL 8 versions).
 */
export const parsePagination = (query, { defaultLimit = 10, maxLimit = 100 } = {}) => {
    const page = toPositiveInt(query.page, 1);
    const limit = Math.min(toPositiveInt(query.limit, defaultLimit), maxLimit);
    return { page, limit, offset: (page - 1) * limit };
};

export const buildPagination = ({ page, limit, total }) => ({
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit))
});

/** Escape %, _ and \ so user input is matched literally inside LIKE. */
export const escapeLike = (value) =>
    String(value).replace(/[\\%_]/g, "\\$&");

/** Trim + cap search text. Returns "" when empty. */
export const cleanSearch = (value) =>
    typeof value === "string" ? value.trim().slice(0, 100) : "";
