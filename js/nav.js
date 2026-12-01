(function () {
  "use strict";

  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".site-nav");

  if (!burger || !nav) {
    return;
  }

  function closeMenu() {
    burger.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }

  burger.addEventListener("click", function () {
    var open = burger.getAttribute("aria-expanded") === "true";
    if (open) {
      closeMenu();
    } else {
      burger.setAttribute("aria-expanded", "true");
      nav.classList.add("open");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      closeMenu();
      burger.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (burger.getAttribute("aria-expanded") !== "true") {
      return;
    }
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) {
      closeMenu();
    }
  });
})();
