import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "../../components/common/Icon";
import { serviceCategories } from "../../data/services";

export const AdminServices = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="row g-4">
        {serviceCategories.map((cat) => (
          <div key={cat.slug} className="col-md-6">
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
                  <li key={s.slug}>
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
