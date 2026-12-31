import React from "react";
import { ScrollToTopButton } from "../components/scroll_to_top_btn/ScrollToTopButton";
import { FloatingContact } from "../components/common/FloatingContact";
import { HeaderFour } from "../components/headers/HeaderFour";
import { MobileNavbar } from "../components/headers/MobileNavbar";
import { FooterFour } from "../components/footers/FooterFour";
import { Breadcrumb } from "../components/breadcrumb/Breadcrumb";

export const Layout = ({
  children,
  header = 4,
  footer = 4,
  breadcrumbTitle,
  breadcrumbSubtitle,
  breadcrumbDescription,
  breadcrumbBottomText,
  breadcrumbItems,
}) => {
  return (
    <>
      {/* Accessible skip link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Scroll-top button */}
      <ScrollToTopButton />

      {/* Floating WhatsApp & Call Buttons */}
      <FloatingContact />

      {/* Unified Global Header */}
      <HeaderFour />

      {/* Mobile Offcanvas Navbar */}
      <MobileNavbar />

      {/* Page Breadcrumb Banner */}
      {breadcrumbTitle && (
        <Breadcrumb
          title={breadcrumbTitle}
          subtitle={breadcrumbSubtitle || breadcrumbTitle}
          description={breadcrumbDescription}
          bottomText={breadcrumbBottomText || "Siarasystems"}
          breadcrumbItems={breadcrumbItems}
        />
      )}

      {/* Page Content */}
      <main id="main-content" tabIndex="-1">
        {children}
      </main>

      {/* Unified Global Footer */}
      <FooterFour />
    </>
  );
};

export default Layout;
