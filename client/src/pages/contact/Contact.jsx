import React, { useEffect } from "react";
import { Layout } from "../../layouts/Layout";
import { ContactMap } from "../../components/contact/ContactMap";
import { ContactFour } from "../../components/contact/ContactFour";
import { FaqTwo } from "../../components/faq/FaqTwo";

export const Contact = () => {
  useEffect(() => {
    document.title = "Contact Us — Siarasystems";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Get in touch with Siarasystems for Technology & AI and Creative & Media inquiries.";
  }, []);

  return (
    <Layout
      breadcrumbTitle={"Get In Touch"}
      breadcrumbSubtitle={"Contact"}
      breadcrumbDescription={
        "Connect with Siarasystems across Technology & AI, Digital Marketing & Growth, Creative & Media, and Business Consulting."
      }
    >
      {/* Static Map Block */}
      {/* <ContactMap /> */}

      {/* Office Cards & Free Quote Form */}
      <ContactFour />

      {/* Frequently Asked Questions */}
      <FaqTwo />
    </Layout>
  );
};

export default Contact;
