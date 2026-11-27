import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import App from "./App.jsx";

// necessary css
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/swiper-gl.min.css";
import "./assets/css/font-awesome-pro.css";
import "./assets/css/spacing.css";
import "./assets/css/animate.css";
import "./assets/css/main.css";
import "./assets/css/siara-custom.css";

// necessary js
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./assets/js/parallax-scroll.js";
import "./assets/js/onpage-menu.js";
import "./assets/js/jquery-appear.js";

// Helper to ensure preloader is removed even if rendering delays
const dismissPreloader = () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.remove();
  }
};

try {
  createRoot(document.getElementById("root")).render(
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  );
} catch (err) {
  console.error("Critical root render failure:", err);
  dismissPreloader();
} finally {
  if (document.readyState === "complete") {
    dismissPreloader();
  } else {
    window.addEventListener("load", dismissPreloader, { once: true });
  }
}
