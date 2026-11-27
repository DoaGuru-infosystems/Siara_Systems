# SIARASYSTEMS — LAUNCH BLOCKERS REGISTRY

> **CRITICAL PRE-LAUNCH CHECKLIST**
> This document lists all mandatory tasks that MUST be resolved before publishing this website to a production environment.
> Cross-references:
> - Detailed asset slots & copy: [PLACEHOLDERS.md](file:///d:/office%20work/siarasystem/siarasytemsite/PLACEHOLDERS.md)
> - Icon replacement inventory: [ICONS_TO_REPLACE.md](file:///d:/office%20work/siarasystem/siarasytemsite/ICONS_TO_REPLACE.md)

---

## 1. Backend Form Endpoints (Currently in Simulated Demo Mode)
All forms currently run client-side simulation and render the notice defined in `src/data/forms.js` (`Demo mode: this form is not connected yet.`).
Before launching, integrate real API endpoints, serverless functions, or CRM webhooks:

1. **Homepage Contact Form (`src/components/contact/ContactThree.jsx`)**:
   - Needs: Real email / lead routing API endpoint (e.g. POST `/api/contact` or webhook).
2. **Contact Page Free Quote Form (`src/components/contact/ContactFour.jsx`)**:
   - Needs: Quote dispatch endpoint capturing name, email, division select, and project specifications.
3. **Category Details Sticky Sidebar Form (`src/pages/service/CategoryPage.jsx`)**:
   - Needs: Contextual service inquiry handler with division metadata.
4. **Newsletter Subscription Form (`src/components/subscribe/SubscribeOne.jsx`)**:
   - Needs: Email subscription list integration (e.g. Mailchimp, SendGrid, or custom database).

---

## 2. Contact Credentials & Company Information
All contact references in `src/data/contact.js` are currently non-functional placeholders:
- **Phone Numbers**: Replace `+00 000 000 0000` with operational business lines in `phone.raw` and `phone.display`.
- **WhatsApp**: Replace `000000000000` with an active WhatsApp Business number.
- **Email Address**: Replace `contact@example.com` with official support/sales email addresses.
- **Office Physical Addresses**: Replace placeholder address strings (`Primary Hub`, `Digital Operations`) with verified registered business locations.
- **Social Media Links**: Replace all `#` placeholder links across Header, Hero, Footer, Team, and About with active company social profile URLs (Twitter/X, LinkedIn, Facebook, Instagram, Behance).

---

## 3. Sample Data & Placeholders
The following sections contain clearly labelled sample copy and must be substituted with verified company data:
- **Team & Advisors (`src/data/team.js`, `src/data/about.js`)**:
  - Replace 6 sample specialists and 4 sample advisory board slots with real team names, verified titles, and authenticated headshots.
- **Testimonials (`src/data/testimonials.js`)**:
  - Replace 3 sample review cards with authentic, authorized client testimonials and verified client avatars.
- **Portfolio Case Studies (`src/data/portfolio.js`)**:
  - Replace 6 sample case studies with real, client-approved projects, verified technical deliverables, and live preview URLs.
- **Partner & Client Network (`src/data/about.js`)**:
  - Replace 5 sample partner slots with authorized partner/client brand marks.
- **Trust Metrics & History Timeline (`src/data/choose.js`, `src/data/about.js`)**:
  - Finalize company milestone narratives upon formal corporate launch.

---

## 4. Production Imagery & Media Assets
- **Priority Batch 1 (10 Slots)**: **APPLIED** with optimized WebP imagery (Hero Slides 1-3 & Thumbs, About Collage Main & Tall, Video Poster, Subscribe Thumb, Breadcrumb Banner, Category Tech & AI, Category Creative & Media). See [IMAGE_CREDITS.md](file:///d:/office%20work/siarasystem/siarasytemsite/IMAGE_CREDITS.md).
- **Remaining Production Imagery**:
  - **About Strip (3 photos)**: Culture & collaboration carousel (410x460px).
  - **Portfolio Case Studies (6 photos)**: Real client project screenshots (700x500px).
  - **Office Locations (2 photos)**: Verified office exterior/interior cards (340x240px).
  - **Team Headshots (6 photos)**: Authenticated team headshots (480x480px).
  - **Client & Partner Marks**: Authorized logos (140x50px).
  - See full dimensions catalog in [PLACEHOLDERS.md](file:///d:/office%20work/siarasystem/siarasytemsite/PLACEHOLDERS.md).

---

## 5. Font Awesome Pro Icon Migration
- The project currently references 80 Font Awesome Pro icon classes (`fa-light`, `fa-thin`, `fa-duotone`, `fa-sharp`).
- Before public release, replace these with Font Awesome 6 Free classes or inline SVG icons as cataloged in [ICONS_TO_REPLACE.md](file:///d:/office%20work/siarasystem/siarasytemsite/ICONS_TO_REPLACE.md).

---

## 6. Hosting & Server Rewrites
- Since this is a Single-Page Application (SPA) built with React Router, the production server (Nginx, Netlify, Cloudflare, Vercel, or AWS CloudFront) must be configured with an SPA rewrite rule (`* -> index.html`) so direct visits and page refreshes on subroutes (`/services/technology-ai`, `/about`, etc.) resolve properly without 404 errors.
