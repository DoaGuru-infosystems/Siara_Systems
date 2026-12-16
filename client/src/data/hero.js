import badgeImg from "../assets/img/hero/hero4/badge.png";
import bgImg from "../assets/img/hero/hero4/bg.webp";
import bg2Img from "../assets/img/hero/hero4/bg2.webp";
import bg3Img from "../assets/img/hero/hero4/bg3.webp";
import smBgImg from "../assets/img/hero/hero4/sm-bg.webp";
import smBg2Img from "../assets/img/hero/hero4/sm-bg2.webp";
import smBg3Img from "../assets/img/hero/hero4/sm-bg3.webp";

/**
 * Hero section data for HomeFour (Single Source of Truth)
 */
export const heroConfig = {
  badgeImg,
};

export const heroSlides = [
  {
    id: 1,
    letter: "S",
    badgeAlt: "Siarasystems",
    eyebrow: "DIGITAL SOLUTIONS • TECHNOLOGY • GROWTH",
    categoryTag: "Technology & AI",
    titlePrefix: "We Build Digital ",
    highlightWord: "Experiences",
    titleSuffix: " That Move Businesses Forward.",
    description:
      "Engineering robust software platforms, intelligent automation, and scalable digital solutions tailored to modern enterprise workflows.",
    highlightHref: "/services/technology-ai",
    btnText: "Explore Our Services",
    btnHref: "/services/technology-ai",
    secondaryBtnText: "Let’s Talk",
    secondaryBtnHref: "/contact",
    bgImage: bgImg,
  },
  {
    id: 2,
    letter: "S",
    badgeAlt: "Siarasystems",
    eyebrow: "CREATIVE & MEDIA • BRANDING • PRODUCTION",
    categoryTag: "Creative & Media",
    titlePrefix: "Creative Media & ",
    highlightWord: "Branding",
    titleSuffix: " That Inspires.",
    description:
      "Delivering high-fidelity brand identities, motion graphics, video productions, and compelling design assets that define market leaders.",
    highlightHref: "/services/creative-media",
    btnText: "Explore Creative & Media",
    btnHref: "/services/creative-media",
    secondaryBtnText: "View Portfolio",
    secondaryBtnHref: "/portfolio",
    bgImage: bg2Img,
  },
  {
    id: 3,
    letter: "S",
    badgeAlt: "Siarasystems",
    eyebrow: "ENTERPRISE SCALING • INNOVATION",
    categoryTag: "Solutions & Scale",
    titlePrefix: "Innovate, Transform & ",
    highlightWord: "Scale",
    titleSuffix: " With Modern Technology.",
    description:
      "Aligning strategic technology engineering with creative excellence to help growing organizations modernize and expand globally.",
    highlightHref: "/contact",
    btnText: "Start a Project",
    btnHref: "/contact",
    secondaryBtnText: "Our Capabilities",
    secondaryBtnHref: "/services",
    bgImage: bg3Img,
  },
];

export const heroNavThumbs = [
  {
    id: 1,
    number: "01.",
    title: "Technology & Intelligent AI Solutions",
    thumb: smBgImg,
    thumbAlt: "Technology & AI",
  },
  {
    id: 2,
    number: "02.",
    title: "Creative Media, Branding & Digital Production",
    thumb: smBg2Img,
    thumbAlt: "Creative Media",
  },
  {
    id: 3,
    number: "03.",
    title: "Innovate, Transform & Scale with Siarasystems",
    thumb: smBg3Img,
    thumbAlt: "Scale with Siarasystems",
  },
];

export const heroSocialLinks = [
  { name: "Facebook", icon: "fa-brands fa-facebook-f", href: "#" },
  { name: "X", isXSvg: true, href: "#" },
  // { name: "Behance", icon: "fa-brands fa-behance", href: "#" },
];
