import React from "react";
import mapImage from "../../assets/img/map/map.png";

export const MapOne = () => {
  return (
    <div className="td-map-area pt-140">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4">
            <div className="td-map-count">
              <span className="td-section-title-pre mb-10">[Sample Map]</span>
              <h2 className="td-map-count-title">
                Where we work
              </h2>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="td-map-para">
              <p>
                Location and coverage details are currently placeholders. Verified operational hubs and regional contact details will be added as office locations are finalized.
              </p>
              <div className="mt-20">
                <a href="#" className="td-btn td-left-right">
                  Get directions
                  <span className="td-arrow-angle">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 13 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 12L12 1M12 1H3M12 1V10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="td-map-thumb p-relative">
              <img className="w-100" src={mapImage} alt="Global Operations Map" />
              <span className="td-map-lucation-dot one td-pulse-border"></span>
              <span className="td-map-lucation-dot two td-pulse-border"></span>
              <span className="td-map-lucation-dot three td-pulse-border"></span>
              <span className="td-map-lucation-dot four td-pulse-border"></span>
              <span className="td-map-lucation-dot five td-pulse-border"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapOne;
