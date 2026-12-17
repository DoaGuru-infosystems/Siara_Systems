import { serviceCategories } from "../data/services";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

export const normalizeContactInquiry = (c) => ({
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
  date: formatDate(c.created_at),
});

export const normalizeBlogPost = (b) => {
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
    date: formatDate(b.created_at),
  };
};

/**
 * Division links must match the public routes (/services/:slug).
 * Prefer the static catalog slug, fall back to the one sent by the server.
 */
export const resolveDivisionSlug = (division) => {
  const match = serviceCategories.find(
    (c) => c.title === division.name || c.slug === division.slug
  );
  return match?.slug || division.slug;
};
