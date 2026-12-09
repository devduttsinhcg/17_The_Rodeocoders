(function () { document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var hero = document.querySelector(".landing-hero");
  if (!hero) return;
  var ns = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "hero-waterline"); svg.setAttribute("viewBox", "0 0 1440 44");
  svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
  var defs = document.createElementNS(ns, "defs");
  var gradient = document.createElementNS(ns, "linearGradient");
  gradient.setAttribute("id", "hero-water-gradient");
  gradient.setAttribute("x1", "0%"); gradient.setAttribute("x2", "100%");
  [["0%", "#22d3ee"], ["52%", "#36e6b2"], ["100%", "#c4f15d"]].forEach(function (stopData) {
    var stop = document.createElementNS(ns, "stop");
    stop.setAttribute("offset", stopData[0]); stop.setAttribute("stop-color", stopData[1]);
    gradient.appendChild(stop);
  });
  defs.appendChild(gradient); svg.appendChild(defs);
  var path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M0 22 C180 8 280 36 460 22 S740 8 920 22 S1200 36 1440 18");
  svg.appendChild(path); hero.appendChild(svg);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var gsap = window.gsap;
  function revealHero() {
    if (gsap) {
      document.body.classList.add("motion-ready");
      var copy = hero.querySelectorAll(".hero-title, .hero-hindi, .hero-lead, .hero-actions");
      gsap.fromTo(copy, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.76, stagger: 0.14, ease: "power3.out", delay: 0.1, clearProps: "all" });
    }
    if (window.anime) window.anime({ targets: path, strokeDashoffset: [window.anime.setDashoffset, 0], duration: 1250, easing: "easeOutQuad" });
  }
  if (document.documentElement.classList.contains("has-opening-simulation")) {
    document.body.classList.add("motion-ready");
    window.addEventListener("samjal:opening-reveal", revealHero, { once: true });
  } else {
    revealHero();
  }
}); })();
