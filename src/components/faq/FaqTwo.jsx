import React from "react";
import bgImage from "../../assets/img/faq/home4/bg.png";
import { faqsConfig, faqsData } from "../../data/faqs";

export const FaqTwo = () => {
  return (
    <div
      className="td-faq-area bg-position pt-140 pb-110"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-10">
            <div
              className="td-chose-title-wrap text-center mb-75 wow fadeInUp"
              data-wow-delay=".3s"
              data-wow-duration="1s"
            >
              <span className="td-section-title-pre mb-10">
                {faqsConfig.eyebrow}
              </span>
              <h2 className="td-section-title">{faqsConfig.title}</h2>
            </div>
            <div className="td-faq-wrapper">
              <div
                className="accordion td-faq-4-accordion"
                id="return_faqaccordion"
              >
                {faqsData.map((faq, index) => {
                  const delay = 0.4 + index * 0.1;
                  return (
                    <div
                      key={faq.id}
                      className={`accordion-item td-faq-4-item wow fadeInUp ${
                        faq.expanded ? "td-faq-active" : ""
                      }`}
                      data-wow-delay={`${delay.toFixed(1)}s`}
                      data-wow-duration="1s"
                    >
                      <h2 className="accordion-header" id={faq.id}>
                        <button
                          className={`accordion-button td-faq-btn-2 td-faq-4-btn ${
                            faq.expanded ? "" : "collapsed"
                          }`}
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#${faq.targetId}`}
                          aria-expanded={faq.expanded ? "true" : "false"}
                          aria-controls={faq.targetId}
                        >
                          {faq.question}
                          <span className="accordion-btn">
                            <b className="td-btn-group p-relative">
                              <i className="fa-solid fa-arrow-up-long fa-fw td-up"></i>
                              <i className="fa-solid fa-arrow-down-long fa-fw td-down"></i>
                            </b>
                          </span>
                        </button>
                      </h2>
                      <div
                        id={faq.targetId}
                        className={`accordion-collapse collapse ${
                          faq.expanded ? "show" : ""
                        }`}
                        aria-labelledby={faq.id}
                        data-bs-parent="#return_faqaccordion"
                      >
                        <div className="accordion-body td-faq-para">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqTwo;
