import React, { useEffect, Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// Lazy-loaded routes + 404 fallback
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
const ServiceDetail = lazy(() =>
  import("./pages/service/ServiceDetail").then((m) => ({ default: m.ServiceDetail }))
);
const Portfolio = lazy(() =>
  import("./pages/portfolio/Portfolio").then((m) => ({ default: m.Portfolio }))
);
const Careers = lazy(() =>
  import("./pages/careers/Careers").then((m) => ({ default: m.Careers }))
);
const Blog = lazy(() =>
  import("./pages/blog/Blog").then((m) => ({ default: m.Blog }))
);
const Login = lazy(() =>
  import("./pages/auth/Login").then((m) => ({ default: m.Login }))
);
const AdminLayout = lazy(() =>
  import("./components/admin/AdminLayout").then((m) => ({
    default: m.AdminLayout,
  }))
);
const AdminOverview = lazy(() =>
  import("./pages/admin/AdminOverview").then((m) => ({
    default: m.AdminOverview,
  }))
);
const AdminBlog = lazy(() =>
  import("./pages/admin/AdminBlog").then((m) => ({ default: m.AdminBlog }))
);
const AdminInquiries = lazy(() =>
  import("./pages/admin/AdminInquiries").then((m) => ({
    default: m.AdminInquiries,
  }))
);
const AdminServices = lazy(() =>
  import("./pages/admin/AdminServices").then((m) => ({
    default: m.AdminServices,
  }))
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
        {/* Public Routes + 404 fallback */}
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
        <Route path="/services/:categorySlug/:serviceSlug" element={<ServiceDetail />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Blog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverview />} />
          <Route path="blog" element={<AdminBlog />} />
          <Route path="inquiries" element={<AdminInquiries />} />
          <Route path="services" element={<AdminServices />} />
        </Route>
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
