(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var hero = document.querySelector(".landing-hero");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!hero || reduced.matches) return;

    var canvas = document.createElement("canvas");
    canvas.className = "hero-water-canvas";
    canvas.setAttribute("aria-hidden", "true");
    hero.appendChild(canvas);
    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) { canvas.remove(); return; }

    var width = 0, height = 0, frame = 0, active = false, visible = false;
    var start = performance.now(), pointerX = -1000, pointerY = -1000;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    function resize() {
      var bounds = hero.getBoundingClientRect();
      width = bounds.width; height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now) {
      frame = 0;
      if (!active || !visible || document.hidden) return;
      var t = (now - start) * 0.00024;
      ctx.clearRect(0, 0, width, height);
      var horizon = height * 0.86;
      var amp = Math.min(11, height * 0.018);
      var flowGradient = ctx.createLinearGradient(0, 0, width, 0);
      flowGradient.addColorStop(0, "#20d8f2");
      flowGradient.addColorStop(0.48, "#24e5bb");
      flowGradient.addColorStop(1, "#b8ed58");
      for (var row = 0; row < 6; row++) {
        var baseY = horizon + row * (7 + row * 1.4);
        ctx.beginPath();
        for (var x = 0; x <= width + 8; x += 8) {
          var perspective = 0.28 + 0.72 * (x / width);
          var ripple = Math.sin(x * 0.009 - t * 4.3 + row * 0.72) * amp * perspective;
          var pointerDistance = Math.abs(x - pointerX);
          var verticalInfluence = Math.max(0, 1 - Math.abs(pointerY - horizon) / 160);
          var pointerRipple = Math.max(0, 1 - pointerDistance / 180) * verticalInfluence * Math.sin(pointerDistance * 0.045 - t * 8) * 4;
          var y = baseY + ripple + pointerRipple;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.globalAlpha = Math.max(0.14, 0.76 - row * 0.105);
        ctx.strokeStyle = flowGradient;
        ctx.lineWidth = row === 0 ? 2.4 : (row === 1 ? 1.7 : 1.15);
        ctx.shadowColor = row < 2 ? "rgba(31, 236, 222, .9)" : "rgba(41, 207, 226, .55)";
        ctx.shadowBlur = row === 0 ? 15 : (row === 1 ? 9 : 3);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      for (var i = 0; i < 32; i++) {
        var speed = 18 + (i % 5) * 8;
        var px = ((i * 83 + (now - start) * speed / 1000) % (width + 20)) - 10;
        var py = horizon + Math.sin(px * 0.009 - t * 4 + i * 0.8) * amp * (0.28 + 0.72 * px / width);
        var size = i % 7 === 0 ? 2.25 : (i % 3 === 0 ? 1.6 : 1.1);
        ctx.beginPath(); ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = i % 5 === 0 ? "rgba(208, 250, 100, .92)" : (i % 2 === 0 ? "rgba(87, 244, 219, .88)" : "rgba(62, 220, 255, .78)");
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = size > 2 ? 12 : 6;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      frame = window.requestAnimationFrame(draw);
    }

    function startFlow() {
      active = true;
      if (visible && !document.hidden && !frame) frame = window.requestAnimationFrame(draw);
    }
    var observer = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && active && !document.hidden && !frame) frame = window.requestAnimationFrame(draw);
      else if (frame) { window.cancelAnimationFrame(frame); frame = 0; }
    }, { threshold: 0.01 });
    observer.observe(hero);
    var resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(hero); resize();

    hero.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      var rect = hero.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
    }, { passive: true });
    hero.addEventListener("pointerleave", function () { pointerX = -1000; pointerY = -1000; }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && frame) { window.cancelAnimationFrame(frame); frame = 0; }
      else if (!document.hidden && active && visible && !frame) frame = window.requestAnimationFrame(draw);
    });
    window.addEventListener("samjal:opening-reveal", startFlow, { once: true });
    window.addEventListener("pagehide", function () {
      active = false;
      if (frame) window.cancelAnimationFrame(frame);
    });
    window.addEventListener("pageshow", function () {
      active = true;
      visible = hero.getBoundingClientRect().bottom > 0 && hero.getBoundingClientRect().top < window.innerHeight;
      if (visible && !document.hidden && !frame) frame = window.requestAnimationFrame(draw);
    });
  });
})();
