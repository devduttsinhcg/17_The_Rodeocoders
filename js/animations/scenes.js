(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var gsap = window.gsap, trigger = window.ScrollTrigger;
    if (!gsap || !trigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(trigger);

    var hero = document.querySelector(".landing-hero");
    if (hero && window.matchMedia("(min-width: 760px)").matches) {
      gsap.to(hero.querySelector(".hero-bg-video"), {
        scale: 1.16, yPercent: 9, ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.8 }
      });
      gsap.to(hero.querySelector(".hero-copy"), {
        y: -42, opacity: 0.38, ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom 35%", scrub: 0.8 }
      });
    }

    var image = document.querySelector(".platform-image");
    if (image) gsap.fromTo(image, { clipPath: "inset(0 100% 0 0 round 22px)", scale: 1.08 }, {
      clipPath: "inset(0 0% 0 0 round 22px)", scale: 1, duration: 1.15, ease: "power3.inOut",
      scrollTrigger: { trigger: image, start: "top 78%", once: true }
    });

    var steps = document.querySelector(".steps-grid");
    if (steps) {
      var cards = steps.querySelectorAll(".step-card");
      gsap.fromTo(cards, { y: 54, opacity: 0, rotateX: 7 }, {
        y: 0, opacity: 1, rotateX: 0, duration: 0.82, stagger: 0.14, ease: "power3.out",
        scrollTrigger: { trigger: steps, start: "top 75%", once: true }
      });
      gsap.fromTo(steps.querySelectorAll(".step-num"), { scale: 0.55, rotate: -14 }, {
        scale: 1, rotate: 0, duration: 0.65, stagger: 0.14, delay: 0.16, ease: "back.out(1.5)",
        scrollTrigger: { trigger: steps, start: "top 75%", once: true }
      });
    }

    document.querySelectorAll(".problem-grid, .coverage-grid, .role-access-grid").forEach(function (grid) {
      var cards = grid.children;
      gsap.fromTo(cards, { y: 36, opacity: 0, rotateY: 2 }, {
        y: 0, opacity: 1, rotateY: 0, duration: 0.72, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: grid, start: "top 78%", once: true }
      });
    });

    var cta = document.querySelector(".landing-cta-section");
    if (cta) gsap.fromTo(cta.querySelector(".landing-cta-inner"), { y: 34, opacity: 0, scale: 0.985 }, {
      y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out",
      scrollTrigger: { trigger: cta, start: "top 82%", once: true }
    });

    var studio = document.querySelector(".allocation-studio");
    if (studio) {
      var studioEntered = false;
      var lineDrawing = null;
      var waterFlow = null;
      var studioCopyAnimated = false;
      var studioObserver = new IntersectionObserver(function (entries) {
        var inView = entries[0].isIntersecting;
        studio.classList.toggle("is-in-view", inView);
        if (lineDrawing) inView ? lineDrawing.play() : lineDrawing.pause();
        if (waterFlow) inView ? waterFlow.play() : waterFlow.pause();
        if (!inView || studioEntered) return;
        studioEntered = true;
        if (!studioCopyAnimated) {
          studioCopyAnimated = true;
          gsap.fromTo(studio.querySelector(".allocation-studio-heading h2"), {
            opacity: 0, y: 28, clipPath: "inset(0 0 86% 0)"
          }, {
            opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power3.out", clearProps: "all"
          });
        }
        if (window.anime) {
          var paths = studio.querySelectorAll(".map-canal-flow, .map-branch-flow");
          lineDrawing = window.anime({
            targets: paths, strokeDashoffset: [window.anime.setDashoffset, 0],
            duration: 1050, delay: window.anime.stagger(230), easing: "easeInOutQuart",
            autoplay: false,
            complete: function () {
              paths.forEach(function (path) {
                path.style.removeProperty("stroke-dasharray");
                path.style.removeProperty("stroke-dashoffset");
              });
            }
          });
          var canalMotion = window.anime.path(studio.querySelector(".map-canal-bed"));
          waterFlow = window.anime({
            targets: studio.querySelectorAll(".map-droplet"),
            translateX: canalMotion("x"), translateY: canalMotion("y"),
            duration: 4800, delay: window.anime.stagger(-2400), loop: true, easing: "linear", autoplay: false
          });
          lineDrawing.play(); waterFlow.play();
        }
        gsap.fromTo(studio.querySelectorAll(".allocation-reach"), { x: 42, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.74, stagger: 0.15, ease: "power3.out", clearProps: "all"
        });
      }, { threshold: 0.13 });
      studioObserver.observe(studio);
      window.addEventListener("pagehide", function () { studioObserver.disconnect(); }, { once: true });
    }
  });
})();
