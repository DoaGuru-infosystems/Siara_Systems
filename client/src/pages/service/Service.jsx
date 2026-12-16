import React, { useEffect } from "react";
import { Layout } from "../../layouts/Layout";
import { ServicesDirectory } from "../../components/service/ServicesDirectory";
import { TextSliderTwo } from "../../components/text_slider/TextSliderTwo";
import { ContactTwo } from "../../components/contact/ContactTwo";
import { totalServiceCount } from "../../data/services";

export const Service = () => {
  useEffect(() => {
    // Unique document title and meta description per requirements
    document.title =
      "Services Directory — Siarasystems | Technology, Marketing, Creative & Consulting";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      `Explore our ${totalServiceCount} services across Technology & AI, Digital Marketing & Growth, Creative & Media, and Business Consulting.`;
  }, []);

  return (
    <Layout
      header={4}
      footer={4}
      breadcrumbTitle="Services Directory"
      breadcrumbSubtitle="Services"
      breadcrumbDescription={`Explore all ${totalServiceCount} specialized services across Technology & AI, Digital Marketing & Growth, Creative & Media, and Business Consulting.`}
      breadcrumbBottomText="Directory"
    >
      {/* 2 Category Overview Blocks + Full 15-Service Directory */}
      <ServicesDirectory />

      {/* Outlined text band */}
      <TextSliderTwo />

      {/* Contact inquiry block */}
      <ContactTwo />
    </Layout>
  );
};

export default Service;
