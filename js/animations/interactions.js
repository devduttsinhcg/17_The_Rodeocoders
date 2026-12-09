(function () { document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.gsap) return;
  document.addEventListener("pointerover", function (event) {
    var target = event.target.closest(".btn, .hero-cta, .hero-secondary, .filter-pill, .auth-tab-btn");
    if (!target || target.contains(event.relatedTarget)) return;
    window.gsap.to(target, { y: -2, duration: 0.18, ease: "power2.out", overwrite: true });
  });
  document.addEventListener("pointerout", function (event) {
    var target = event.target.closest(".btn, .hero-cta, .hero-secondary, .filter-pill, .auth-tab-btn");
    if (!target || target.contains(event.relatedTarget)) return;
    window.gsap.to(target, { y: 0, duration: 0.2, ease: "power2.out", overwrite: true });
  });
  document.addEventListener("click", function (event) {
    var target = event.target.closest("button, .btn, .hero-cta, .hero-secondary");
    if (!target || target.disabled) return;
    window.gsap.fromTo(target, { scale: 0.975 }, { scale: 1, duration: 0.24, ease: "power2.out", overwrite: true });
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var interactiveCards = document.querySelectorAll(".problem-item, .step-card, .coverage-card, .role-access-card, .kpi-card, .reach-box");
    interactiveCards.forEach(function (card) {
      card.classList.add("motion-spotlight");
      window.gsap.set(card, { transformPerspective: 950 });
      var tiltX = window.gsap.quickTo(card, "rotateX", { duration: 0.38, ease: "power2.out" });
      var tiltY = window.gsap.quickTo(card, "rotateY", { duration: 0.38, ease: "power2.out" });
      var lift = window.gsap.quickTo(card, "y", { duration: 0.38, ease: "power2.out" });
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--spot-x", (x * 100) + "%");
        card.style.setProperty("--spot-y", (y * 100) + "%");
        tiltX((0.5 - y) * 3.5); tiltY((x - 0.5) * 4.5); lift(-2);
      }, { passive: true });
      card.addEventListener("pointerleave", function () {
        window.gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.55, ease: "power3.out", overwrite: true });
      }, { passive: true });
    });

    document.querySelectorAll(".hero-cta, .landing-cta-button").forEach(function (button) {
      var moveX = window.gsap.quickTo(button, "x", { duration: 0.28, ease: "power2.out" });
      var moveY = window.gsap.quickTo(button, "y", { duration: 0.28, ease: "power2.out" });
      button.addEventListener("pointermove", function (event) {
        var rect = button.getBoundingClientRect();
        var dx = (event.clientX - rect.left - rect.width / 2) * 0.12;
        var dy = (event.clientY - rect.top - rect.height / 2) * 0.16;
        moveX(dx); moveY(dy);
      }, { passive: true });
      button.addEventListener("pointerleave", function () {
        window.gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.55)", overwrite: true });
      }, { passive: true });
    });
  }
  var observer = new MutationObserver(function (records) {
    records.forEach(function (record) {
      record.addedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        if (node.matches(".toast-msg")) window.gsap.fromTo(node, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" });
        if (node.matches("tbody tr")) window.gsap.fromTo(node, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.28, ease: "power2.out" });
      });
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
  window.addEventListener("pagehide", function () { observer.disconnect(); }, { once: true });
}); })();
