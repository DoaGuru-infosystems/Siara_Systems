import bg from "../assets/img/testimonial/tes4/bg.png";
import bg1 from "../assets/img/testimonial/tes4/bg1.png";
import bg3 from "../assets/img/testimonial/tes4/bg3.png";
import pattern from "../assets/img/testimonial/tes4/pattern.png";

/**
 * Testimonials data for HomeFour (Single Source of Truth)
 * NOTE: All testimonials are placeholders. No invented client quotes or companies.
 */
export const testimonialsConfig = {
  placeholder: true,
  eyebrow: "Client Perspectives",
  title: "Testimonials",
  patternImg: pattern,
  bottomHeadline: "Partner with Siarasystems on your next project.",
  bottomBtnText: "Start a Project",
  bottomBtnHref: "/contact",
};

export const testimonialsData = [
  {
    id: 1,
    placeholder: true,
    src: bg,
    badge: "Sample",
    title: "Sample Client Feedback 01",
    designation: "Enterprise Technology Partner",
    description:
      "Sample client feedback placeholder. Verified case studies and partner reviews will be published upon deliverable completion and client consent.",
  },
  {
    id: 2,
    placeholder: true,
    src: bg1,
    badge: "Sample",
    title: "Sample Client Feedback 02",
    designation: "Digital Growth Partner",
    description:
      "Sample client feedback placeholder. Verified case studies and partner reviews will be published upon deliverable completion and client consent.",
  },
  {
    id: 3,
    placeholder: true,
    src: bg3,
    badge: "Sample",
    title: "Sample Client Feedback 03",
    designation: "Creative Media Client",
    description:
      "Sample client feedback placeholder. Verified case studies and partner reviews will be published upon deliverable completion and client consent.",
  },
];
