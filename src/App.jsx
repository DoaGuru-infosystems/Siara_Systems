import React, { useEffect, Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useWow } from "./hooks/useWow";
import { useMobileMenu } from "./hooks/useMobileMenu";
import { useSidebar } from "./hooks/useSidebar";
import { usePureCounter } from "./hooks/usePureCounter";

// Lazy-loaded routes for our approved 7 pages + 404 fallback
const HomeFour = lazy(() =>
  import("./pages/home/HomeFour").then((m) => ({ default: m.HomeFour }))
);
const About = lazy(() =>
  import("./pages/about/About").then((m) => ({ default: m.About }))
);
const Service = lazy(() =>
  import("./pages/service/Service").then((m) => ({ default: m.Service }))
);
const CategoryPage = lazy(() =>
  import("./pages/service/CategoryPage").then((m) => ({ default: m.CategoryPage }))
);
const Portfolio = lazy(() =>
  import("./pages/portfolio/Portfolio").then((m) => ({ default: m.Portfolio }))
);
const Contact = lazy(() =>
  import("./pages/contact/Contact").then((m) => ({ default: m.Contact }))
);
const ErrorPage = lazy(() =>
  import("./pages/error/ErrorPage").then((m) => ({ default: m.ErrorPage }))
);

// Fallback loader while lazy chunk resolves
const PageLoadingFallback = () => (
  <div
    style={{
      minHeight: "60vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      className="spinner-border text-dark"
      role="status"
      style={{ width: "2.5rem", height: "2.5rem" }}
    >
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
);

function App() {
  useWow();
  useMobileMenu();
  useSidebar();
  usePureCounter();

  // Scroll to hash target or top on route/hash change
  // Ensures target section top is at least header height + 16px below sticky navbar
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          const header = document.querySelector(".header-sticky, #header-sticky, .tg-header__area");
          let headerHeight = header ? header.getBoundingClientRect().height : 90;
          if (headerHeight < 70) {
            headerHeight = 90;
          }
          // Target top must be at least headerHeight + 16px. We target headerHeight + 24px (~114px)
          const targetOffset = headerHeight + 24;
          const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - targetOffset;
          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: "instant",
          });
        }
      };

      // Execute on mount/update and after DOM settles
      scrollToTarget();
      const timer1 = setTimeout(scrollToTarget, 80);
      const timer2 = setTimeout(scrollToTarget, 220);
      const timer3 = setTimeout(scrollToTarget, 450);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  // Fallback cleanup of initial static preloader on React mount
  useEffect(() => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.remove();
    }
  }, []);

  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <Routes>
        {/* Exactly 7 pages + 404 fallback */}
        <Route path="/" element={<HomeFour />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route
          path="/services/technology-ai"
          element={<CategoryPage categorySlug="technology-ai" />}
        />
        <Route
          path="/services/creative-media"
          element={<CategoryPage categorySlug="creative-media" />}
        />
        <Route path="/services/:categorySlug" element={<CategoryPage />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
