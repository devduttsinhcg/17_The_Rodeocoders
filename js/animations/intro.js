(function () { document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gsap = window.gsap;
  var logo = document.querySelector(".site-header .brand-logo");
  if (!logo || reduce || !gsap) return;
  function revealLogo() {
    gsap.fromTo(logo, { opacity: 0, scale: 0.86, rotate: -8 }, {
      opacity: 1, scale: 1, rotate: 0, duration: 0.72, ease: "power3.out", clearProps: "all"
    });
  }
  if (document.documentElement.classList.contains("has-opening-simulation")) {
    window.addEventListener("samjal:opening-reveal", revealLogo, { once: true });
  } else {
    revealLogo();
  }
}); })();
