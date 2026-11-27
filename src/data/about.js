import man1 from "../assets/img/team/team5/man1.jpg";
import man2 from "../assets/img/team/team5/man2.jpg";
import man3 from "../assets/img/team/team5/man3.jpg";
import man4 from "../assets/img/team/team5/man4.jpg";

import brand01 from "../assets/img/brands/01.png";
import brand02 from "../assets/img/brands/02.png";
import brand03 from "../assets/img/brands/03.png";
import brand04 from "../assets/img/brands/04.png";
import brand05 from "../assets/img/brands/05.png";

/**
 * About Page Data (Single Source of Truth)
 * Rules:
 * - Strictly no invented history, years (e.g. 1972), or client counts.
 * - All timeline entries, team members, and clients are marked with placeholder: true and [Sample].
 */

export const aboutConfig = {
  eyebrow: "Our Background",
  title: "Integrated Digital Engineering & Creative Production",
  description:
    "Siarasystems operates across two specialized divisions: Technology & AI and Creative & Media. We build scalable software and produce compelling creative content tailored to client operational needs.",
};

export const historyTimeline = [
  {
    id: "1",
    phase: "Phase 01",
    badge: "[Sample]",
    placeholder: true,
    title: "Foundation & Capability Scoping",
    description:
      "Established foundational engineering workflows, core technical stacks, and multidisciplinary delivery principles across software engineering and digital design.",
  },
  {
    id: "2",
    phase: "Phase 02",
    badge: "[Sample]",
    placeholder: true,
    title: "Expansion into Cloud Architecture",
    description:
      "Developed enterprise deployment frameworks, secure database designs, and DevOps delivery pipelines to support scalable client software deployments.",
  },
  {
    id: "3",
    phase: "Phase 03",
    badge: "[Sample]",
    placeholder: true,
    title: "Applied AI & Automation Systems",
    description:
      "Integrated machine learning pipelines, LLM interfaces, and automated workflow solutions into production enterprise systems.",
  },
  {
    id: "4",
    phase: "Phase 04",
    badge: "[Sample]",
    placeholder: true,
    title: "Integrated Media & Creative Division",
    description:
      "Expanded dedicated media capabilities encompassing commercial video editing, brand identity systems, motion graphics, and advertising assets.",
  },
];

export const advisorsData = [
  {
    id: 1,
    placeholder: true,
    name: "Sample Technical Lead",
    role: "Enterprise Systems Architecture",
    badge: "[Sample]",
    img: man1,
  },
  {
    id: 2,
    placeholder: true,
    name: "Sample AI Systems Specialist",
    role: "Machine Learning & Automation",
    badge: "[Sample]",
    img: man2,
  },
  {
    id: 3,
    placeholder: true,
    name: "Sample Creative Director",
    role: "Brand & Visual Identity Systems",
    badge: "[Sample]",
    img: man3,
  },
  {
    id: 4,
    placeholder: true,
    name: "Sample Production Director",
    role: "Video & Motion Media",
    badge: "[Sample]",
    img: man4,
  },
];

export const clientsData = [
  { id: 1, name: "Sample Client 01", placeholder: true, img: brand01 },
  { id: 2, name: "Sample Client 02", placeholder: true, img: brand02 },
  { id: 3, name: "Sample Client 03", placeholder: true, img: brand03 },
  { id: 4, name: "Sample Client 04", placeholder: true, img: brand04 },
  { id: 5, name: "Sample Client 05", placeholder: true, img: brand05 },
];
