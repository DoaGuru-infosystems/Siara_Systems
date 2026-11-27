# SIARASYSTEMS — PROJECT RULES (v4, ADINA TEMPLATE BASE)

This is the permanent rulebook for the Siarasystems corporate website. It must be consulted and followed throughout development.

## 1. Project Overview
- **Name:** Siarasystems (wordmark lowercase "siara" + "systems")
- **Tagline:** We Build. We Grow. We Transform.
- **Scope:** 7 pages (`/`, `/about`, `/services`, `/services/technology-ai`, `/services/creative-media`, `/portfolio`, `/contact`) + 404 fallback.
- **Services:** Exactly 15 services in 2 categories: Technology & AI (8) and Creative & Media (7).
- **Base:** Adina React Template (`HomeFour` layout on Home).

## 2. Dependencies & Stack
- **Framework:** React 18, Vite, Bootstrap 5, WOW.js, animate.css, Swiper, slick-carousel.
- **Banned Dependencies:** Tailwind CSS, Framer Motion, Lucide, GSAP, Lenis, or any new smooth-scroll/animation libraries without explicit approval.
- **Icons:** Template icon fonts during development; to be replaced with Font Awesome Free before production. Font Awesome Pro files must not go to production.

## 3. Folder Structure & Data Architecture
- `src/data/`: Single source of truth for all structured content (`services.js`, `navigation.js`, `contact.js`, etc.).
- `src/components/`: Template components, grouped by purpose.
- `src/pages/`: Page entry points.
- `src/layouts/`: Shared `Layout.jsx` wrapping Navbar, MobileMenu, Footer, Breadcrumb, and FloatingContact.
- `src/assets/`: Template CSS, JS plugins, fonts, and images.

## 4. Design & Branding Rules
- Use only the template's existing palette via its CSS variables (e.g. `--td-common-bg`, `--td-theme-primary`, `--td-grey-1`, dark slate `#223035`).
- Light content areas with dark slate bands. No dark mode.
- No new colors, accent colors, gradients, or violet glows.
- Typography: template fonts only (Manrope, Poppins, Inter).

## 5. Navigation & Layout Requirements
- **Header 4:** Clean top bar (hours & email), wordmark logo ("siara" bold + "systems" regular), "Let's Talk" button.
- **Desktop MegaMenu:** 2 columns (Technology & AI 8, Creative & Media 7), category headers, dynamic counts, bottom strip ("View all 15 services" & "Let's Talk"). Keyboard accessible (Escape closes).
- **Mobile Menu:** Off-canvas with 2-level accordion for Services. Scrollable internally so buttons are never pushed off-screen.
- **Footer 4:** Siarasystems branding, tagline, 2 service category links, company links, contact details, newsletter form, copyright.
- **Floating Buttons:** WhatsApp (with soft pulse ring) and Call buttons fixed on bottom-right, hidden while mobile drawer is open.

## 6. Placeholder Policy
- No invented company statistics, client logos, testimonials, or results.
- Unverified items must be flagged as sample content.
- Contact details use placeholder numbers and email with explicit code comments.

## 7. Accessibility, SEO & Quality Standard
- Semantic HTML landmarks (`header`, `nav`, `main`, `footer`).
- `aria-label`, `aria-expanded`, and visible focus rings on interactive elements.
- Unique document title and meta description per route.
- Responsive validation across 1440px, 1280px, 768px, 390px, and 360px with zero horizontal overflow.
- `npm run build` must compile with 0 errors.
