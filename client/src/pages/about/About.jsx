import React, { useEffect } from "react";
import { Layout } from "../../layouts/Layout";
import { AboutFive } from "../../components/about/AboutFive";
import { HistoryOne } from "../../components/history/HistoryOne";
import { TeamFour } from "../../components/teams/TeamFour";
import { BrandTwo } from "../../components/brands/BrandTwo";

export const About = () => {
  useEffect(() => {
    document.title = "About Us — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Learn about Siarasystems and how we work across Technology & AI and Creative & Media.";
  }, []);

  return (
    <Layout
      breadcrumbTitle={"About Us"}
      breadcrumbSubtitle={"About"}
      breadcrumbDescription={
        "Uniting software engineering, applied AI, digital marketing, creative media, and strategic consulting under one roof."
      }
    >
      {/* image strip */}
      <AboutFive />

      {/* history timeline */}
      <HistoryOne />

      {/* team and advisors */}
      <TeamFour />

      {/* clients area */}
      <BrandTwo />
    </Layout>
  );
};

export default About;
