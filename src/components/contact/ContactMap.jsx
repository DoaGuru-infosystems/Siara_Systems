import React from "react";
import mapBg from "../../assets/img/brands/map.png";

export const ContactMap = () => {
  return (
    <div className="td-map-area fix">
      <div className="container-fluid p-0">
        <div className="row">
          <div className="col-lg-12">
            <div
              className="td-contact-map-box p-relative d-flex align-items-center justify-content-center text-center"
              style={{
                minHeight: "380px",
                backgroundColor: "#20282d",
                color: "#ffffff",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Subtle background map silhouette */}
              <img
                src={mapBg}
                alt="map background"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  opacity: 0.12,
                  maxHeight: "320px",
                  pointerEvents: "none",
                }}
              />

              <div
                className="p-relative z-index-11 p-4"
                style={{ maxWidth: "560px" }}
              >
                <div
                  className="mb-20 mx-auto d-flex align-items-center justify-content-center"
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    fontSize: "1.4rem",
                  }}
                >
                  <i className="fa-light fa-location-dot"></i>
                </div>
                <span
                  className="badge px-3 py-1 mb-15"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    color: "#cbd5e1",
                    fontSize: "0.8rem",
                    letterSpacing: "1px",
                  }}
                >
                  LOCATION PLACEHOLDER
                </span>
                <h3
                  className="text-white mb-15"
                  style={{ fontSize: "1.6rem", fontWeight: 700 }}
                >
                  Where We Work
                </h3>
                <p
                  className="text-white-50 mb-25"
                  style={{ fontSize: "0.95rem", lineHeight: "1.6" }}
                >
                  Siarasystems Enterprise Park, Innovation Corridor, Tech Hub. Delivering remote and on-premise solutions globally.
                </p>
                <a
                  href="#"
                  className="btn btn-outline-light btn-sm px-4 py-2"
                  style={{
                    borderRadius: "20px",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                  }}
                >
                  <i className="fa-light fa-diamond-turn-right me-2"></i>
                  Get directions (Placeholder)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
