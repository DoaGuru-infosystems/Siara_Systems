import React, { useEffect } from "react";
import { Layout } from "../../layouts/Layout";
import { HeroFour } from "../../components/hero_sections/HeroFour";
import { AboutFour } from "../../components/about/AboutFour";
import { ServiceAreaThree } from "../../components/service/ServiceAreaThree";
import { ServiceAreaFour } from "../../components/service/ServiceAreaFour";
import { TeamTwo } from "../../components/teams/TeamTwo";
import { TestimonialFour } from "../../components/testimonials/TestimonialFour";
import { VideoAreaThree } from "../../components/video_areas/VideoAreaThree";
import { TextSliderOne } from "../../components/text_slider/TextSliderOne";
import { PortfolioThree } from "../../components/portfolio/PortfolioThree";
import { SubscribeOne } from "../../components/subscribe/SubscribeOne";
import { ChooseOne } from "../../components/choose/ChooseOne";
import { FaqTwo } from "../../components/faq/FaqTwo";
import { MapOne } from "../../components/map/MapOne";
import { ContactThree } from "../../components/contact/ContactThree";

export const HomeFour = () => {
  useEffect(() => {
    document.title = "Siarasystems — Technology & AI | Creative & Media Solutions";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "We Build Digital Experiences That Move Businesses Forward. Technology & AI and Creative & Media services.";
  }, []);
  return (
    <Layout header={4} footer={4}>
      {/* hero */}
      <HeroFour />

      {/* about */}
      <AboutFour />

      {/* service */}
      <ServiceAreaThree />
      {/* <ServiceAreaFour /> */}

      {/* team */}
      {/* <TeamTwo /> */}

      {/* testimonial */}
      {/* <TestimonialFour /> */}

      {/* video */}
      <VideoAreaThree />

      {/* slider */}
      <TextSliderOne />

      {/* portfolio */}
      <PortfolioThree />

      {/* subscribe */}
      <SubscribeOne />

      {/* choose */}
      <ChooseOne />

      {/* faq */}
      <FaqTwo />

      {/* map */}
      {/* <MapOne /> */}

      {/* contact */}
      <ContactThree />
    </Layout>
  );
};
