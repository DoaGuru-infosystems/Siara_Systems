# SIARASYSTEMS — LAUNCH BLOCKERS REGISTRY

> **PRE-LAUNCH CHECKLIST**
> This document tracks remaining tasks that must be resolved before publishing this website to a production environment.
> Cross-references:
> - Detailed asset slots & copy: [PLACEHOLDERS.md](file:///d:/office%20work/siarasystem/siarasytemsite/PLACEHOLDERS.md)
> - Icon migration record: [ICONS_TO_REPLACE.md](file:///d:/office%20work/siarasystem/siarasytemsite/ICONS_TO_REPLACE.md)

---

## 1. Completed Integrations (Resolved)
- **Home Page & Contact Page Inquiry Forms (`ContactThree.jsx`, `ContactFour.jsx`, `ContactForm.jsx`):** Connected to `POST /api/contacts` via `client/src/api/contactService.js`, with honeypot (`website`), rate limiting (`contactRateLimiter.js`), shared catalog validation (`shared/serviceCatalog.js`), and Admin Inbox management (`/admin/inquiries`).
- **Category Page Sidebar Form (`CategoryPage.jsx`):** Commented out / removed in favor of the dedicated `/contact` flow.
- **Blog CMS & Public Blog (`/blog`, `/blog/:slug`, `/admin/blog`):** Connected to `/api/blogs` and `/api/blogs/public` with JWT auth, TipTap editor, SEO fields, and `.svg`/`.webp` cover image uploads.
- **Font Awesome Pro Icon Migration:** Completed — replaced with custom inline SVG icons in `client/src/components/common/Icon.jsx`.

---

## 2. Remaining Backend / Form Integrations
1. **Newsletter Subscription Form (`client/src/components/subscribe/SubscribeOne.jsx`, `client/src/components/footers/FooterFour.jsx`):**
   - Currently runs client-side simulation (`FORM_DEMO_NOTICE`).
   - Needs: Email subscription endpoint or ESP integration (e.g. Mailchimp, SendGrid, or database table).

---

## 3. Contact Credentials & Company Information
All contact references in `client/src/data/contact.js` are currently non-functional placeholders:
- **Phone Numbers:** Replace `+00 000 000 0000` with operational business lines in `phone.raw` and `phone.display`.
- **WhatsApp:** Replace `000000000000` with an active WhatsApp Business number.
- **Email Address:** Replace `contact@example.com` with official support/sales email addresses.
- **Office Physical Addresses:** Replace placeholder address strings (`Primary Hub`, `Digital Operations`) with verified registered business locations.
- **Social Media Links:** Replace all `#` placeholder links across Header, Hero, Footer, Team, and About with active company social profile URLs.

---

## 4. Sample Data & Placeholders
The following sections contain clearly labelled sample copy and must be substituted with verified company data:
- **Team & Advisors (`client/src/data/team.js`, `client/src/data/about.js`):** Replace sample specialists and advisory board slots with real team names, titles, and headshots.
- **Testimonials (`client/src/data/testimonials.js`):** Replace sample review cards with authorized client testimonials.
- **Portfolio Case Studies (`client/src/data/portfolio.js`):** Replace sample case studies with real client-approved projects.
- **Partner & Client Network (`client/src/data/about.js`):** Replace sample partner slots with authorized partner/client marks.
- **Careers Openings (`client/src/data/careers.js`):** Replace sample job openings and connect application modal to a backend endpoint if hiring goes live.

---

## 5. Production Imagery & Media Assets
- **Priority Batch 1 & Studio/Advisory Updates:** Applied with optimized `.webp` imagery. See [IMAGE_CREDITS.md](file:///d:/office%20work/siarasystem/siarasytemsite/IMAGE_CREDITS.md).
- **Remaining Production Imagery:** Replace remaining sample portfolio, team/client marks, and office photos where needed. See [PLACEHOLDERS.md](file:///d:/office%20work/siarasystem/siarasytemsite/PLACEHOLDERS.md).

---

## 6. Hosting, Environment & Server Rewrites
- **SPA Rewrite:** Configure production reverse proxy / web server (Nginx, Caddy, etc.) so non-API frontend routes (`* -> client/dist/index.html`) resolve without 404 errors on refresh.
- **API & Uploads Proxy:** Route `/api/*` and `/uploads/*` to the Node/Express backend (`server/`), and configure production `CORS` origin, `JWT_SECRET`, `NODE_ENV=production`, and MySQL credentials in `server/.env`.
