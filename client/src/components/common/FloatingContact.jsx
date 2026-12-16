import React from "react";
import { contactConfig } from "../../data/contact";
import { Icon } from "./Icon";

/**
 * FloatingContact Component:
 * - Stacked WhatsApp (top) & Call (bottom) round 48px buttons
 * - Two-tone WhatsApp SVG with soft pulse ring
 * - Pure CSS tooltips on desktop hover
 * - Hidden when mobile drawer is open to prevent UI overlap
 */
export const FloatingContact = () => {
  const whatsappHref = `https://wa.me/${contactConfig.whatsapp.raw}?text=${encodeURIComponent(
    contactConfig.whatsapp.prefilledMessage
  )}`;
  const phoneHref = `tel:${contactConfig.phone.raw}`;

  return (
    <aside className="siara-floating-container" aria-label="Quick Contact Channels">
      {/* 1. WhatsApp Button */}
      <div className="siara-floating-btn-wrap">
        <span className="siara-floating-tooltip">Chat on WhatsApp</span>
        <div className="siara-pulse-ring" aria-hidden="true" />
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="siara-floating-btn whatsapp-btn"
          aria-label="Chat with Siarasystems on WhatsApp"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M12.004 2c-5.518 0-9.998 4.476-9.998 9.993 0 1.763.458 3.484 1.328 5.002L2 22l5.132-1.347c1.472.802 3.125 1.226 4.872 1.226 5.517 0 9.997-4.477 9.997-9.994C22.001 6.476 17.521 2 12.004 2z"
              fill="currentColor"
            />
            <path
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.08-.297-.15-1.255-.463-2.39-1.48-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"
              fill="#FFFFFF"
            />
          </svg>
        </a>
      </div>

      {/* 2. Direct Call Button */}
      <div className="siara-floating-btn-wrap">
        <span className="siara-floating-tooltip">Call Siarasystems</span>
        <a
          href={phoneHref}
          className="siara-floating-btn call-btn"
          aria-label="Call Siarasystems"
        >
          <Icon name="phone" style={{ fontSize: "18px" }} />
        </a>
      </div>
    </aside>
  );
};

export default FloatingContact;
