import { useEffect } from "react";
import $ from "jquery";
import { useLocation } from "react-router-dom";

export const useSidebar = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    $(".td-menu-bar").on("click", function () {
      $(".tdoffcanvas").addClass("opened");
      $(".body-overlay").addClass("apply");
      $("body").addClass("tdoffcanvas-opened");
    });

    $(".close-btn, .body-overlay").on("click", function () {
      $(".tdoffcanvas").removeClass("opened");
      $(".body-overlay").removeClass("apply");
      $("body").removeClass("tdoffcanvas-opened");
    });

    return () => {
      $(".td-menu-bar, .close-btn, .body-overlay").off("click");
      $("body").removeClass("tdoffcanvas-opened");
    };
  }, [pathname]);
};
