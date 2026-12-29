import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layout } from "../../layouts/Layout";
import { Seo } from "../../components/common/Seo";
import { Icon } from "../../components/common/Icon";
import { serviceCategories, totalServiceCount } from "../../data/services";
import { aboutPageData } from "../../data/aboutPage";
import { SITE_NAME, SITE_URL } from "../../config/site";

function formatServiceCount(text) {
  return typeof text === "string"
    ? text.replace(/\{\{serviceCount\}\}/g, String(totalServiceCount))
    : text;
}

export const About = () => {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const {
    seo,
    hero,
    story,
    divisions,
    missionVisionValues,
    whyUs,
    process,
    timeline,
    team,
    clients,
    whereWeWork,
    faqs,
    finalCta,
  } = aboutPageData;

  const canonicalUrl = `${SITE_URL}/about`;
  const orgId = `${SITE_URL}/#organization`;

  // telephone, email, logo, sameAs, and foundingDate are omitted until
  // real, non-placeholder company contact details are confirmed.
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_NAME,
        url: SITE_URL,
        description: hero?.paragraph,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jabalpur",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        areaServed: "India",
      },
      {
        "@type": "AboutPage",
        name: seo.title,
        url: canonicalUrl,
        description: seo.description,
        mainEntity: {
          "@id": orgId,
        },
      },
      {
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
            name: "About Us",
            item: canonicalUrl,
          },
        ],
      },
      ...(faqs?.items?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: formatServiceCount(item.a),
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <Layout header={4} footer={4}>
      <Seo
        title={seo.title}
        description={seo.description}
        canonical={canonicalUrl}
        ogTitle={seo.ogTitle}
        ogDescription={seo.ogDescription}
        ogUrl={canonicalUrl}
        ogType="website"
        jsonLd={jsonLdGraph}
      />

      {/* 1. Hero */}
      {hero && (
        <section className="siara-inner-hero siara-svc-hero">
          <div className="siara-inner-hero-overlay" aria-hidden="true"></div>
          <div className="container position-relative z-2">
            <div className="siara-svc-hero-inner">
              <nav className="siara-breadcrumb-pill mb-25" aria-label="Breadcrumb">
                <Link to="/" className="siara-breadcrumb-home">
                  <Icon name="house" className="me-1" aria-hidden="true" />
                  Home
                </Link>
                <span className="siara-breadcrumb-sep" aria-hidden="true">/</span>
                <span className="siara-breadcrumb-current" aria-current="page">
                  About Us
                </span>
              </nav>

              {hero.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">{hero.eyebrow}</span>
                </div>
              )}

              <h1 className="siara-inner-hero-title siara-svc-hero-title">
                {hero.h1}
              </h1>

              {hero.paragraph && (
                <p className="siara-inner-hero-desc mb-20">{hero.paragraph}</p>
              )}

              {hero.tagline && (
                <p className="siara-about-hero-tagline mb-30">{hero.tagline}</p>
              )}

              <div className="siara-inner-hero-actions">
                {hero.primaryCta && (
                  <Link
                    to={hero.primaryCta.href}
                    className="siara-footer-btn-primary"
                  >
                    <span>{hero.primaryCta.label}</span>
                    <Icon name="arrow-right" aria-hidden="true" />
                  </Link>
                )}
                {hero.secondaryCta && (
                  <Link
                    to={hero.secondaryCta.href}
                    className="siara-footer-btn-ghost"
                  >
                    <span>{hero.secondaryCta.label}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Our Story */}
      {story && (
        <section className="siara-svc-section pt-80 pb-60">
          <div className="container">
            <div className="siara-svc-narrow">
              {story.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {story.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-20">{story.h2}</h2>
              {story.paragraphs?.map((para, idx) => (
                <p key={idx} className="siara-svc-body-p">
                  {para}
                </p>
              ))}
              {story.foundingLine && (
                <p className="siara-svc-note mt-20 mb-0">{story.foundingLine}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 3. What We Do — Four Divisions */}
      {divisions && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            <div className="mb-35">
              {divisions.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {divisions.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-15">{divisions.h2}</h2>
              {divisions.intro && (
                <p className="siara-svc-body-p mb-0">{divisions.intro}</p>
              )}
            </div>

            <div className="row g-4">
              {divisions.items?.map((divItem) => {
                const cat = serviceCategories.find(
                  (c) => c.slug === divItem.slug
                );
                if (!cat) return null;
                return (
                  <div key={cat.slug} className="col-md-6 d-flex">
                    <div className="siara-about-div-card w-100">
                      <h3 className="siara-svc-card-h3">{cat.title}</h3>
                      <p className="siara-svc-body-p mb-20">
                        {divItem.description}
                      </p>
                      <Link
                        to={`/services/${cat.slug}`}
                        className="siara-cat-detail-explore-btn mt-auto align-self-start"
                      >
                        <span>{divItem.ctaLabel}</span>
                        <Icon name="arrow-right" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {(divisions.servicesLine || divisions.cta) && (
              <div className="siara-about-div-footer mt-35">
                {divisions.servicesLine && (
                  <p className="siara-svc-body-p mb-0">
                    {formatServiceCount(divisions.servicesLine)}
                  </p>
                )}
                {divisions.cta && (
                  <Link
                    to={divisions.cta.href}
                    className="siara-cat-detail-explore-btn"
                  >
                    <span>{divisions.cta.label}</span>
                    <Icon name="arrow-right" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Mission, Vision & Values */}
      {missionVisionValues && (
        <section className="siara-svc-section pt-70 pb-70">
          <div className="container">
            <div className="mb-35">
              {missionVisionValues.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {missionVisionValues.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-0">
                {missionVisionValues.h2}
              </h2>
            </div>

            <div className="row g-4 mb-40">
              {missionVisionValues.mission && (
                <div className="col-md-6 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">
                      {missionVisionValues.mission.title}
                    </h3>
                    <p className="siara-cat-info-text mb-0">
                      {missionVisionValues.mission.text}
                    </p>
                  </div>
                </div>
              )}

              {missionVisionValues.vision && (
                <div className="col-md-6 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">
                      {missionVisionValues.vision.title}
                    </h3>
                    <p className="siara-cat-info-text mb-0">
                      {missionVisionValues.vision.text}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {missionVisionValues.values && (
              <div>
                <h3 className="siara-svc-section-h2 mb-20">
                  {missionVisionValues.values.title}
                </h3>
                <div className="row g-3">
                  {missionVisionValues.values.items?.map((val, idx) => (
                    <div key={idx} className="col-md-6 col-lg-4 d-flex">
                      <div className="siara-cat-info-box w-100">
                        <h4 className="siara-about-val-h4">{val.title}</h4>
                        <p className="siara-cat-info-text mb-0">{val.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. Why Businesses Choose Siarasystems */}
      {whyUs && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            <div className="mb-30">
              {whyUs.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {whyUs.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-0">{whyUs.h2}</h2>
            </div>

            <div className="siara-cat-included-box">
              <ul className="siara-cat-included-list">
                {whyUs.items?.map((item, idx) => (
                  <li key={idx}>
                    <Icon name="check" aria-hidden="true" />
                    <span>
                      <strong>{item.title}</strong> — {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {whyUs.stats?.length > 0 && (
              <div className="row g-3 mt-25">
                {whyUs.stats.map((stat, idx) => (
                  <div key={idx} className="col-6 col-md-3 d-flex">
                    <div className="siara-cat-info-box w-100">
                      <div className="siara-svc-section-h2 mb-1">
                        {stat.value}
                      </div>
                      <p className="siara-cat-info-text mb-0">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. How We Work With You */}
      {process && (
        <section className="siara-svc-section pt-70 pb-70">
          <div className="container">
            <div className="mb-35">
              {process.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {process.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-0">{process.h2}</h2>
            </div>

            <div className="row g-3">
              {process.steps?.map((step, idx) => (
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

      {/* Optional Timeline (hidden until real milestones are added to aboutPage.js) */}
      {timeline?.items?.length > 0 && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            {timeline.eyebrow && (
              <div className="siara-about-eyebrow-container mb-15">
                <span className="siara-about-eyebrow-pill">
                  {timeline.eyebrow}
                </span>
              </div>
            )}
            <h2 className="siara-about-headline mb-30">{timeline.h2}</h2>
            <div className="row g-3">
              {timeline.items.map((item, idx) => (
                <div key={idx} className="col-md-6 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">
                      {item.year} — {item.title}
                    </h3>
                    <p className="siara-cat-info-text mb-0">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Team (hidden until real team profiles are added to aboutPage.js) */}
      {team?.items?.length > 0 && (
        <section className="siara-svc-section pt-70 pb-70">
          <div className="container">
            {team.eyebrow && (
              <div className="siara-about-eyebrow-container mb-15">
                <span className="siara-about-eyebrow-pill">{team.eyebrow}</span>
              </div>
            )}
            <h2 className="siara-about-headline mb-15">{team.h2}</h2>
            {team.intro && <p className="siara-svc-body-p mb-30">{team.intro}</p>}
            <div className="row g-4">
              {team.items.map((member, idx) => (
                <div key={idx} className="col-md-6 col-lg-3 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">{member.name}</h3>
                    <p className="siara-cat-info-text mb-0">{member.role}</p>
                    {member.bio && (
                      <p className="siara-cat-info-text mt-10 mb-0">
                        {member.bio}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Clients (hidden until real client permissions are added to aboutPage.js) */}
      {clients?.items?.length > 0 && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            {clients.eyebrow && (
              <div className="siara-about-eyebrow-container mb-15">
                <span className="siara-about-eyebrow-pill">
                  {clients.eyebrow}
                </span>
              </div>
            )}
            <h2 className="siara-about-headline mb-15">{clients.h2}</h2>
            {clients.intro && (
              <p className="siara-svc-body-p mb-30">{clients.intro}</p>
            )}
            <div className="row g-3">
              {clients.items.map((client, idx) => (
                <div key={idx} className="col-md-6 col-lg-4 d-flex">
                  <div className="siara-cat-info-box w-100">
                    <h3 className="siara-svc-card-h3">{client.name}</h3>
                    {client.summary && (
                      <p className="siara-cat-info-text mb-0">
                        {client.summary}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Where We Work */}
      {whereWeWork && (
        <section className="siara-svc-section siara-svc-section-alt pt-70 pb-70">
          <div className="container">
            <div className="siara-svc-narrow">
              {whereWeWork.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {whereWeWork.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-20">{whereWeWork.h2}</h2>
              <p className="siara-svc-body-p mb-25">
                {whereWeWork.paragraphBeforeCities}
                {Array.isArray(whereWeWork.cities) &&
                whereWeWork.cities.length > 0
                  ? whereWeWork.cities.join(", ")
                  : null}
                {whereWeWork.paragraphAfterCities}
              </p>
              {whereWeWork.cta && (
                <Link
                  to={whereWeWork.cta.href}
                  className="siara-cat-detail-explore-btn"
                >
                  <span>{whereWeWork.cta.label}</span>
                  <Icon name="arrow-right" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 8. FAQs */}
      {faqs?.items?.length > 0 && (
        <section className="siara-svc-section pt-70 pb-60">
          <div className="container">
            <div className="mb-30">
              {faqs.eyebrow && (
                <div className="siara-about-eyebrow-container mb-15">
                  <span className="siara-about-eyebrow-pill">
                    {faqs.eyebrow}
                  </span>
                </div>
              )}
              <h2 className="siara-about-headline mb-0">{faqs.h2}</h2>
            </div>

            <div className="siara-faq-list">
              {faqs.items.map((faq, idx) => {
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
                        aria-controls={`about_faq_${idx}`}
                        onClick={() =>
                          setOpenFaqIdx((prev) => (prev === idx ? -1 : idx))
                        }
                      >
                        <span className="siara-faq-num">{num}</span>
                        <span className="siara-faq-question">{faq.q}</span>
                        <span
                          className="siara-faq-toggle-icon"
                          aria-hidden="true"
                        >
                          <Icon name={isOpen ? "minus" : "plus"} />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`about_faq_${idx}`}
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
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ overflow: "hidden" }}
                        >
                          <div className="siara-faq-answer">
                            <p>{formatServiceCount(faq.a)}</p>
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

      {/* 9. Final CTA */}
      {finalCta && (
        <section className="siara-svc-section pb-90">
          <div className="container">
            <div className="siara-cat-cross-cta">
              <div className="siara-cat-cross-header">
                <h2 className="siara-cat-cross-title">{finalCta.h2}</h2>
                {finalCta.paragraph && (
                  <p className="siara-cat-cross-desc">{finalCta.paragraph}</p>
                )}
              </div>

              <div className="siara-cat-cross-actions">
                {finalCta.primaryCta && (
                  <Link
                    to={finalCta.primaryCta.href}
                    className="siara-cat-cross-btn-primary"
                  >
                    <span>{finalCta.primaryCta.label}</span>
                    <Icon name="arrow-right" aria-hidden="true" />
                  </Link>
                )}
                {finalCta.secondaryCta && (
                  <Link
                    to={finalCta.secondaryCta.href}
                    className="siara-cat-cross-btn-secondary"
                  >
                    <span>{finalCta.secondaryCta.label}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default About;
