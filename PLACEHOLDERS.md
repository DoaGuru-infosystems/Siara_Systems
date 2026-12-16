# SIARASYSTEMS — PLACEHOLDERS REGISTRY

This registry tracks all placeholder content, sample data, mock services, and image asset requirements across the project. Replace items before deploying to production.

---

## 1. Contact Credentials
- **File:** `src/data/contact.js`
  - **Item:** `phone.raw`, `phone.display`
    - **Current Value:** `+000000000000` / `+00 000 000 0000`
    - **What to supply:** Operational company phone number with country code.
  - **Item:** `whatsapp.raw`, `whatsapp.display`
    - **Current Value:** `000000000000` / `+00 000 000 0000`
    - **What to supply:** Verified business WhatsApp phone number (digits only for raw).
  - **Item:** `email`
    - **Current Value:** `contact@example.com`
    - **What to supply:** Official corporate contact/inquiry email address.
  - **Item:** `address`
    - **Current Value:** `Siarasystems Enterprise Park, Innovation Corridor, Tech Hub`
    - **What to supply:** Registered corporate office address.
  - **Item:** `socialLinks`
    - **Current Value:** `#` placeholders for Twitter/X, LinkedIn, Facebook, Instagram.
    - **What to supply:** Live URLs for active company social media profiles.

---

## 2. Hero Section Copy & Socials
- **File:** `src/data/hero.js`
  - **Item:** `heroSocialLinks`
    - **Current Value:** `#` placeholders for Facebook, X, Behance.
    - **What to supply:** Active official brand channel URLs.
  - **Item:** Slide headlines and thumbnails
    - **Current Value:** Structured slides focusing on digital experiences, engineering, and creative media.
    - **What to supply:** Finalized marketing copy or campaign headlines if needed.

---

## 3. Team Profiles
- **File:** `src/data/team.js`
  - **Item:** `teamMembers` (6 entries, all marked `placeholder: true`)
    - **Current Value:** Generic titles `Sample Specialist 01` through `06`, solid neutral grey card placeholders, role descriptions, and `#` social links.
    - **What to supply:** Real team member names, verified roles, professional headshot photographs (480x480px), and individual LinkedIn/X profiles.

---

## 4. Testimonials & Client Reviews
- **File:** `src/data/testimonials.js`
  - **Item:** `testimonialsData` (3 entries, all marked `placeholder: true`)
    - **Current Value:** Generic names `Sample Client Feedback 01` through `03`, placeholder designations, solid neutral grey avatar placeholders, and placeholder quote text.
    - **What to supply:** Approved client feedback, client representative names, company names, authorized client portraits/logos (100x100px), and case study excerpts.

---

## 5. Media & Video Showcase
- **File:** `src/data/video.js` & `src/components/video_areas/VideoAreaThree.jsx`
  - **Item:** `posterImg` & Play Button
    - **Current Value:** Dark slate solid background (`src/assets/img/video/video4/bg.png`, 1290x600px) with a decorative non-clickable play badge (no video stream attached).
    - **What to supply:** Custom company intro or capability reel video file (MP4/WebM) or authorized hosting embed, along with a branded 1290x600px cover poster image.

---

## 6. Portfolio Case Studies
- **File:** `src/data/portfolio.js`
  - **Item:** `portfolioItems` (all marked `placeholder: true`)
    - **Current Value:** Sample project titles, categories, and neutral grey card mockups.
    - **What to supply:** Real client project names, case study briefs, metrics/outcomes, and project gallery images (700x500px).

---

## 7. Newsletter Form Submissions
- **Files:** `client/src/components/subscribe/SubscribeOne.jsx` & `client/src/components/footers/FooterFour.jsx`
  - **Item:** Newsletter subscription handlers
    - **Current Value:** Client-side mock handler with email regex validation and local success alert (`FORM_DEMO_NOTICE`).
    - **What to supply:** Backend endpoint URL, webhook, or ESP integration (e.g. Mailchimp, SendGrid) to store email subscribers.
  - **Note:** Home Page (`ContactThree.jsx`) and Contact Page (`ContactFour.jsx`) inquiry forms are already connected to `POST /api/contacts`.

---

## 8. Why Choose Us (8 Benefit Statements)
- **File:** `src/data/choose.js` & `src/components/choose/ChooseOne.jsx`
  - **Item:** `chooseItems`
    - **Current Value:** 8 honest benefit statements focusing on software engineering, AI integrations, and brand design capabilities without claimed counts or unverified statistics.
    - **What to supply:** Optional company-specific differentiator statements or accredited value propositions as company milestones evolve.

---

## 9. Frequently Asked Questions
- **File:** `src/data/faqs.js` & `src/components/faq/FaqTwo.jsx`
  - **Item:** `faqsData`
    - **Current Value:** 5 realistic, honest client FAQs addressing capabilities across Technology & AI and Creative & Media without price or timeline commitments.
    - **What to supply:** Real customer inquiries, commercial terms, or service-level specifics as standard operational policies are finalized.

---

## 10. Operations Map Section
- **File:** `src/components/map/MapOne.jsx`
  - **Item:** `[Sample Map] Where we work` & static map illustration
    - **Current Value:** Labelled sample location map with neutral placeholder copy ("Location and coverage details are currently placeholders. Verified operational hubs and regional contact details will be added as office locations are finalized.") and "Get directions" link to `#`.
    - **What to supply:** Verified operating hubs, data center locations, and physical office addresses when ready.

---

## 11. Branch Locations & Quote Form
- **Files:** `src/data/contact.js` (`placeholderBranches`) & `src/components/contact/ContactThree.jsx`
  - **Item:** `Primary Hub` and `Digital Operations` branch cards
    - **Current Value:** Labelled sample cards (`[Sample]`) with neutral grey placeholder images (340x240px), placeholder emails, phone numbers, and addresses.
    - **What to supply:** Official physical office or studio addresses, localized contact numbers, and office photos.
  - **Item:** Quote request submission handler (`Get a free quote.`)
    - **Current Value:** Client-side mock submission with validation and simulated confirmation.
    - **What to supply:** Backend endpoint URL (e.g. POST `/api/quote-request`) or CRM webhook to route client project briefs directly to the sales team.

---

## 12. Image Slots & Dimensions Registry

### Status Summary
- **Batch 1 (10 Priority Slots)**: **APPLIED** with optimized WebP images (`IMAGE_CREDITS.md`).
- **Remaining Slots**: Maintained as sample placeholders until subsequent batches.

| # | Section | File Path | Dimensions (W x H) | Status | Asset Applied / Required |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Hero Slide 1** | `src/assets/img/hero/hero4/bg.webp` | 1920 x 850 px | **FILLED** | User-supplied meeting & handshake WebP (32.4 KB) |
| 2 | **Hero Slide 2** | `src/assets/img/hero/hero4/bg2.webp` | 1920 x 850 px | **FILLED** | Creative & Media studio desk WebP (110.2 KB) |
| 3 | **Hero Slide 3** | `src/assets/img/hero/hero4/bg3.webp` | 1920 x 850 px | **FILLED** | Modern technology office WebP (140.6 KB) |
| 4 | **Hero Thumb 1** | `src/assets/img/hero/hero4/sm-bg.webp` | 190 x 118 px | **FILLED** | Slide 1 thumbnail WebP (2.3 KB) |
| 5 | **Hero Thumb 2** | `src/assets/img/hero/hero4/sm-bg2.webp` | 190 x 118 px | **FILLED** | Slide 2 thumbnail WebP (5.9 KB) |
| 6 | **Hero Thumb 3** | `src/assets/img/hero/hero4/sm-bg3.webp` | 190 x 118 px | **FILLED** | Slide 3 thumbnail WebP (5.3 KB) |
| 7 | **About Collage Main** | `src/assets/img/about/about4/bg.webp` | 460 x 320 px | **FILLED** | Developer workstation WebP (9.3 KB) |
| 8 | **About Collage Tall** | `src/assets/img/about/about4/bg2.webp` | 300 x 400 px | **FILLED** | Design drafting / UI sketches WebP (8.4 KB) |
| 9 | **Video Poster** | `src/assets/img/video/video4/bg.webp` | 1290 x 600 px | **FILLED** | Wide modern studio workspace WebP (53.4 KB) |
| 10 | **Subscribe Thumb** | `src/assets/img/subscribe/thumb.webp` | 566 x 404 px | **FILLED** | Modern minimalist desk WebP (11.9 KB) |
| 11 | **Breadcrumb Banner** | `src/assets/img/breadcrumb/bg.webp` | 1920 x 560 px | **FILLED** | Dark abstract texture banner WebP (20.8 KB) |
| 12 | **Category Tech & AI** | `src/assets/img/service/category-tech-ai.webp` | 870 x 500 px | **FILLED** | AI & cloud architecture WebP (60.2 KB) |
| 13 | **Category Creative** | `src/assets/img/service/category-creative-media.webp` | 870 x 500 px | **FILLED** | Media production studio WebP (8.8 KB) |
| 14 | **Team (6 slots)** | `src/assets/img/team/team4/*.png` | 480 x 480 px | Placeholder | Professional headshot photos for team members |
| 15 | **Testimonials (3)** | `src/assets/img/testimonial/tes4/*.png` | 100 x 100 px | Placeholder | Client portraits / company executive avatars |
| 16 | **Portfolio (6 cards)** | `src/assets/img/portfolio/portfolio4/*.png` | 700 x 500 px | Placeholder | Real project screenshots and case studies |
| 17 | **Contact Offices (2)** | `src/assets/img/contact/contact4/*.png` | 340 x 240 px | Placeholder | Office facility / studio exterior/interior photos |
| 18 | **About Strip (3)** | `src/assets/img/about/about5/*.jpg` | 410 x 460 px | Placeholder | Batch 2: 3-slide interactive culture strip |

---

## 13. Step 5 Inner Page Placeholders

### A. About Page (`/about`)
- **File:** `src/data/about.js`
  - **History Timeline (`historyTimeline`):** 4 phased capability milestones marked with `[Sample]`. Zero invented historical years (e.g. 1972) or false award counts. Supply real company milestones and founding history upon formal announcement.
  - **Advisory Board (`advisorsData`):** 4 sample advisory slots marked with `[Sample]` (`Sample Technical Lead`, `Sample AI Systems Specialist`, `Sample Creative Director`, `Sample Production Director`). Supply verified executive bios and headshots.
  - **Client & Partner Network (`clientsData`):** 5 sample client logos marked with `[Sample Client]`. Supply approved client marks and brand partnerships.

### B. Portfolio Page (`/portfolio`)
- **File:** `src/data/portfolio.js`
  - **Featured Case Studies (`portfolioItems`):** 6 sample case studies across Technology & AI and Creative & Media with `[Sample]` tags. No detail pages. Supply authorized client case studies, live demo URLs, and real project imagery.

### C. Contact Page (`/contact`)
- **File:** `src/components/contact/ContactMap.jsx`
  - **Static Map Block:** Neutral styled location placeholder box without third-party embeds (Google Maps iframe removed). Supply confirmed office geolocation or physical address when ready.
- **File:** `src/components/contact/ContactFour.jsx`
  - **Free Quote Form:** Front-end validated with simulated submission. Connect production email API or webhook endpoint.
  - **Office Cards:** Primary Hub and Digital Operations placeholder cards. Supply verified branch coordinates.

### D. 404 Fallback (`*`)
- **File:** `src/pages/error/ErrorPage.jsx`
  - Uses unified header and footer with standard 404 illustration, honest messaging, and "Go Back Home" action.
