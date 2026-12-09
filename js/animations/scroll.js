(function () { document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var gsap = window.gsap;
  if (!gsap || !window.ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(window.ScrollTrigger);
  var groups = [
    ".landing-section .section-kicker, .landing-section .section-sub",
    ".platform-image-wrap",
    ".transparency-strip, main.page-main .page-header, .dash-canal-hero",
    ".page-main > .container > .card, .page-main > .container > .section-block"
  ];
  groups.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (element) {
      if (element.closest(".hidden")) return;
      gsap.fromTo(element, { opacity: 0, y: 18 }, {
        opacity: 1, y: 0, duration: 0.62, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
  });
  document.querySelectorAll(".landing-section .section-heading").forEach(function (heading) {
    gsap.fromTo(heading, { opacity: 0, y: 18, clipPath: "inset(0 0 88% 0)" }, {
      opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.82, ease: "power3.out", clearProps: "all",
      scrollTrigger: { trigger: heading, start: "top 86%", once: true }
    });
  });
}); })();
