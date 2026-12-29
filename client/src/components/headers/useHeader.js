import { useEffect } from "react";

export const useHeaderLang = () => {
  useEffect(() => {
    const toggleEl = document.getElementById("td-header-lang-toggle");
    if (toggleEl) {
      const handleClick = (e) => {
        const langLists = document.querySelectorAll(".td-lang-list");
        if (toggleEl.contains(e.target)) {
          langLists.forEach((el) => el.classList.toggle("td-lang-list-open"));
        } else {
          langLists.forEach((el) => el.classList.remove("td-lang-list-open"));
        }
      };

      window.addEventListener("click", handleClick);
      return () => window.removeEventListener("click", handleClick);
    }
  }, []);
};

export const useHeaderSticky = () => {
  useEffect(() => {
    const syncTopBarOffset = () => {
      const headerEl = document.querySelector(".siara-site-header");
      const topBar = headerEl?.querySelector(".td-header-top");
      const topBarHeight = topBar ? topBar.getBoundingClientRect().height : 0;
      if (headerEl) {
        headerEl.style.setProperty("--siara-topbar-h", `${topBarHeight}px`);
      }
      return topBarHeight;
    };

    const handleScroll = () => {
      const threshold = syncTopBarOffset();
      const headerSticky = document.getElementById("header-sticky");
      if (!headerSticky) return;

      if (window.scrollY <= threshold) {
        headerSticky.classList.remove("td-header-sticky");
      } else {
        headerSticky.classList.add("td-header-sticky");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // Cleanup function to remove the event listeners
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      const headerSticky = document.getElementById("header-sticky");
      if (headerSticky) headerSticky.classList.remove("td-header-sticky");
    };
  }, []);
};
