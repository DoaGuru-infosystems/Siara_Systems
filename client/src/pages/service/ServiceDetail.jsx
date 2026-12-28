import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layout } from "../../layouts/Layout";
import { serviceCategories } from "../../data/services";
import { servicesDetailsData } from "../../data/serviceDetailsData";
import { isServiceReady, loadServiceContent } from "../../data/serviceContent";
import { ErrorPage } from "../error/ErrorPage";
import { Icon } from "../../components/common/Icon";
import { Seo } from "../../components/common/Seo";
import { SITE_NAME, SITE_URL } from "../../config/site";

function withContactParams(href, categorySlug, serviceSlug) {
  if (href !== "/contact") return href;
  return `/contact?division=${encodeURIComponent(categorySlug)}&service=${encodeURIComponent(serviceSlug)}`;
}

function findServiceAcrossCategories(slug) {
  for (const cat of serviceCategories) {
    const svc = cat.services.find((s) => s.slug === slug);
    if (svc) return { category: cat, service: svc };
  }
  return null;
}

const ServiceBreadcrumb = ({ category, service }) => (
  <nav className="siara-breadcrumb-pill mb-25" aria-label="Breadcrumb">
    <Link to="/" className="siara-breadcrumb-home">
      <Icon name="house" className="me-1" aria-hidden="true" />
      Home
    </Link>
    <span className="siara-breadcrumb-sep" aria-hidden="true">/</span>
    <Link to="/services" className="siara-breadcrumb-home">
      Services
    </Link>
    <span className="siara-breadcrumb-sep" aria-hidden="true">/</span>
    <Link to={`/services/${category.slug}`} className="siara-breadcrumb-home">
      {category.title}
    </Link>
    <span className="siara-breadcrumb-sep" aria-hidden="true">/</span>
    <span className="siara-breadcrumb-current" aria-current="page">
      {service.name}
    </span>
  </nav>
);

export const ServiceDetail = () => {
  const { categorySlug, serviceSlug } = useParams();
  const prefersReducedMotion = useReducedMotion();

  const category = serviceCategories.find((c) => c.slug === categorySlug);
  const service = category?.services.find((s) => s.slug === serviceSlug);

  const ready = Boolean(service && isServiceReady(service.slug));
  const [content, setContent] = useState(null);
  const [loadingContent, setLoadingContent] = useState(ready);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setOpenFaqIdx(0);

    if (!service || !ready) {
      setContent(null);
      setLoadingContent(false);
      return undefined;
    }

    setLoadingContent(true);
    loadServiceContent(service.slug)
      .then((loaded) => {
        if (!cancelled) {
          setContent(loaded);
          setLoadingContent(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setContent(null);
          setLoadingContent(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [service, ready]);

  if (!category || !service) {
    return <ErrorPage />;
  }

  // Brief loading state while dynamic chunk for a ready service resolves
  if (ready && loadingContent) {
    return (
      <Layout header={4} footer={4}>
        <Seo title={`${service.name} | ${SITE_NAME}`} />
        <section className="siara-inner-hero siara-svc-hero">
          <div className="container position-relative z-2">
            <ServiceBreadcrumb category={category} service={service} />
            <h1 className="siara-inner-hero-title siara-svc-hero-title">
              {service.name}
            </h1>
          </div>
        </section>
      </Layout>
    );
  }

  // Fallback page for not-ready services (noindex, no Service/FAQ JSON-LD)
  if (!ready || !content) {
    const details = servicesDetailsData[service.slug] || {
      summary: service.description,
      whatItIs: service.description,
      whoItIsFor: "Businesses requiring specialized delivery.",
      included: ["Service scoping", "Direct execution", "Quality review"],
    };
    const siblingServices = category.services
      .filter((s) => s.slug !== service.slug)
      .slice(0, 4);
    const contactHref = withContactParams("/contact", category.slug, service.slug);

    return (
      <Layout header={4} footer={4}>
        <Seo
          title={`${service.name} — ${category.title} | ${SITE_NAME}`}
          description={details.summary || service.description}
          robots="noindex,follow"
        />

        <section className="siara-inner-hero siara-svc-hero">
          <div className="siara-inner-hero-overlay" aria-hidden="true"></div>
          <div className="container position-relative z-2">
            <div className="siara-svc-hero-inner">
              <ServiceBreadcrumb category={category} service={service} />
              <div className="siara-about-eyebrow-container mb-15">
                <span className="siara-about-eyebrow-pill">{category.title}</span>
              </div>
              <h1 className="siara-inner-hero-title siara-svc-hero-title">
                {service.name}
              </h1>
              <p className="siara-inner-hero-desc mb-30">
                {details.summary || service.description}
              </p>
              <div className="siara-inner-hero-actions">
                <Link to={contactHref} className="siara-footer-btn-primary">
                  <span>Discuss This Service</span>
                  <Icon name="arrow-right" aria-hidden="true" />
                </Link>
                <Link
                  to={`/services/${category.slug}`}
                  className="siara-footer-btn-ghost"
                >
                  <span>Explore {category.title}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="siara-svc-section pt-80 pb-80">
          <div className="container">
            <div className="row g-4 mb-40">
              <div className="col-md-6 d-flex">
                <div className="siara-cat-info-box w-100">
                  <h2 className="siara-svc-card-h2">What It Is</h2>
                  <p className="siara-cat-info-text mb-0">{details.whatItIs}</p>
                </div>
              </div>
              <div className="col-md-6 d-flex">
                <div className="siara-cat-info-box w-100">
                  <h2 className="siara-svc-card-h2">Who It Is For</h2>
                  <p className="siara-cat-info-text mb-0">{details.whoItIsFor}</p>
                </div>
              </div>
            </div>

            <div className="siara-cat-included-box mb-50">
              <h2 className="siara-svc-card-h2">What Is Included</h2>
              <ul className="siara-cat-included-list">
                {details.included.map((item, idx) => (
                  <li key={idx}>
                    <Icon name="check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {siblingServices.length > 0 && (
              <div className="siara-svc-related-wrap">
                <h2 className="siara-about-headline mb-25" style={{ fontSize: "clamp(24px, 2.4vw, 32px)" }}>
                  More in {category.title}
                </h2>
                <div className="row g-3">
                  {siblingServices.map((rel) => (
                    <div key={rel.slug} className="col-md-6 col-lg-3 d-flex">
                      <Link
                        to={`/services/${category.slug}/${rel.slug}`}
                        className="siara-svc-related-card w-100"
                      >
                        <div className="siara-cat-cross-card-top">
                          <span className="siara-svc-related-badge">
                            {category.title}
                          </span>
                          <span className="siara-svc-related-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </div>
                        <h3 className="siara-svc-related-title">{rel.name}</h3>
                        <p className="siara-svc-related-desc mb-0">
                          {rel.description}
                        </p>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </Layout>
    );
  }

  // Full SEO-ready page
  const canonicalUrl = `${SITE_URL}/services/${category.slug}/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: content.seo.description,
    url: canonicalUrl,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_URL}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.title,
        item: `${SITE_URL}/services/${category.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: service.name,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema =
    content.faqs?.items?.length > 0
      ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }
      : null;

  const jsonLdSchemas = [serviceSchema, breadcrumbSchema, faqSchema].filter(Boolean);

  return (
    <Layout header={4} footer={4}>
      <Seo
        title={content.seo.title}
        description={content.seo.description}
        canonical={canonicalUrl}
        ogTitle={content.seo.ogTitle}
        ogDescription={content.seo.ogDescription}
        ogUrl={canonicalUrl}
        ogType="website"
        jsonLd={jsonLdSchemas}
      />

      {/* 1. Hero + Breadcrumb */}
      <section className="siara-inner-hero siara-svc-hero">
        <div className="siara-inner-hero-overlay" aria-hidden="true"></div>
        <div className="container position-relative z-2">
          <div className="siara-svc-hero-inner">
            <ServiceBreadcrumb category={category} service={service} />

            {content.hero.eyebrow && (
              <div className="siara-about-eyebrow-container mb-15">
                <span className="siara-about-eyebrow-pill">
                  {content.hero.eyebrow}
                </span>
              </div>
            )}

            <h1 className="siara-inner-hero-title siara-svc-hero-title">
              {content.hero.h1}
            </h1>

            {content.hero.paragraph && (
              <p className="siara-inner-hero-desc mb-30">
                {content.hero.paragraph}
              </p>
            )}

            <div className="siara-inner-hero-actions">
              {content.hero.primaryCta && (
                <Link
                  to={withContactParams(
                    content.hero.primaryCta.href,
                    category.slug,
                    service.slug
                  )}
                  className="siara-footer-btn-primary"
                >
                  <span>{content.hero.primaryCta.label}</span>
                  <Icon name="arrow-right" aria-hidden="true" />
                </Link>
              )}
              {content.hero.secondaryCta && (
                <Link
                  to={content.hero.secondaryCta.href}
                  className="siara-footer-btn-ghost"
                >
                  <span>{content.hero.secondaryCta.label}</span>
                </Link>
              )}
            </div>

            {content.hero.trustLine && (
              <p className="siara-svc-trust-line mt-20 mb-0">
                {content.hero.trustLine}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      {content.intro && (
        <section className="siara-svc-section pt-80 pb-60">
          <div className="container">
            <div className="siara-svc-narrow">
              {content.intro.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {content.intro.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-20">
                {content.intro.h2}
              </h2>
              {content.intro.paragraphs?.map((para, idx) => (
                <p key={idx} className="siara-svc-body-p">
                  {para}
                </p>
              ))}
              {content.intro.checklist?.length > 0 && (
                <ul className="siara-cat-included-list mt-20">
                  {content.intro.checklist.map((item, idx) => (
                    <li key={idx}>
                      <Icon name="check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 3. Offerings */}
      {content.offerings && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            <div className="mb-35">
              {content.offerings.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {content.offerings.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-15">
                {content.offerings.h2}
              </h2>
              {content.offerings.intro && (
                <p className="siara-svc-body-p mb-0">
                  {content.offerings.intro}
                </p>
              )}
            </div>
            <div className="row g-4">
              {content.offerings.items?.map((item, idx) => (
                <div key={idx} className="col-md-6 col-lg-4 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">{item.title}</h3>
                    <p className="siara-cat-info-text mb-0">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. What Is Included */}
      {content.included && (
        <section className="siara-svc-section pt-70 pb-60">
          <div className="container">
            <h2 className="siara-about-headline mb-25">
              {content.included.h2}
            </h2>
            <div className="siara-cat-included-box">
              <ul className="siara-cat-included-list">
                {content.included.items?.map((item, idx) => (
                  <li key={idx}>
                    <Icon name="check" aria-hidden="true" />
                    {typeof item === "string" ? (
                      <span>{item}</span>
                    ) : (
                      <span>
                        <strong>{item.title}</strong> — {item.text}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 5. Who It Is For + 6. Benefits */}
      {(content.audience || content.benefits) && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            <div className="row g-4">
              {content.audience && (
                <div className={content.benefits ? "col-lg-6 d-flex" : "col-12 d-flex"}>
                  <div className="siara-cat-info-box w-100">
                    <h2 className="siara-svc-section-h2 mb-20">
                      {content.audience.h2}
                    </h2>
                    <ul className="siara-cat-included-list">
                      {content.audience.items?.map((item, idx) => (
                        <li key={idx}>
                          <Icon name="check" aria-hidden="true" />
                          <span>
                            <strong>{item.title}</strong> — {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {content.audience.note && (
                      <p className="siara-svc-note mt-20 mb-0">
                        {content.audience.note}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {content.benefits && (
                <div className={content.audience ? "col-lg-6 d-flex" : "col-12 d-flex"}>
                  <div className="siara-cat-info-box w-100">
                    <h2 className="siara-svc-section-h2 mb-20">
                      {content.benefits.h2}
                    </h2>
                    <ul className="siara-cat-included-list">
                      {content.benefits.items?.map((item, idx) => (
                        <li key={idx}>
                          <Icon name="check" aria-hidden="true" />
                          <span>
                            <strong>{item.title}</strong> — {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 7. Process */}
      {content.process && (
        <section className="siara-svc-section pt-70 pb-70">
          <div className="container">
            <div className="mb-35">
              {content.process.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {content.process.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-0">
                {content.process.h2}
              </h2>
            </div>
            <div className="row g-3">
              {content.process.steps?.map((step, idx) => (
                <div key={idx} className="col-md-6 col-lg-4 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">{step.title}</h3>
                    <p className="siara-cat-info-text mb-0">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Technology & Security Approach */}
      {content.approach && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            <div className="siara-svc-narrow">
              <h2 className="siara-about-headline mb-20">
                {content.approach.h2}
              </h2>
              {content.approach.paragraphs?.map((para, idx) => (
                <p key={idx} className="siara-svc-body-p">
                  {para}
                </p>
              ))}
              {content.approach.checklist?.length > 0 && (
                <ul className="siara-cat-included-list mt-20">
                  {content.approach.checklist.map((item, idx) => (
                    <li key={idx}>
                      <Icon name="check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 9. Use Cases by Industry */}
      {content.industries && (
        <section className="siara-svc-section pt-70 pb-60">
          <div className="container">
            <h2 className="siara-about-headline mb-25">
              {content.industries.h2}
            </h2>
            <div className="row g-3">
              {content.industries.items?.map((item, idx) => (
                <div key={idx} className="col-md-6 col-lg-4 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">{item.title}</h3>
                    <p className="siara-cat-info-text mb-0">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Why Siarasystems */}
      {content.whyUs && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-60">
          <div className="container">
            <h2 className="siara-about-headline mb-25">
              {content.whyUs.h2}
            </h2>
            <div className="siara-cat-included-box">
              <ul className="siara-cat-included-list">
                {content.whyUs.items?.map((item, idx) => (
                  <li key={idx}>
                    <Icon name="check" aria-hidden="true" />
                    <span>
                      <strong>{item.title}</strong> — {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 11. FAQs */}
      {content.faqs?.items?.length > 0 && (
        <section className="siara-svc-section pt-70 pb-60">
          <div className="container">
            <h2 className="siara-about-headline mb-30">
              {content.faqs.h2}
            </h2>
            <div className="siara-faq-list">
              {content.faqs.items.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <div
                    key={idx}
                    className={`siara-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <h3 className="siara-faq-item-heading">
                      <button
                        type="button"
                        className="siara-faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`svc_faq_${idx}`}
                        onClick={() =>
                          setOpenFaqIdx((prev) => (prev === idx ? -1 : idx))
                        }
                      >
                        <span className="siara-faq-num">{num}</span>
                        <span className="siara-faq-question">{faq.q}</span>
                        <span className="siara-faq-toggle-icon" aria-hidden="true">
                          <Icon name={isOpen ? "minus" : "plus"} />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`svc_faq_${idx}`}
                          key="content"
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: "hidden" }}
                        >
                          <div className="siara-faq-answer">
                            <p>{faq.a}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 12. Final CTA */}
      {content.finalCta && (
        <section className="siara-svc-section pb-60">
          <div className="container">
            <div className="siara-cat-cross-cta">
              <div className="siara-cat-cross-header">
                {content.finalCta.eyebrow && (
                  <span className="siara-cat-cross-eyebrow">
                    {content.finalCta.eyebrow}
                  </span>
                )}
                <h2 className="siara-cat-cross-title">
                  {content.finalCta.h2}
                </h2>
                {content.finalCta.paragraph && (
                  <p className="siara-cat-cross-desc">
                    {content.finalCta.paragraph}
                  </p>
                )}
              </div>

              <div className="siara-cat-cross-actions">
                {content.finalCta.primaryCta && (
                  <Link
                    to={withContactParams(
                      content.finalCta.primaryCta.href,
                      category.slug,
                      service.slug
                    )}
                    className="siara-cat-cross-btn-primary"
                  >
                    <span>{content.finalCta.primaryCta.label}</span>
                    <Icon name="arrow-right" aria-hidden="true" />
                  </Link>
                )}
                {content.finalCta.secondaryCta && (
                  <Link
                    to={content.finalCta.secondaryCta.href}
                    className="siara-cat-cross-btn-secondary"
                  >
                    <span>{content.finalCta.secondaryCta.label}</span>
                  </Link>
                )}
              </div>

              {content.finalCta.serviceAreaLine && (
                <p className="siara-svc-area-line mt-20 mb-0">
                  {content.finalCta.serviceAreaLine}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 13. Related Services */}
      {content.related?.items?.length > 0 && (
        <section className="siara-svc-section pb-90">
          <div className="container">
            <h2 className="siara-about-headline mb-25">
              {content.related.h2}
            </h2>
            <div className="row g-3">
              {content.related.items.map((relItem) => {
                const found = findServiceAcrossCategories(relItem.slug);
                if (!found) return null;
                return (
                  <div key={relItem.slug} className="col-md-6 col-lg-3 d-flex">
                    <Link
                      to={`/services/${found.category.slug}/${found.service.slug}`}
                      className="siara-svc-related-card w-100"
                    >
                      <div className="siara-cat-cross-card-top">
                        <span className="siara-svc-related-badge">
                          {found.category.title}
                        </span>
                        <span className="siara-svc-related-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </div>
                      <h3 className="siara-svc-related-title">
                        {found.service.name}
                      </h3>
                      <p className="siara-svc-related-desc mb-0">
                        {relItem.text}
                      </p>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ServiceDetail;
