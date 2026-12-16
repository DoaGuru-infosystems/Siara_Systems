import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import techAiImg from "../../assets/img/service/category-tech-ai.webp";
import creativeMediaImg from "../../assets/img/service/category-creative-media.webp";
import aboutTechImg from "../../assets/img/about/about4/bg.webp";
import aboutCreativeImg from "../../assets/img/about/about4/bg2.webp";
import { Icon } from "../common/Icon";

export const ServiceAreaThree = () => {
  const [autoIndex, setAutoIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const serviceItems = [
    {
      delay: 0.1,
      imgSrc: techAiImg,
      href: "/services/technology-ai",
      tag1: "Technology",
      tag2: "& AI",
      description:
        "Enterprise-grade AI agents, custom software, SaaS platforms, web & mobile apps, and cloud DevOps engineered to scale.",
      number: "01",
    },
    {
      delay: 0.2,
      imgSrc: aboutTechImg,
      href: "/services/digital-marketing-growth",
      tag1: "Digital Marketing",
      tag2: "& Growth",
      description:
        "Technical SEO, local visibility, AI Search (GEO), performance marketing, lead generation, and automated lifecycle campaigns.",
      number: "02",
    },
    {
      delay: 0.3,
      imgSrc: creativeMediaImg,
      href: "/services/creative-media",
      tag1: "Creative",
      tag2: "& Media",
      description:
        "Distinctive brand identity systems, graphic design, video editing, motion graphics, and high-converting campaign creatives.",
      number: "03",
    },
    {
      delay: 0.4,
      imgSrc: aboutCreativeImg,
      href: "/services/business-consulting",
      tag1: "Business",
      tag2: "Consulting",
      description:
        "Strategic advisory, digital transformation, process optimization, market research, and grounded AI adoption roadmaps.",
      number: "04",
    },
  ];

  // Auto-cycle active card image every 3s; pause immediately when any card is hovered
  useEffect(() => {
    if (hoveredIndex !== null || prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % serviceItems.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [hoveredIndex, prefersReducedMotion, serviceItems.length]);

  const activeIndex = hoveredIndex !== null ? hoveredIndex : autoIndex;

  return (
    <section id="services" className="td-service-area fix pt-130">
      <div className="container">
        <div className="row justify-content-between align-items-end mb-60 g-4">
          <div className="col-lg-8">
            <div className="siara-about-eyebrow-container mb-20">
              <span className="siara-about-eyebrow-pill">
                CORE CAPABILITIES &amp; SERVICES
              </span>
            </div>

            <h2 className="siara-about-headline mb-0">
              Explore Our Core Capabilities &amp;{" "}
              <span className="siara-about-headline-accent">Specialized Services</span>.
            </h2>
          </div>

          <div className="col-lg-4 d-flex justify-content-lg-end">
            <Link to="/services" className="td-btn td-btn-border">
              View All Services
              <Icon name="arrow-right" className="ms-2" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container-fluid g-0">
        <div className="row gx-0" onMouseLeave={() => setHoveredIndex(null)}>
          {serviceItems.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={item.number}
                className="col-xl-3 col-lg-6 col-md-6 d-flex"
                onMouseEnter={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
              >
                <motion.div
                  className={`td-service-3-item w-100 ${isActive ? "is-active" : ""}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: item.delay, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="td-service-3-thumb">
                    <img
                      className="w-100"
                      src={item.imgSrc}
                      alt={`${item.tag1} ${item.tag2}`}
                      loading="lazy"
                    />
                  </div>
                  <div className="td-service-3-content">
                    <h3 className="td-service-3-title mb-15">
                      <Link to={item.href}>
                        <span>{item.tag1}</span>
                        <span className="grey">{item.tag2}</span>
                      </Link>
                    </h3>
                    <div className="td-service-3-para">
                      <p>{item.description}</p>
                    </div>
                    <div className="td-service-3-number">
                      <h2>{item.number}</h2>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaThree;
