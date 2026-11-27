import React from "react";
import { Link } from "react-router-dom";
import { teamConfig, teamMembers } from "../../data/team";

export const TeamTwo = () => {
  // Helper to render a team card preserving exact template markup & classes
  const renderTeamCard = (member, delay) => (
    <div
      key={member.id}
      className="col-xl-3 col-lg-6 col-md-6 wow fadeInLeft"
      data-wow-delay={delay}
      data-wow-duration="1s"
    >
      <div className="td-team-4-item p-relative">
        <div className="td-team-4-thumb p-relative">
          <img className="w-100" src={member.image} alt={member.name} />
          <span></span>
        </div>
        <div className="td-team-4-content">
          <span>
            <strong
              style={{
                color: "var(--td-theme-primary)",
                marginRight: "6px",
                textTransform: "uppercase",
                fontSize: "11px",
                letterSpacing: "0.5px",
              }}
            >
              [{member.badge}]
            </strong>{" "}
            {member.role}
          </span>
          <h4 className="td-team-4-title">
            <Link to="/team">{member.name}</Link>
          </h4>
        </div>
        <div className="td-team-4-social">
          <span>
            <i className="fa-sharp fa-regular fa-plus fa-fw"></i>
          </span>
          <ul>
            {member.socials.map((s, idx) => (
              <li key={idx}>
                <a href={s.href} aria-label={s.name}>
                  {s.isX ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                    </svg>
                  ) : (
                    <i className={s.icon}></i>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="td-team-area fix">
      <div className="container-fluid p-0">
        <div className="row gx-0 align-items-center">
          {/* Member 1 */}
          {teamMembers[0] && renderTeamCard(teamMembers[0], ".3s")}

          {/* Member 2 */}
          {teamMembers[1] && renderTeamCard(teamMembers[1], ".4s")}

          {/* Title and Call-to-action Block */}
          <div
            className="col-xl-6 col-lg-6 col-md-6 wow fadeInLeft"
            data-wow-delay=".5s"
            data-wow-duration="1s"
          >
            <div className="td-team-4-title-wrap ml-120">
              <span className="td-section-title-pre mb-10">
                {teamConfig.eyebrow}
              </span>
              <h2 className="td-section-title mb-90">{teamConfig.title}</h2>
              <div className="td-team-4-btn-wrap d-flex align-items-center">
                <div className="td-about-btn mr-20">
                  <Link className="td-btn td-left-right" to={teamConfig.btnHref}>
                    {teamConfig.btnText}
                    <span className="td-arrow-angle ml-10">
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
                  </Link>
                </div>
                <div className="td-team-4-top-social">
                  <a href="#" aria-label="Globe">
                    <i className="fa-sharp fa-regular fa-globe"></i>
                  </a>
                  <a href="#" aria-label="Behance">
                    <i className="fa-brands fa-behance"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Member 3 */}
          {teamMembers[2] && renderTeamCard(teamMembers[2], ".6s")}

          {/* Member 4 */}
          {teamMembers[3] && renderTeamCard(teamMembers[3], ".7s")}

          {/* Member 5 */}
          {teamMembers[4] && renderTeamCard(teamMembers[4], ".8s")}

          {/* Member 6 */}
          {teamMembers[5] && renderTeamCard(teamMembers[5], ".9s")}
        </div>
      </div>
    </div>
  );
};
