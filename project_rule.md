# SIARASYSTEMS — PROJECT RULES

This is the permanent rulebook for the Siarasystems corporate website and full-stack platform. It must be consulted and followed throughout development.

## 1. Project Overview
- **Name:** Siarasystems (wordmark lowercase `"siara"` bold + `"systems"` regular)
- **Tagline:** We Build. We Grow. We Transform.
- **Public Routes:**
  - `/` (Home — `HomeFour`)
  - `/about` (About Us)
  - `/services` (Services overview + directory)
  - `/services/:categorySlug` (4 division pages: `technology-ai`, `digital-marketing-growth`, `creative-media`, `business-consulting`)
  - `/portfolio` (Portfolio & Case Studies)
  - `/blog` & `/blog/:slug` (Live published blog articles from backend API)
  - `/careers` (Openings — linked in Footer)
  - `/contact` (Contact & Inquiry page)
  - `*` (404 Error Page)
- **Auth & Admin Routes:**
  - `/login` (Admin Portal login)
  - `/admin`, `/admin/blog`, `/admin/inquiries`, `/admin/services` (Protected by HTTP-only JWT cookie session via `/api/auth/me`)
- **Services:** 33 services across 4 divisions:
  1. **Technology & AI** (8)
  2. **Digital Marketing & Growth** (10)
  3. **Creative & Media** (7)
  4. **Business Consulting** (8)

## 2. Dependencies & Stack
- **Frontend (`client/`):** React 18, Vite 5, React Router DOM 6, Bootstrap 5, Framer Motion, Swiper, Axios, TipTap (`@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-link`, `@tiptap/extension-highlight`, `@tiptap/extension-text-align`).
- **Backend (`server/`):** Node.js (ESM), Express 5, MySQL (`mysql2`), `jsonwebtoken` (HTTP-only JWT cookie sessions), `bcrypt`, `multer` + `sharp` (`.svg`/`.webp` image upload & 1200×750 WebP conversion), `express-rate-limit`, `cors`, `cookie-parser`, `dotenv`.
- **Banned Dependencies:** Tailwind CSS, Lucide, GSAP, Lenis, or heavy icon font packs (Font Awesome Pro files must not be included).
- **Icons:** Lightweight custom inline SVG component (`client/src/components/common/Icon.jsx`).

## 3. Folder Structure & Data Architecture
- **`shared/serviceCatalog.js`:** Single source of truth for `serviceCatalog`, `divisionNames`, and `CUSTOM_SERVICE` shared between `client/` and `server/` (re-exported by `server/constants/serviceCatalog.js`) so division/service labels never mismatch.
- **`client/src/api/`:** Shared Axios instance (`axios.js` with `baseURL: "/api"`, `withCredentials: true`) and API services (`contactService.js` with `submitContact()`).
- **`client/src/data/`:** Frontend structured content (`services.js`, `navigation.js`, `contact.js`, `blog.js`, `careers.js`, `portfolio.js`, `about.js`, etc.).
- **`client/src/components/`:** Reusable UI sections, including shared `contact/ContactForm.jsx` (`variant="home" | "contact"`, explicit `source` prop, honeypot `website` field) and `admin/` (`AdminLayout.jsx`, `RichTextEditor.jsx`).
- **`client/src/pages/`:** Lazy-loaded route entry points (`home/`, `about/`, `service/`, `portfolio/`, `blog/`, `careers/`, `contact/`, `auth/`, `admin/`, `error/`).
- **`client/src/layouts/`:** Shared `Layout.jsx` wrapping Header/Navbar, MobileMenu, Footer, Breadcrumb, and FloatingContact.
- **`client/src/assets/`:** Custom CSS (`siara-custom.css`, `main.css`, `spacing.css`), self-hosted `.woff2` fonts (Inter, Manrope, Poppins), and optimized `.webp` images.
- **`server/`:** `config/db.js`, `constants/`, `controllers/` (`authController.js`, `blogController.js`, `contactController.js`), `middleware/` (`authMiddleware.js`, `uploadBlogImage.js`, `contactRateLimiter.js`), `routes/`, `uploads/blogs/`, `seedAdmin.js`, and `server.js`.

## 4. Design & Branding Rules
- Use only the existing palette via CSS variables (`--td-common-bg`, `--td-theme-primary`, `--td-grey-1`, dark slate `#223035`, teal `#0b8a7b`).
- Light content areas with dark slate bands. No dark mode.
- No unapproved accent colors, gradients, or violet glows.
- Typography: self-hosted template fonts only (Manrope, Poppins, Inter).

## 5. Navigation, Forms & Security Requirements
- **Header (`HeaderFour`):** Clean top bar, wordmark logo (`"siara"` bold + `"systems"` regular), `"Let's Talk"` CTA button.
- **Desktop MegaMenu:** 4 divisions with dynamic service counts and anchor links (`/services/:categorySlug#:serviceSlug`), keyboard accessible (`Escape` closes).
- **Mobile Menu:** Off-canvas drawer with 2-level accordion for Services; scrollable internally.
- **Footer (`FooterFour`):** Siarasystems branding, tagline, division links, company links (including `/careers`), contact details, copyright.
- **Floating Buttons:** WhatsApp and Call buttons fixed on bottom-right, hidden while mobile drawer is open.
- **Contact Inquiries (`POST /api/contacts`):**
  - Home Page (`source: "home_page"`) and Contact Page (`source: "contact_page"`) share `ContactForm.jsx` and `submitContact()`.
  - Services Page (`ContactTwo.jsx`) links directly to `/contact` instead of duplicating a form.
  - Protected by `website` honeypot field, server-side catalog validation, and `contactRateLimiter`.
- **Blog Management (`/api/blogs`):**
  - Only one blog post may have `is_featured = true` at a time.
  - Cover images allow `.svg` and `.webp` only (`<= 500 KB`, `1200 × 750 px`).
  - SEO fields (`meta_title`, `meta_description` max 160 chars, `meta_keywords`) are required; URL slug is generated from `meta_title` (fallback `title`).
  - Public `/blog` consumes `GET /api/blogs/public` (published posts only).

## 6. Placeholder Policy
- No invented company statistics, client logos, testimonials, or results.
- Unverified/sample items must be flagged as sample content.
- Never expose admin passwords or seeded credentials anywhere in `client/` frontend code.

## 7. Accessibility, SEO & Quality Standard
- Semantic HTML landmarks (`header`, `nav`, `main`, `footer`).
- `aria-label`, `aria-expanded`, and visible focus rings on interactive elements.
- Unique document title and meta description per route.
- Responsive validation across `1440px`, `1280px`, `768px`, `390px`, and `360px` with zero horizontal overflow.
- `npm run build` inside `client/` must compile with 0 errors.
