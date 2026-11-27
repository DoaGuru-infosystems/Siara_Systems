import React from "react";
import { videoConfig } from "../../data/video";

export const VideoAreaThree = () => {
  return (
    <div className="td-video-area pt-140 pb-135">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="td-video-team-title-wrap mb-60">
              <span className="td-section-title-pre mb-10">
                {videoConfig.eyebrow}
              </span>
              <h2 className="td-section-title">{videoConfig.title}</h2>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="td-video-4-thumb fix p-relative">
              <img
                className="w-100"
                src={videoConfig.posterImg}
                alt={videoConfig.alt}
                width="1290"
                height="600"
                loading="lazy"
              />
              <div className="td-video-4-popup">
                {/* Purely decorative visual badge (no click handler, no pointer cursor, aria-hidden) */}
                <span
                  className="td-video-play td-pulse-border"
                  style={{ pointerEvents: "none", cursor: "default" }}
                  aria-hidden="true"
                >
                  <span className="p-relative z-index-11">
                    <svg
                      width="14"
                      height="20"
                      viewBox="0 0 14 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M14 10L0 20V0L14 10Z" fill="currentColor" />
                    </svg>
                  </span>
                </span>
              </div>
              <h3 className="td-video-4-big-title d-none d-md-block">
                {videoConfig.bigTitle}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
