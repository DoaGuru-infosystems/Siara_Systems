import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Layout } from "../../layouts/Layout";
import errorImage from "../../assets/img/error/error.jpg";

export const ErrorPage = () => {
  useEffect(() => {
    document.title = "404 Not Found — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "The page you are looking for could not be found. Return to the Siarasystems homepage.";
  }, []);

  return (
    <Layout breadcrumbTitle={"Page Not Found"} breadcrumbSubtitle={"404 Error"}>
      <div
        className="td-error-area td-error-spacing fix bg-position pt-120 pb-120"
        style={{ backgroundImage: `url(${errorImage})` }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="td-error-content text-center">
                <h2 className="td-error-title mb-5" style={{ fontSize: "6rem", fontWeight: 800 }}>
                  404
                </h2>
                <h4 className="td-error-text mb-20" style={{ fontWeight: 700 }}>
                  Page Not Found
                </h4>
                <p className="text-muted mb-40 mx-auto" style={{ maxWidth: "460px" }}>
                  The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <div className="td-error-btn td-hero-4-btn d-inline-block">
                  <Link to="/" className="td-btn td-btn-7 td-left-right">
                    <span className="td-arrow-angle mr-10">
                      <svg
                        className="td-arrow-svg-top-right"
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="10"
                        viewBox="0 0 10.00 10.00"
                      >
                        <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                        <path d="M1.018 10.009 0 8.991l7.569-7.582H1.723L1.737 0h8.26v8.274H8.574l.013-5.847Z" />
                      </svg>
                    </span>
                    Go Back Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ErrorPage;
