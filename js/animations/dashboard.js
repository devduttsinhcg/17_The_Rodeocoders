(function () { document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var gsap = window.gsap;
  if (!gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var reaches = document.querySelectorAll(".canal-reaches .reach-box");
  if (reaches.length) gsap.fromTo(reaches, { opacity: 0, y: 12 }, {
    opacity: 1, y: 0, duration: 0.48, stagger: 0.1, ease: "power2.out", clearProps: "all"
  });
  document.querySelectorAll(".kpi-value").forEach(function (value) {
    var text = value.textContent.trim();
    var match = text.match(/^([\d,]+)(.*)$/);
    if (!match) return;
    var end = Number(match[1].replace(/,/g, ""));
    if (!Number.isFinite(end) || end === 0) return;
    var state = { n: 0 };
    gsap.to(state, { n: end, duration: 0.7, delay: 0.12, ease: "power2.out", onUpdate: function () {
      value.textContent = Math.round(state.n).toLocaleString() + match[2];
    }, onComplete: function () { value.textContent = text; } });
  });
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.batch(".bar-fill", {
      start: "top 92%", once: true, onEnter: function (bars) {
        gsap.fromTo(bars, { scaleX: 0, transformOrigin: "left center" }, {
          scaleX: 1, duration: 0.9, stagger: 0.09, ease: "power3.out", clearProps: "transform"
        });
      }
    });
    var rows = document.querySelectorAll(".data-table tbody tr");
    if (rows.length) gsap.fromTo(rows, { opacity: 0, y: 10 }, {
      opacity: 1, y: 0, duration: 0.42, stagger: 0.035, ease: "power2.out", clearProps: "all",
      scrollTrigger: { trigger: rows[0].parentElement, start: "top 88%", once: true }
    });
    var alerts = document.querySelectorAll(".alerts-grid .alert-card");
    if (alerts.length) gsap.fromTo(alerts, { opacity: 0, x: 16 }, {
      opacity: 1, x: 0, duration: 0.48, stagger: 0.1, ease: "power2.out", clearProps: "all",
      scrollTrigger: { trigger: alerts[0].parentElement, start: "top 88%", once: true }
    });
  }
}); })();
