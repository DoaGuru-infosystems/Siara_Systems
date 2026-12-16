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
    const handleScroll = () => {
      const scroll = window.scrollY;
      const headerSticky = document.getElementById("header-sticky");

      if (headerSticky) {
        if (scroll < 100) {
          headerSticky.classList.remove("td-header-sticky");
        } else {
          headerSticky.classList.add("td-header-sticky");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup function to remove the event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
};
