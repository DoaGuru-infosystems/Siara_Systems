import React from "react";
import mapImg from "../../assets/img/brands/map.png";
import { clientsData } from "../../data/about";

export const BrandTwo = () => {
  return (
    <div className="td-brand-area fix pt-135 pb-160">
      <div className="container">
        <div className="row gx-0">
          <div className="col-lg-6">
            <div className="td-brand-title-wrap p-relative mb-40">
              <span className="td-section-title-pre mb-10">
                Network & Partnerships
              </span>
              <h2 className="td-section-title mb-30">
                Representative
                <br />
                Partners & Clients
              </h2>
              <p className="text-muted mb-20" style={{ maxWidth: "420px" }}>
                Collaborating across modern technology platforms, cloud infrastructures, and creative publishing networks.
              </p>
              <img
                className="td-brand-map d-none d-lg-block"
                src={mapImg}
                alt="map"
              />
            </div>
          </div>

          <div className="col-lg-6">
            <div className="row gx-0">
              {clientsData.slice(0, 2).map((client, idx) => (
                <div key={client.id} className="col-lg-6 col-md-6 col-sm-6">
                  <div className="td-brand-logo-wrap-2 td-brand-logo-border p-relative text-center p-4">
                    <a href="#" aria-label={client.name}>
                      <img
                        className="td-brand-logo-2"
                        src={client.img}
                        alt={client.name}
                      />
                    </a>
                    <div className="mt-2">
                      <span
                        className="badge"
                        style={{
                          backgroundColor: "#f8fafc",
                          color: "#64748b",
                          fontSize: "0.7rem",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        [Sample Client]
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-12">
            <div className="row gx-0">
              {clientsData.slice(2).map((client) => (
                <div key={client.id} className="col-lg-4 col-md-4 col-sm-6">
                  <div className="td-brand-logo-wrap-2 td-brand-logo-border p-relative text-center p-4">
                    <a href="#" aria-label={client.name}>
                      <img
                        className="td-brand-logo-2"
                        src={client.img}
                        alt={client.name}
                      />
                    </a>
                    <div className="mt-2">
                      <span
                        className="badge"
                        style={{
                          backgroundColor: "#f8fafc",
                          color: "#64748b",
                          fontSize: "0.7rem",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        [Sample Client]
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
