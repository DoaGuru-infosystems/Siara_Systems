import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import { serviceCategories } from "../../data/services";
import { useDivisions } from "../../hooks/admin/useDashboard";

// Combine the API catalog (source of truth for names) with the static page
// content (descriptions + public slugs). If the API fails, the static catalog
// is shown so the page never goes blank.
const fromStatic = () =>
  serviceCategories.map((cat) => ({
    key: cat.slug,
    slug: cat.slug,
    title: cat.title,
    description: cat.description,
    services: cat.services.map((s) => ({ key: s.slug, name: s.name })),
  }));

const fromApi = (divisions) =>
  divisions.map((division) => {
    const cat = serviceCategories.find(
      (c) => c.title === division.name || c.slug === division.slug
    );
    return {
      key: division.slug,
      slug: cat?.slug || division.slug,
      title: cat?.title || division.name,
      description: cat?.description || "",
      services: division.services.map((name) => ({
        key: cat?.services.find((s) => s.name === name)?.slug || name,
        name,
      })),
    };
  });

export const AdminServices = () => {
  const prefersReducedMotion = useReducedMotion();
  const { data: divisions, isLoading, isError, error, refetch, isFetching } =
    useDivisions();

  const cards = useMemo(
    () => (divisions && divisions.length ? fromApi(divisions) : fromStatic()),
    [divisions]
  );

  if (isLoading) {
    return (
      <div className="siara-admin-panel text-center py-5 text-muted" role="status">
        Loading divisions...
      </div>
    );
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      {isError && (
        <div className="siara-contact-error mb-15" role="alert">
          <Icon name="circle-exclamation" className="me-2" />
          {error?.response?.data?.message ||
            "Could not load divisions from the server. Showing the built-in catalog."}{" "}
          <button
            type="button"
            className="siara-admin-link-btn"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Retrying..." : "Try again"}
          </button>
        </div>
      )}

      <div className="row g-4">
        {cards.map((cat) => (
          <div key={cat.key} className="col-md-6">
            <div className="siara-admin-panel h-100">
              <div className="siara-admin-panel-head">
                <h3>{cat.title}</h3>
                <Link
                  to={`/services/${cat.slug}`}
                  className="siara-admin-link-btn"
                >
                  Open Page ↗
                </Link>
              </div>
              <p className="text-muted mb-15" style={{ fontSize: "13.5px" }}>
                {cat.description}
              </p>
              <ul className="siara-cat-included-list">
                {cat.services.map((s) => (
                  <li key={s.key}>
                    <Icon name="check" />
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AdminServices;
