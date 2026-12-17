import api from "./axios";

/**
 * Admin API layer. Every GET accepts the AbortSignal TanStack Query provides,
 * so superseded requests (typing in search, leaving a page) are cancelled.
 */

// ---- Session -------------------------------------------------------------
export const fetchSession = async (signal) => {
  const { data } = await api.get("/auth/me", { signal });
  return data;
};

// ---- Dashboard / divisions ----------------------------------------------
export const fetchDashboardSummary = async (signal) => {
  const { data } = await api.get("/admin/dashboard/summary", { signal });
  return data;
};

export const fetchDivisions = async (signal) => {
  const { data } = await api.get("/admin/divisions", { signal });
  return data;
};

// ---- Inquiries -----------------------------------------------------------
export const fetchInquiries = async (params, signal) => {
  const { data } = await api.get("/contacts", { params, signal });
  return data;
};

export const patchInquiryStatus = async ({ id, status }) => {
  const { data } = await api.patch(`/contacts/${id}/status`, { status });
  return data;
};

export const removeInquiry = async (id) => {
  const { data } = await api.delete(`/contacts/${id}`);
  return data;
};

// ---- Blogs ---------------------------------------------------------------
export const fetchBlogs = async (params, signal) => {
  const { data } = await api.get("/blogs", { params, signal });
  return data;
};

export const fetchBlogById = async (id, signal) => {
  const { data } = await api.get(`/blogs/${id}`, { signal });
  return data;
};

export const saveBlog = async ({ id, payload }) => {
  const { data } = id
    ? await api.put(`/blogs/${id}`, payload)
    : await api.post("/blogs", payload);
  return data;
};

export const patchBlogStatus = async ({ id, status }) => {
  const { data } = await api.patch(`/blogs/${id}/status`, { status });
  return data;
};

export const patchBlogFeatured = async ({ id, isFeatured }) => {
  const { data } = await api.patch(`/blogs/${id}/featured`, {
    is_featured: isFeatured,
  });
  return data;
};

export const removeBlog = async (id) => {
  const { data } = await api.delete(`/blogs/${id}`);
  return data;
};
