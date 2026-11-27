import React from "react";
import { Link } from "react-router-dom";
import { advisorsData } from "../../data/about";

export const TeamFour = () => {
  return (
    <div className="td-team-area td-grey-bg pt-140 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div
              className="td-team-5-title-wrap mb-75 text-center wow fadeInUp"
              data-wow-delay=".3s"
              data-wow-duration="1s"
            >
              <span className="td-section-title-pre mb-10">Our Advisors</span>
              <h2 className="td-section-title">Multidisciplinary Advisory Board</h2>
            </div>
          </div>

          {advisorsData.map((advisor, index) => (
            <div
              key={advisor.id}
              className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={`${0.3 + index * 0.1}s`}
              data-wow-duration="1s"
            >
              <div className="td-team-5-wrap mb-40">
                <div className="td-team-5-thumb mb-40 p-relative">
                  <img
                    className="w-100 rounded-2"
                    src={advisor.img}
                    alt={advisor.name}
                  />
                  <span
                    className="badge p-relative position-absolute top-0 start-0 m-3 px-2 py-1"
                    style={{
                      backgroundColor: "#20282d",
                      color: "#ffffff",
                      fontSize: "0.75rem",
                    }}
                  >
                    {advisor.badge}
                  </span>
                </div>
                <div className="td-team-5-content">
                  <h3 className="td-team-5-title">
                    <Link to="/about">{advisor.name}</Link>
                  </h3>
                  <span className="td-team-5-position">{advisor.role}</span>
                </div>
                <div className="td-team-5-social">
                  <span></span>
                  <ul>
                    <li>
                      <a href="#" aria-label="Social Link">
                        <i className="fa-brands fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="Social Link">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 512 512"
                          width="12"
                          height="12"
                          fill="currentColor"
                        >
                          <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                        </svg>
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="Social Link">
                        <i className="fa-brands fa-behance"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="Social Link">
                        <i className="fa-brands fa-linkedin"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
