import React from "react";

/**
 * Lightweight inline SVG icon registry replacing Font Awesome Pro.
 * Accepts either a short icon name (e.g. "arrow-right") or a legacy FA class
 * string (e.g. "fa-light fa-code") and renders an accessible 1em SVG.
 */
const FILLED_ICONS = {
  "linkedin-in": (
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.25 8.22C14.43 8.22 13.53 9.22 13.06 9.95V8.5H9.69C9.73 9.48 9.69 19.5 9.69 19.5H13.06V13.36C13.06 13.02 13.09 12.69 13.19 12.45C13.46 11.78 14.07 11.09 15.11 11.09C16.45 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
  ),
  "facebook-f": (
    <path d="M14.5 13.5H17L18 9.5H14.5V7.5C14.5 6.47 14.5 5.5 16.5 5.5H18V2.14C17.67 2.1 16.44 2 15.14 2C12.43 2 10.5 3.66 10.5 6.7V9.5H7.5V13.5H10.5V22H14.5V13.5Z" />
  ),
  instagram: (
    <>
      <path d="M7.5 2H16.5C19.54 2 22 4.46 22 7.5V16.5C22 19.54 19.54 22 16.5 22H7.5C4.46 22 2 19.54 2 16.5V7.5C2 4.46 4.46 2 7.5 2ZM7.6 4C5.61 4 4 5.61 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4C18.39 20 20 18.39 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6ZM17.25 5.5C17.94 5.5 18.5 6.06 18.5 6.75C18.5 7.44 17.94 8 17.25 8C16.56 8 16 7.44 16 6.75C16 6.06 16.56 5.5 17.25 5.5ZM12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7ZM12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9Z" />
    </>
  ),
  twitter: (
    <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
  ),
  behance: (
    <path d="M9.6 11.4C10.5 10.9 11 10 11 8.9C11 6.8 9.4 5.8 7 5.8H2V18.2H7.2C9.8 18.2 11.4 16.9 11.4 14.5C11.4 13 10.7 11.9 9.6 11.4ZM4.4 7.7H6.6C7.8 7.7 8.5 8.2 8.5 9.2C8.5 10.2 7.8 10.7 6.6 10.7H4.4V7.7ZM6.8 16.3H4.4V12.6H6.9C8.2 12.6 8.9 13.2 8.9 14.4C8.9 15.7 8.1 16.3 6.8 16.3ZM19.4 7.3H14.6V8.8H19.4V7.3ZM17 9.9C14.1 9.9 12.3 11.9 12.3 14.3C12.3 16.9 14.1 18.5 17 18.5C19.2 18.5 20.7 17.5 21.3 15.7H19C18.7 16.4 18 16.8 17.1 16.8C15.6 16.8 14.8 15.9 14.7 14.7H21.5C21.7 11.8 20.1 9.9 17 9.9ZM14.8 13.2C15 12.1 15.8 11.4 17 11.4C18.2 11.4 18.9 12.1 19.1 13.2H14.8Z" />
  ),
  play: <path d="M7 4.5V19.5L19 12L7 4.5Z" />,
  pause: (
    <>
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </>
  ),
  diamond: <path d="M12 3L21 12L12 21L3 12L12 3Z" />,
  star: (
    <path d="M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.4L12 17.3L6.2 20.4L7.3 13.9L2.6 9.3L9.1 8.4L12 2.5Z" />
  ),
};

const STROKE_ICONS = {
  "arrow-right": (
    <>
      <path d="M5 12H19" />
      <path d="M13 6L19 12L13 18" />
    </>
  ),
  "arrow-left": (
    <>
      <path d="M19 12H5" />
      <path d="M11 6L5 12L11 18" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 5V19" />
      <path d="M6 13L12 19L18 13" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17L17 7" />
      <path d="M8 7H17V16" />
    </>
  ),
  "angle-right": <path d="M9 6L15 12L9 18" />,
  "angle-down": <path d="M6 9L12 15L18 9" />,
  "angle-up": <path d="M6 15L12 9L18 15" />,
  "arrow-trend-up": (
    <>
      <path d="M3 17L9 11L13 15L21 7" />
      <path d="M15 7H21V13" />
    </>
  ),
  "arrows-rotate": (
    <>
      <path d="M21 12A9 9 0 0 0 6 5.3L3 8" />
      <path d="M3 3V8H8" />
      <path d="M3 12A9 9 0 0 0 18 18.7L21 16" />
      <path d="M16 16H21V21" />
    </>
  ),
  "arrows-split-up-and-left": (
    <>
      <path d="M12 20V9" />
      <path d="M12 9L6 3" />
      <path d="M6 8V3H11" />
      <path d="M12 9L18 3" />
      <path d="M13 3H18V8" />
    </>
  ),
  check: <path d="M5 13L9.5 17.5L19 7" />,
  plus: (
    <>
      <path d="M12 5V19" />
      <path d="M5 12H19" />
    </>
  ),
  minus: <path d="M5 12H19" />,
  times: (
    <>
      <path d="M6 6L18 18" />
      <path d="M18 6L6 18" />
    </>
  ),
  xmark: (
    <>
      <path d="M6 6L18 18" />
      <path d="M18 6L6 18" />
    </>
  ),
  "magnifying-glass": (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20L16.2 16.2" />
    </>
  ),
  "magnifying-glass-chart": (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="M20 20L15.6 15.6" />
      <path d="M8 13V10" />
      <path d="M10.5 13V8" />
      <path d="M13 13V11" />
    </>
  ),
  "magnifying-glass-dollar": (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="M20 20L15.6 15.6" />
      <path d="M10.5 7V14" />
      <path d="M12.5 8.5C12.5 7.9 11.6 7.5 10.5 7.5C9.4 7.5 8.5 7.9 8.5 8.7C8.5 9.5 9.5 9.8 10.5 10C11.5 10.2 12.5 10.6 12.5 11.4C12.5 12.2 11.6 12.7 10.5 12.7C9.4 12.7 8.5 12.2 8.5 11.5" />
    </>
  ),
  "circle-check": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5L11 15L15.8 9.5" />
    </>
  ),
  "circle-exclamation": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8V13" />
      <circle cx="12" cy="16.5" r="0.6" fill="currentColor" />
    </>
  ),
  "circle-info": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11V16" />
      <circle cx="12" cy="8" r="0.6" fill="currentColor" />
    </>
  ),
  "shield-check": (
    <>
      <path d="M12 3L4 6.5V11.5C4 16.5 7.4 20.3 12 21.5C16.6 20.3 20 16.5 20 11.5V6.5L12 3Z" />
      <path d="M9 12L11 14L15.5 9.5" />
    </>
  ),
  "badge-check": (
    <>
      <path d="M12 2.5L14.5 4.2L17.5 4.2L18.5 7L21 8.8L20.5 11.8L21.5 14.5L19.5 16.7L18.8 19.6L15.8 20.1L13.5 22L10.5 20.8L7.5 21.5L5.5 19.2L2.8 18L3 15L1.8 12.3L3.5 9.8L3.6 6.8L6.4 5.7L8.2 3.3L11.2 3.8L12 2.5Z" />
      <path d="M8.5 12.2L11 14.7L15.8 9.5" />
    </>
  ),
  phone: (
    <path d="M22 16.92V19.92C22 20.48 21.56 20.93 21 20.99C20.57 21.03 20.14 21.05 19.72 21.05C10.48 21.05 3 13.57 3 4.33C3 3.91 3.02 3.48 3.06 3.05C3.12 2.49 3.57 2.05 4.13 2.05H7.13C7.64 2.05 8.07 2.43 8.13 2.94C8.22 3.74 8.41 4.52 8.7 5.26C8.84 5.62 8.74 6.03 8.46 6.3L7.02 7.74C8.44 10.51 10.69 12.76 13.46 14.18L14.9 12.74C15.17 12.46 15.58 12.36 15.94 12.5C16.68 12.79 17.46 12.98 18.26 13.07C18.77 13.13 19.15 13.56 19.15 14.07L22 16.92Z" />
  ),
  "phone-volume": (
    <>
      <path d="M20 16.5V19.5C20 20.05 19.55 20.5 19 20.5C10.72 20.5 4 13.78 4 5.5C4 4.95 4.45 4.5 5 4.5H8C8.5 4.5 8.92 4.86 8.99 5.35C9.1 6.13 9.3 6.89 9.59 7.61C9.72 7.94 9.63 8.32 9.37 8.58L8.1 9.85C9.35 12.24 11.26 14.15 13.65 15.4L14.92 14.13C15.18 13.87 15.56 13.78 15.89 13.91C16.61 14.2 17.37 14.4 18.15 14.51C18.64 14.58 19 15 19 15.5L20 16.5Z" />
      <path d="M15 5C17.2 5 19 6.8 19 9" />
      <path d="M15 8C15.6 8 16 8.4 16 9" />
    </>
  ),
  envelope: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7L12 13L21 7" />
    </>
  ),
  "envelope-open": (
    <>
      <path d="M3 9L12 3L21 9V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V9Z" />
      <path d="M3 9L12 15L21 9" />
    </>
  ),
  "envelope-open-text": (
    <>
      <path d="M3 9L12 3L21 9V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V9Z" />
      <path d="M3 9L12 15L21 9" />
      <path d="M8 10H16" />
    </>
  ),
  "location-dot": (
    <>
      <path d="M12 21C12 21 18 15.2 18 10A6 6 0 1 0 6 10C6 15.2 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7V12L15.5 14" />
    </>
  ),
  comments: (
    <>
      <path d="M21 14C21 15.1 20.1 16 19 16H8L4 20V6C4 4.9 4.9 4 6 4H19C20.1 4 21 4.9 21 6V14Z" />
      <path d="M8 9H16" />
      <path d="M8 12H13" />
    </>
  ),
  house: (
    <>
      <path d="M3 10.5L12 3L21 10.5V20C21 20.6 20.6 21 20 21H14.5V15H9.5V21H4C3.4 21 3 20.6 3 20V10.5Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12H21" />
      <path d="M12 3C14.5 5.5 15.8 8.7 15.8 12C15.8 15.3 14.5 18.5 12 21C9.5 18.5 8.2 15.3 8.2 12C8.2 8.7 9.5 5.5 12 3Z" />
    </>
  ),
  code: (
    <>
      <path d="M8 8L3 12L8 16" />
      <path d="M16 8L21 12L16 16" />
      <path d="M14 5L10 19" />
    </>
  ),
  "laptop-code": (
    <>
      <rect x="4" y="4" width="16" height="11" rx="1.5" />
      <path d="M2 18H22" />
      <path d="M9.5 8.5L7.5 10L9.5 11.5" />
      <path d="M14.5 8.5L16.5 10L14.5 11.5" />
    </>
  ),
  microchip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <rect x="10" y="10" width="4" height="4" />
      <path d="M9 3V7M15 3V7M9 17V21M15 17V21M3 9H7M3 15H7M17 9H21M17 15H21" />
    </>
  ),
  "microchip-ai": (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="M9 3V7M15 3V7M9 17V21M15 17V21M3 9H7M3 15H7M17 9H21M17 15H21" />
    </>
  ),
  "brain-circuit": (
    <>
      <path d="M9.5 4A3.5 3.5 0 0 0 6 7.5C4.5 8 3.5 9.4 3.5 11C3.5 12.6 4.4 13.9 5.7 14.5C5.5 15.9 6.3 17.3 7.6 18C8.3 19.2 9.6 20 11 20H12V4H9.5Z" />
      <path d="M12 4H14.5A3.5 3.5 0 0 1 18 7.5C19.5 8 20.5 9.4 20.5 11C20.5 12.6 19.6 13.9 18.3 14.5C18.5 15.9 17.7 17.3 16.4 18C15.7 19.2 14.4 20 13 20H12" />
      <circle cx="9" cy="10" r="1" />
      <circle cx="15" cy="14" r="1" />
    </>
  ),
  cloud: (
    <path d="M6.5 19H17.5C19.7 19 21.5 17.2 21.5 15C21.5 13 20 11.3 18.1 11C17.6 7.6 14.7 5 11.2 5C7.4 5 4.3 8 4.2 11.8C2.9 12.5 2 13.9 2 15.5C2 17.4 4 19 6.5 19Z" />
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="1.5" />
      <rect x="3" y="13" width="18" height="7" rx="1.5" />
      <circle cx="7" cy="7.5" r="0.8" fill="currentColor" />
      <circle cx="7" cy="16.5" r="0.8" fill="currentColor" />
    </>
  ),
  "mobile-screen-button": (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2" />
      <path d="M11 18H13" />
    </>
  ),
  "diagram-project": (
    <>
      <rect x="3" y="4" width="6" height="5" rx="1" />
      <rect x="15" y="4" width="6" height="5" rx="1" />
      <rect x="9" y="15" width="6" height="5" rx="1" />
      <path d="M9 6.5H15" />
      <path d="M6 9V12.5H12V15" />
    </>
  ),
  "layer-group": (
    <>
      <path d="M12 3L3 8L12 13L21 8L12 3Z" />
      <path d="M3 12.5L12 17.5L21 12.5" />
      <path d="M3 17L12 22L21 17" />
    </>
  ),
  cube: (
    <>
      <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" />
      <path d="M12 12L20 7" />
      <path d="M12 12V21.5" />
      <path d="M12 12L4 7" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5C3 18 3 21 3 21C3 21 6 21 7.5 19.5C8.3 18.7 8.3 17.3 7.5 16.5C6.7 15.7 5.3 15.7 4.5 16.5Z" />
      <path d="M12 15L9 12C10.5 7.5 14.5 4 20.5 3.5C20 9.5 16.5 13.5 12 15Z" />
      <circle cx="15" cy="9" r="1.3" />
    </>
  ),
  "rocket-launch": (
    <>
      <path d="M4.5 16.5C3 18 3 21 3 21C3 21 6 21 7.5 19.5C8.3 18.7 8.3 17.3 7.5 16.5C6.7 15.7 5.3 15.7 4.5 16.5Z" />
      <path d="M12 15L9 12C10.5 7.5 14.5 4 20.5 3.5C20 9.5 16.5 13.5 12 15Z" />
      <circle cx="15" cy="9" r="1.3" />
    </>
  ),
  bullhorn: (
    <>
      <path d="M18 5L7 9H4C3.4 9 3 9.4 3 10V14C3 14.6 3.4 15 4 15H7L18 19V5Z" />
      <path d="M7 15L8.5 20H11L9.5 15" />
      <path d="M21 10.5V13.5" />
    </>
  ),
  "bullseye-arrow": (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <path d="M16 8L20.5 3.5" />
      <path d="M17.5 3.5H20.5V6.5" />
    </>
  ),
  "chart-line-up": (
    <>
      <path d="M4 19V5" />
      <path d="M4 19H20" />
      <path d="M7 15L11 11L14.5 13.5L20 7.5" />
      <path d="M16 7.5H20V11.5" />
    </>
  ),
  "chart-mixed": (
    <>
      <path d="M4 19H20" />
      <path d="M6 19V14" />
      <path d="M12 19V11" />
      <path d="M18 19V13" />
      <path d="M5 9L10 5L14 8L20 4" />
    </>
  ),
  magnet: (
    <>
      <path d="M6 4V12A6 6 0 0 0 18 12V4" />
      <path d="M6 4H9V12A3 3 0 0 0 15 12V4H18" />
      <path d="M6 8H9" />
      <path d="M15 8H18" />
    </>
  ),
  "share-nodes": (
    <>
      <circle cx="18" cy="5.5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="18.5" r="2.5" />
      <path d="M8.2 10.8L15.8 6.7" />
      <path d="M8.2 13.2L15.8 17.3" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5L15.5 8.5Z" />
    </>
  ),
  "chess-queen": (
    <>
      <path d="M5 19H19" />
      <path d="M6 16L4 8L9 11L12 6L15 11L20 8L18 16H6Z" />
    </>
  ),
  handshake: (
    <>
      <path d="M11 17L6 12L9 9L12 11L16 8L20 12L14 17" />
      <path d="M3 10L6 13" />
      <path d="M21 10L18 13" />
    </>
  ),
  "file-lines": (
    <>
      <path d="M14 3H6C4.9 3 4 3.9 4 5V19C4 20.1 4.9 21 6 21H18C19.1 21 20 20.1 20 19V9L14 3Z" />
      <path d="M14 3V9H20" />
      <path d="M8 13H16" />
      <path d="M8 17H13" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3C7 3 3 7 3 12C3 16.5 6.5 20 11 20C12.2 20 13 19.2 13 18C13 17.4 12.7 16.9 12.4 16.5C12.1 16.1 12 15.6 12.3 15.2C12.6 14.8 13.1 14.5 13.8 14.5H16C18.8 14.5 21 12.3 21 9.5C21 5.9 17 3 12 3Z" />
      <circle cx="8" cy="10" r="1" fill="currentColor" />
      <circle cx="11.5" cy="7.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="8.5" r="1" fill="currentColor" />
    </>
  ),
  "pen-nib": (
    <>
      <path d="M12 19L19 12L21 14L14 21L12 19Z" />
      <path d="M18 13L16.5 5.5L3 2L6.5 15.5L14 17L18 13Z" />
      <path d="M3 2L10.5 9.5" />
      <circle cx="11.5" cy="10.5" r="1.2" />
    </>
  ),
  "bezier-curve": (
    <>
      <circle cx="5" cy="17" r="2" />
      <circle cx="19" cy="17" r="2" />
      <circle cx="12" cy="7" r="2" />
      <path d="M5 15C5 10 8 7 10 7" />
      <path d="M19 15C19 10 16 7 14 7" />
      <path d="M5 7H10M14 7H19" />
    </>
  ),
  camera: (
    <>
      <path d="M4 7H7L9 4.5H15L17 7H20C21.1 7 22 7.9 22 9V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V9C2 7.9 2.9 7 4 7Z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 4V20M17 4V20M3 8H7M3 16H7M17 8H21M17 16H21M3 12H21" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3L13.6 7.4L18 9L13.6 10.6L12 15L10.4 10.6L6 9L10.4 7.4L12 3Z" />
      <path d="M18 15L18.9 17.1L21 18L18.9 18.9L18 21L17.1 18.9L15 18L17.1 17.1L18 15Z" />
    </>
  ),
  "wand-magic-sparkles": (
    <>
      <path d="M4 20L15 9" />
      <path d="M13 7L17 11" />
      <path d="M17 3L17.8 5.2L20 6L17.8 6.8L17 9L16.2 6.8L14 6L16.2 5.2L17 3Z" />
    </>
  ),
  whatsapp: (
    <>
      <path
        d="M12.004 2c-5.518 0-9.998 4.476-9.998 9.993 0 1.763.458 3.484 1.328 5.002L2 22l5.132-1.347c1.472.802 3.125 1.226 4.872 1.226 5.517 0 9.997-4.477 9.997-9.994C22.001 6.476 17.521 2 12.004 2z"
        fill="currentColor"
        stroke="none"
      />
      <path
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.08-.297-.15-1.255-.463-2.39-1.48-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"
        fill="var(--td-common-white, #fff)"
        stroke="none"
      />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4C2.9 15 2 14.1 2 13V4C2 2.9 2.9 2 4 2H13C14.1 2 15 2.9 15 4V5" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6H21" />
      <path d="M8 6V4C8 3.4 8.4 3 9 3H15C15.6 3 16 3.4 16 4V6" />
      <path d="M19 6L18 20C17.9 20.6 17.5 21 16.9 21H7.1C6.5 21 6.1 20.6 6 20L5 6" />
    </>
  ),
};

function resolveIconName(rawName) {
  if (!rawName) return "";
  const tokens = rawName.trim().split(/\s+/);
  for (let i = tokens.length - 1; i >= 0; i -= 1) {
    const t = tokens[i];
    if (
      t.startsWith("fa-") &&
      ![
        "fa-light",
        "fa-regular",
        "fa-solid",
        "fa-brands",
        "fa-thin",
        "fa-sharp",
        "fa-fw",
        "fa-2x",
        "fa-lg",
      ].includes(t)
    ) {
      return t.slice(3);
    }
  }
  return rawName.trim();
}

export const Icon = ({
  name,
  className = "",
  size = "1em",
  strokeWidth = 1.75,
  style,
  ...props
}) => {
  const iconKey = resolveIconName(name);
  const isFilled = Boolean(FILLED_ICONS[iconKey]);
  const content = FILLED_ICONS[iconKey] || STROKE_ICONS[iconKey] || STROKE_ICONS["arrow-right"];

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={isFilled ? undefined : strokeWidth}
      strokeLinecap={isFilled ? undefined : "round"}
      strokeLinejoin={isFilled ? undefined : "round"}
      aria-hidden="true"
      className={`siara-icon ${className}`.trim()}
      style={{
        width: size,
        height: size,
        display: "inline-block",
        verticalAlign: "-0.125em",
        flexShrink: 0,
        ...style,
      }}
      {...props}
    >
      {content}
    </svg>
  );
};

export default Icon;
