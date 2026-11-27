# FONT AWESOME PRO ICONS REPLACEMENT REGISTRY

This registry catalogues all Font Awesome Pro icon classes (`fa-light`, `fa-thin`, `fa-duotone`, `fa-sharp`) currently referenced in the codebase, along with the source files and recommended open-source / free equivalents (`fa-solid`, `fa-regular`, `fa-brands`, or inline SVG).

---

## 1. Services Configuration (`src/data/services.js`)

| Line | Pro Icon Class | Icon Name | Category / Context | Free Replacement Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| 20 | `fa-light fa-brain-circuit` | Brain Circuit | Technology & AI Category Icon | `fa-solid fa-brain` or `fa-solid fa-microchip` |
| 29 | `fa-light fa-microchip-ai` | Microchip AI | Artificial Intelligence Solutions | `fa-solid fa-microchip` |
| 36 | `fa-light fa-arrows-split-up-and-left` | Split Arrows | Business Process Automation | `fa-solid fa-arrows-split-up-and-left` or `fa-solid fa-network-wired` |
| 43 | `fa-light fa-code` | Code | Custom Software Development | `fa-solid fa-code` |
| 50 | `fa-light fa-layer-group` | Layer Group | SaaS & Product Development | `fa-solid fa-layer-group` |
| 57 | `fa-light fa-mobile-screen-button` | Mobile Screen | Web & Mobile App Development | `fa-solid fa-mobile-screen-button` |
| 64 | `fa-light fa-chart-mixed` | Chart Mixed | Data Analytics & BI | `fa-solid fa-chart-line` or `fa-solid fa-chart-pie` |
| 71 | `fa-light fa-cloud` | Cloud | Cloud & DevOps Solutions | `fa-solid fa-cloud` |
| 78 | `fa-light fa-pen-nib` | Pen Nib | UI/UX & Digital Product Design | `fa-solid fa-pen-nib` |
| 88 | `fa-light fa-palette` | Palette | Creative & Media Category Icon | `fa-solid fa-palette` |
| 97 | `fa-light fa-palette` | Palette | Graphic Design | `fa-solid fa-palette` |
| 104 | `fa-light fa-film` | Film | Video Editing | `fa-solid fa-film` |
| 111 | `fa-light fa-wand-magic-sparkles` | Magic Wand | Motion Graphics & Animation | `fa-solid fa-wand-magic-sparkles` |
| 118 | `fa-light fa-badge-check` | Badge Check | Branding & Visual Identity | `fa-solid fa-certificate` or `fa-solid fa-circle-check` |
| 125 | `fa-light fa-sparkles` | Sparkles | AI Creative Production | `fa-solid fa-wand-magic-sparkles` or `fa-solid fa-star` |
| 132 | `fa-light fa-camera` | Camera | Photography & Video Production | `fa-solid fa-camera` |
| 139 | `fa-light fa-bullhorn` | Bullhorn | Advertising Creative Design | `fa-solid fa-bullhorn` |

---

## 2. Shared Navigation & Layouts

| File | Line | Pro Icon Class | Context | Free Replacement Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| `src/components/footers/FooterFour.jsx` | 88 | `fa-sharp fa-regular` | Footer widget bullet | `fa-solid fa-check` or bullet point |
| `src/components/footers/FooterFour.jsx` | 122 | `fa-light fa-arrow-right` | Newsletter submit arrow | `fa-solid fa-arrow-right` |
| `src/components/headers/HeaderFour.jsx` | 30 | `fa-sharp fa-light` | Header contact info icon | `fa-solid fa-phone` |
| `src/components/headers/MobileNavbar.jsx` | 148 | `fa-sharp fa-light` | Mobile menu phone / envelope | `fa-solid fa-phone` / `fa-solid fa-envelope` |
| `src/components/headers/HeaderOne.jsx` | 50 | `fa-sharp fa-light` | Header One action icon | `fa-solid fa-phone` |
| `src/components/headers/HeaderTwo.jsx` | 21, 35 | `fa-sharp fa-light` | Header Two info icons | `fa-solid fa-envelope` / `fa-solid fa-clock` |
| `src/components/headers/HeaderThree.jsx` | 21, 35, 114 | `fa-sharp fa-light` | Header Three icons | `fa-solid fa-envelope` / `fa-solid fa-phone` |
| `src/components/headers/HeaderFive.jsx` | 102 | `fa-sharp fa-light` | Header Five action icon | `fa-solid fa-arrow-right` |
| `src/components/common/FloatingContact.jsx` | 58 | `fa-sharp fa-solid` | Floating phone trigger | `fa-solid fa-phone` |

---

## 3. Blog & Content Modules

| File | Line | Pro Icon Class | Context | Free Replacement Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| `src/components/blogs/BlogItem.jsx` | 41 | `fa-light fa-calendar-days` | Publication date badge | `fa-solid fa-calendar-days` |
| `src/components/blogs/BlogItem.jsx` | 50 | `fa-sharp fa-regular` | Author / comment metadata | `fa-solid fa-user` |
| `src/components/blogs/BlogSidebar.jsx` | 50 | `fa-sharp fa-regular` | Search widget trigger | `fa-solid fa-magnifying-glass` |
| `src/components/blogs/BlogSidebar.jsx` | 72 | `fa-light fa-calendar-days` | Recent post date | `fa-solid fa-calendar-days` |
| `src/components/blogs/BlogComments.jsx` | 36, 66, 98 | `fa-sharp fa-solid` | Reply and user avatar | `fa-solid fa-reply` / `fa-solid fa-user` |

---

## 4. Testimonials & Inner Pages

| File | Line | Pro Icon Class | Context | Free Replacement Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| `src/components/testimonials/TestimonialOne.jsx` | 43 | `fa-sharp fa-solid` | Star rating | `fa-solid fa-star` |
| `src/components/testimonials/TestimonialThree.jsx` | 117, 150-162 | `fa-sharp fa-solid` | Quote and star rating | `fa-solid fa-quote-left` / `fa-solid fa-star` |
| `src/components/testimonials/TestimonialThree.jsx` | 196, 199 | `fa-sharp fa-regular` | Navigation arrows | `fa-solid fa-chevron-left` / `fa-solid fa-chevron-right` |
| `src/components/brands/BrandTwo.jsx` | 44-154 | `fa-sharp fa-regular` | Carousel navigation controls | `fa-solid fa-arrow-left` / `fa-solid fa-arrow-right` |
| `src/components/awards/AwardsOne.jsx` | 90 | `fa-sharp fa-regular` | Trophy / list icon | `fa-solid fa-trophy` |
| `src/pages/faq/Faq.jsx` | 170, 179, 214 | `fa-sharp fa-solid / fa-light` | Accordion triggers | `fa-solid fa-chevron-down` / `fa-solid fa-circle-question` |
| `src/components/contact/ContactFour.jsx` | 153 | `fa-light fa-circle-check` | Form submission success | `fa-solid fa-circle-check` |
| `src/components/contact/ContactMap.jsx` | 50 | `fa-light fa-location-dot` | Static map hub pin | `fa-solid fa-location-dot` |
| `src/components/contact/ContactMap.jsx` | 84 | `fa-light fa-diamond-turn-right` | Directions button icon | `fa-solid fa-diamond-turn-right` |

---

## 5. Migration Strategy

When replacing the template's bundled Font Awesome Pro files with Font Awesome Free or SVGs:
1. Replace `fa-light` and `fa-thin` prefixes with their `fa-solid` or `fa-regular` equivalents.
2. For icons unique to Font Awesome Pro (`fa-brain-circuit`, `fa-chart-mixed`, `fa-arrows-split-up-and-left`), map to standard free alternatives (`fa-brain`, `fa-chart-line`, `fa-network-wired`) or clean inline SVG icons.
3. This registry will be updated whenever new icons are introduced or refactored.
