import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Icon } from "../common/Icon";

const mapHubs = [
  {
    id: "na",
    region: "North America",
    role: "Client Strategy & Product Delivery (Sample)",
    note: "Remote collaboration aligned with EST / PST business hours.",
    top: "34.4%",
    left: "21.5%",
  },
  {
    id: "eu",
    region: "Europe",
    role: "Digital Platforms & Consulting (Sample)",
    note: "Cross-functional engineering and brand systems support.",
    top: "28.8%",
    left: "49.5%",
  },
  {
    id: "me",
    region: "Middle East",
    role: "Enterprise Automation & Growth (Sample)",
    note: "Workflow automation, AI agents, and performance marketing.",
    top: "42.7%",
    left: "58.2%",
  },
  {
    id: "sa",
    region: "South Asia",
    role: "Core Engineering & Creative Studio (Sample)",
    note: "Primary software development, AI, and media production hub.",
    top: "46.9%",
    left: "69%",
  },
  {
    id: "apac",
    region: "Asia-Pacific",
    role: "Cloud & SaaS Scaling (Sample)",
    note: "Flexible remote delivery across APAC time zones.",
    top: "65.6%",
    left: "82%",
  },
];

export const MapOne = () => {
  const [activeHubId, setActiveHubId] = useState("sa");
  const prefersReducedMotion = useReducedMotion();
  const activeHub = mapHubs.find((h) => h.id === activeHubId) || mapHubs[0];

  return (
    <section className="siara-map-section pt-130 pb-100">
      <div className="container">
        {/* Header Row */}
        <div className="row justify-content-between align-items-end mb-50 g-4">
          <div className="col-lg-6">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                REMOTE &amp; GLOBAL DELIVERY · SAMPLE MAP
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Where We{" "}
              <span className="siara-about-headline-accent">Work</span>.
            </h2>
          </div>

          <div className="col-lg-6">
            <div className="siara-map-header-right">
              <p className="siara-map-lead mb-20">
                Location and regional coverage details below are sample placeholders. Verified operational hubs and office addresses will be updated as regional centers are finalized.
              </p>
              <Link to="/contact" className="td-btn td-btn-border">
                Connect With Our Team
                <Icon name="arrow-right" className="ms-2" />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Map Stage */}
        <motion.div
          className="siara-map-card"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Region Filter Pills */}
          <div className="siara-map-pills-bar" role="tablist" aria-label="Sample Delivery Regions">
            {mapHubs.map((hub) => {
              const isActive = hub.id === activeHubId;
              return (
                <button
                  key={hub.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`siara-map-region-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveHubId(hub.id)}
                  onMouseEnter={() => setActiveHubId(hub.id)}
                >
                  <span className="siara-map-pill-dot" aria-hidden="true"></span>
                  <span>{hub.region}</span>
                </button>
              );
            })}
          </div>

          {/* Theme-Compatible Vector World Map */}
          <div className="siara-map-canvas">
            <svg
              className="siara-map-svg"
              viewBox="0 0 1000 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Siarasystems global operations sample world map"
            >
              <defs>
                <pattern id="siaraMapDots" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.1" fill="#2b3740" />
                </pattern>
                <radialGradient id="siaraMapGlow" cx="69%" cy="47%" r="48%">
                  <stop offset="0%" stopColor="#0b8a7b" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0b8a7b" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Subtle Dotted Grid & Ambient Teal Glow */}
              <rect width="1000" height="480" fill="url(#siaraMapDots)" />
              <rect width="1000" height="480" fill="url(#siaraMapGlow)" />

              {/* Stylized Vector Continents (Dark Slate Theme) */}
              <g fill="#26323a" stroke="#364651" strokeWidth="1.2" strokeLinejoin="round">
                {/* North America */}
                <path d="M98 110 L145 78 L225 74 L285 96 L312 128 L280 158 L256 172 L240 205 L218 225 L196 220 L185 202 L160 190 L140 165 L108 145 Z" />
                {/* Greenland */}
                <path d="M318 46 L378 38 L402 68 L368 96 L328 84 Z" />
                {/* South America */}
                <path d="M242 246 L290 250 L330 284 L322 332 L292 378 L270 422 L248 416 L246 364 L232 308 L228 268 Z" />
                {/* Europe */}
                <path d="M438 118 L475 88 L536 82 L568 102 L556 135 L528 152 L495 158 L462 152 L438 142 Z" />
                {/* UK & Ireland */}
                <path d="M424 106 L436 102 L438 122 L422 124 Z" />
                {/* Africa */}
                <path d="M442 182 L505 174 L552 195 L574 238 L560 286 L532 342 L502 370 L478 352 L468 302 L442 262 L424 222 Z" />
                {/* Madagascar */}
                <path d="M578 312 L590 308 L586 344 L574 340 Z" />
                {/* Asia & Middle East */}
                <path d="M564 102 L658 84 L772 90 L852 114 L874 148 L842 178 L802 188 L774 224 L744 246 L706 256 L682 238 L652 242 L618 228 L584 224 L562 195 L574 162 L554 136 Z" />
                {/* Japan */}
                <path d="M862 156 L878 148 L884 172 L866 184 Z" />
                {/* Indonesia / Maritime SE Asia */}
                <path d="M744 274 L786 270 L818 282 L796 296 L752 290 Z" />
                {/* Australia */}
                <path d="M776 312 L842 302 L878 328 L874 366 L836 384 L790 374 L768 344 Z" />
                {/* New Zealand */}
                <path d="M902 368 L918 358 L922 384 L904 392 Z" />
              </g>

              {/* Dashed Hub Connection Arcs */}
              <g
                stroke="#0b8a7b"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                strokeLinecap="round"
                opacity="0.55"
              >
                <path d="M690 225 Q452 115 215 165" />
                <path d="M690 225 Q592 148 495 138" />
                <path d="M690 225 Q636 208 582 205" />
                <path d="M690 225 Q765 258 820 315" />
              </g>
            </svg>

            {/* Interactive Hub Pins */}
            {mapHubs.map((hub) => {
              const isActive = hub.id === activeHubId;
              return (
                <button
                  key={hub.id}
                  type="button"
                  className={`siara-map-pin ${isActive ? "is-active" : ""}`}
                  style={{ top: hub.top, left: hub.left }}
                  onClick={() => setActiveHubId(hub.id)}
                  onMouseEnter={() => setActiveHubId(hub.id)}
                  aria-label={`Inspect ${hub.region}`}
                  aria-pressed={isActive}
                >
                  <span className="siara-map-pin-ring" aria-hidden="true"></span>
                  <span className="siara-map-pin-core" aria-hidden="true"></span>
                  <span className="siara-map-pin-label">{hub.region}</span>
                </button>
              );
            })}
          </div>

          {/* Active Region Info Strip */}
          <div className="siara-map-info-bar">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHub.id}
                className="siara-map-info-content"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? {} : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="siara-map-info-left">
                  <span className="siara-map-info-badge">{activeHub.region}</span>
                  <div>
                    <div className="siara-map-info-role">{activeHub.role}</div>
                    <div className="siara-map-info-note">{activeHub.note}</div>
                  </div>
                </div>

                <Link to="/contact" className="siara-map-info-link">
                  <span>Inquire for this region</span>
                  <Icon name="arrow-right" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MapOne;
