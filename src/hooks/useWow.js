import { useEffect } from "react";
import WOW from "wow.js";

export const useWow = () => {
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.querySelectorAll(".wow").forEach((el) => {
        el.style.visibility = "visible";
      });
      return;
    }

    const wow = new WOW({
      boxClass: "wow",
      animateClass: "animated",
      offset: 0,
      mobile: false,
      live: true,
    });

    wow.init();
  }, []);
};
