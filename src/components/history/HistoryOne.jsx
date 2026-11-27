import React, { useEffect } from "react";
import $ from "jquery";
import { aboutConfig, historyTimeline } from "../../data/about";

export const HistoryOne = () => {
  useEffect(() => {
    if ($.fn.onePageNav) {
      $("#section-time").onePageNav({
        currentClass: "current",
        scrollSpeed: 950,
      });
    }
  }, []);

  return (
    <div className="td-history-area pb-60 pt-65">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="td-history-title-wrap mb-80">
              <span className="td-section-title-pre mb-10">
                {aboutConfig.eyebrow}
              </span>
              <h2 className="td-section-title">
                {aboutConfig.title}
              </h2>
              <p className="mt-20 text-muted" style={{ maxWidth: "480px" }}>
                {aboutConfig.description}
              </p>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="td-history-wrapper p-relative">
              <div className="td-history-navebar d-none d-sm-block">
                <ul id="section-time">
                  {historyTimeline.map((item, index) => (
                    <li key={item.id} className={index === 0 ? "current" : ""}>
                      <span></span>
                      <a href={`#history-${item.id}`} title={item.title}>
                        {`0${item.id}`}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {historyTimeline.map((item) => (
                <div
                  key={item.id}
                  id={`history-${item.id}`}
                  className="td-history-item mb-80"
                >
                  <h2 className="td-history-year mb-35 d-flex align-items-center gap-3">
                    {item.phase}
                    <span
                      className="badge px-2 py-1"
                      style={{
                        backgroundColor: "#f1f5f9",
                        color: "#64748b",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        border: "1px solid #cbd5e1",
                      }}
                    >
                      {item.badge}
                    </span>
                  </h2>
                  <h4 className="td-history-title mb-20">{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
